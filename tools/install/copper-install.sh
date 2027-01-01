#!/bin/sh
# Copper SDK installer. Public releases are downloaded over HTTPS.
set -eu
umask 077
version=0.1.0
tag=copper-sdk-v0.1.0
repo=VORO-Holdings/copper
asset=Copper-0.1.0-macos-arm64.tar.gz
root=${COPPER_HOME:-"$HOME/.copper"}
archive=
checksums=
die() { printf 'copper-install: %s\n' "$*" >&2; exit 1; }
while [ "$#" -gt 0 ]; do
  case "$1" in
    --prefix) [ "$#" -ge 2 ] || die 'missing prefix'; root=$2; shift 2 ;;
    --archive) [ "$#" -ge 2 ] || die 'missing archive'; archive=$2; shift 2 ;;
    --checksums) [ "$#" -ge 2 ] || die 'missing checksums'; checksums=$2; shift 2 ;;
    -h|--help) printf '%s\n' 'Usage: install.sh [--prefix DIR] [--archive FILE --checksums SHA256SUMS.txt]'; exit 0 ;;
    *) die "unknown option: $1" ;;
  esac
done
[ "$(uname -s):$(uname -m)" = Darwin:arm64 ] || die 'this release supports macOS Apple Silicon only'
command -v clang >/dev/null 2>&1 || die 'install Apple Command Line Tools first: xcode-select --install'
command -v curl >/dev/null 2>&1 || die 'curl is required for Cassie model access'
case "$root" in /*) ;; *) die 'installation prefix must be absolute' ;; esac
[ "$root" != / ] || die 'choose a user-owned directory'
[ ! -L "$root" ] || die 'installation root cannot be a symlink'
mkdir -p "$root" "$root/versions" "$root/bin"
[ -d "$root/versions" ] && [ ! -L "$root/versions" ] && [ -d "$root/bin" ] && [ ! -L "$root/bin" ] || die 'unexpected installation layout'
[ -O "$root" ] && [ -O "$root/versions" ] && [ -O "$root/bin" ] || die 'installation directories must be user-owned'
for path in "$root/current" "$root/bin/copper" "$root/bin/cassie"; do
  if [ -e "$path" ] && [ ! -L "$path" ]; then die "will not overwrite $path"; fi
done
[ ! -L "$root/bin/copper" ] || [ "$(readlink "$root/bin/copper")" = ../current/copper ] || die 'existing copper link is not managed'
[ ! -L "$root/bin/cassie" ] || [ "$(readlink "$root/bin/cassie")" = ../current/cassie ] || die 'existing cassie link is not managed'
if [ -L "$root/current" ]; then
  case "$(readlink "$root/current")" in versions/[0-9]*) ;; *) die 'existing current link is not managed' ;; esac
fi
lock="$root/.install-lock"
mkdir "$lock" 2>/dev/null || die 'another installer is active (or lock needs inspection)'
stage=
cleanup() { [ -z "$stage" ] || rm -rf "$stage"; rmdir "$lock" 2>/dev/null || :; }
trap cleanup EXIT
trap 'exit 1' HUP INT TERM
stage=$(mktemp -d "$root/.stage.XXXXXXXX") || die 'cannot create staging directory'
if [ -z "$archive" ]; then
  [ -z "$checksums" ] || die '--checksums requires --archive'
  release="https://github.com/$repo/releases/download/$tag"
  # The release ships bounded-size parts to keep downloads reliable.\n  : > "$stage/$asset"\n  for suffix in aa ab ac ad ae af ag; do\n    curl -fLsS --retry 2 --connect-timeout 15 --max-time 300 "$release/$asset.part-$suffix" -o "$stage/part-$suffix" || die "archive part $suffix download failed"\n    cat "$stage/part-$suffix" >> "$stage/$asset" || die 'archive assembly failed'\n  done
  curl -fLsS --retry 2 --connect-timeout 15 --max-time 60 "$release/SHA256SUMS.txt" -o "$stage/SHA256SUMS.txt" || die 'checksum download failed'
  archive="$stage/$asset"
  checksums="$stage/SHA256SUMS.txt"
else
  [ -n "$checksums" ] || die '--archive requires --checksums'
fi
[ -f "$archive" ] && [ -f "$checksums" ] || die 'archive or checksum file missing'
digest=$(awk -v n="$asset" '($2==n || $2=="*" n) && length($1)==64 && $1 ~ /^[0-9a-fA-F]+$/ {print tolower($1); count++} END {if(count!=1) exit 1}' "$checksums") || die 'expected exactly one valid archive checksum'
actual=$(shasum -a 256 "$archive" | awk '{print $1}')
[ "$actual" = "$digest" ] || die 'archive SHA-256 mismatch'
tar -tzf "$archive" > "$stage/members" || die 'cannot list archive'
awk 'BEGIN {good=1} !/^Copper-0[.]1[.]0(\/|$)/ || /(^|\/)\.\.(\/|$)/ || /[[:cntrl:]]/ {good=0} END{exit !good}' "$stage/members" || die 'unsafe archive path'
tar -tvzf "$archive" > "$stage/types" || die 'cannot inspect archive'
awk 'substr($1,1,1)!="-" && substr($1,1,1)!="d" {bad=1} END{exit bad}' "$stage/types" || die 'unexpected archive entry type'
target="$root/versions/$version"
if [ -e "$target" ] || [ -L "$target" ]; then
  [ -d "$target" ] && [ ! -L "$target" ] && [ -f "$target/.archive-sha256" ] && [ "$(cat "$target/.archive-sha256")" = "$digest" ] || die 'release directory exists with different provenance'
else
  mkdir "$stage/unpack"
  tar -xzf "$archive" -C "$stage/unpack" || die 'extraction failed'
  candidate="$stage/unpack/Copper-$version"
  [ -x "$candidate/copper" ] && [ -x "$candidate/cassie" ] && [ -s "$candidate/std-store/sysroot.k2" ] || die 'incomplete toolchain archive'
  "$candidate/copper" --version || die 'compiler smoke test failed'
  "$candidate/cassie" --version || die 'Cassie smoke test failed'
  printf '%s\n' "$digest" > "$candidate/.archive-sha256"
  mv "$candidate" "$target"
fi
[ -x "$target/copper" ] && [ -x "$target/cassie" ] && [ -s "$target/std-store/sysroot.k2" ] || die 'installed release is incomplete'
# The current symlink changes atomically; the launcher links never overwrite ordinary files.
ln -s "versions/$version" "$stage/current"
mv -h -f "$stage/current" "$root/current"
[ -L "$root/bin/copper" ] || ln -s ../current/copper "$root/bin/copper"
[ -L "$root/bin/cassie" ] || ln -s ../current/cassie "$root/bin/cassie"
"$root/bin/copper" --version
"$root/bin/cassie" --version
printf '\nCopper SDK %s installed.\nRun: export PATH="%s/bin:$PATH"\nThen: copper new hello && cd hello && copper test && copper run\nCassie: cassie tui\n' "$version" "$root"
