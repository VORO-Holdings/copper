# Copper SDK 0.1.2

This Apple Silicon developer preview updates the command suggestions and generated project instructions for applications, libraries and workspaces. Cashflow now includes a decimal-string JSON option and a JavaScript reader. The Carbon example contains its source, tests and an offline gallery.

## Install

Start on an Apple Silicon Mac with Apple Command Line Tools. Run `xcode-select --install` first if needed. This command checks the installer before running it. The installer checks the archive before extraction. It leaves shell profiles and older versions in place.

```sh
d=$(mktemp -d) && curl -fsSL https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/install.sh -o "$d/install.sh" && test "$(shasum -a 256 "$d/install.sh" | cut -d' ' -f1)" = 87c9467542b869bd3fa6020cfcddb124a36f90d78a1e5d50c6cfb32bd1142272 && sh "$d/install.sh" && export PATH="${COPPER_HOME:-$HOME/.copper}/bin:$PATH"
```

For an offline installation, download [the installer](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/install.sh), [the complete SDK](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/Copper-0.1.2-macos-arm64.tar.gz) and [the checksum list](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/SHA256SUMS.txt) into the same directory. Then run the following command.

```sh
test "$(shasum -a 256 install.sh | cut -d' ' -f1)" = 87c9467542b869bd3fa6020cfcddb124a36f90d78a1e5d50c6cfb32bd1142272 && sh install.sh --archive Copper-0.1.2-macos-arm64.tar.gz --checksums SHA256SUMS.txt
```

The archive SHA-256 is `28f853d1a7d92549c4f63c37084c69da7e3974d928d242d8b7f25f276579abac`. With all eight release assets together, run `shasum -a 256 -c SHA256SUMS.txt` to verify the seven payloads. GitHub generates its source downloads separately.

## Reproduce a one-cent difference

Work in a fresh directory. This copies the example before compiling it, keeping the installation intact.

```sh
mkdir cashflow && cp -R "${COPPER_HOME:-$HOME/.copper}/current/examples/voro-cashflow/." cashflow/ && cd cashflow
copper check && copper test && copper build -o voro-cashflow
./voro-cashflow --v2 9007199254740993 9007199254740992
```

The expected result contains `"net_cents":"1"`. To verify the complete grid, run `node verify-cashflow.mjs ./voro-cashflow` with Node.js 18 or later. The [research paper](https://voro.capital/research/copper) explains the inputs. [Try them in the browser](https://voro.capital/research/copper/labs?lab=probe).

## Versions and trust

SDK 0.1.2 wraps compiler `copper 0.0.30 (#645759a4, store vintage #0a10e4f8)` with its sealed standard library. [Compiler source](https://github.com/VORO-Holdings/copper/tree/2cc9410d55533de6d4bcdaf1170ab0c64f5468d9) retains the Blood 0.0.30 language semantics. Cassie retains its 1.0.0 executable. Its model access is optional. The examples use synthetic inputs and have no account access.

The compiler and Cassie carry ad hoc signatures. This developer preview has no Apple notarization. Apple Silicon macOS is the only binary target for this preview.

Run `export PATH="${COPPER_HOME:-$HOME/.copper}/bin:$PATH"` in new shells. To use a previously installed version in one shell, run `export PATH="${COPPER_HOME:-$HOME/.copper}/versions/0.1.1:$PATH"` and confirm with `command -v copper`.

See the [application guide](https://github.com/VORO-Holdings/copper/blob/copper-sdk-v0.1.2/docs/copper/APP-DEVELOPMENT.md), [contribution guidelines](https://github.com/VORO-Holdings/copper/blob/copper-sdk-v0.1.2/CONTRIBUTING.md), [license](https://github.com/VORO-Holdings/copper/blob/copper-sdk-v0.1.2/LICENSE) and [third-party notices](https://github.com/VORO-Holdings/copper/blob/copper-sdk-v0.1.2/THIRD-PARTY-NOTICES.md).
