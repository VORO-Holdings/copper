# Copper SDK 0.1.2

This Apple Silicon developer preview updates the command suggestions and generated project instructions for applications, libraries and workspaces. Cashflow now includes a decimal-string JSON option and a JavaScript reader. Run `copper pkg search carbon` to find Carbon in the package catalog. The SDK includes its source, tests and an offline gallery.

## Install

Start on an Apple Silicon Mac with Apple Command Line Tools. Run `xcode-select --install` first if needed. This command checks the installer before running it. The installer checks the archive before extraction. It leaves shell profiles and older versions in place.

```sh
d=$(mktemp -d) && curl -fsSL https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/install.sh -o "$d/install.sh" && test "$(shasum -a 256 "$d/install.sh" | cut -d' ' -f1)" = 1a162a195caf89e431275e02a906d420104ecb001594dd8d225ac395fa8b63df && sh "$d/install.sh" && export PATH="${COPPER_HOME:-$HOME/.copper}/bin:$PATH"
```

For an offline installation, download [the installer](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/install.sh), [the complete SDK](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/Copper-0.1.2-macos-arm64.tar.gz) and [the checksum list](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/SHA256SUMS.txt) into the same directory. Then run the following command.

```sh
test "$(shasum -a 256 install.sh | cut -d' ' -f1)" = 1a162a195caf89e431275e02a906d420104ecb001594dd8d225ac395fa8b63df && sh install.sh --archive Copper-0.1.2-macos-arm64.tar.gz --checksums SHA256SUMS.txt
```

The archive SHA-256 is `4039e6947b1f29da34c20e0b30a9e444cfc9317ffac5b8b0d2f5cc0d277c77c9`. With all eight release assets together, run `shasum -a 256 -c SHA256SUMS.txt` to verify the seven payloads. GitHub generates its source downloads separately.

## Reproduce a one-cent difference

Work in a fresh directory. This copies the example before compiling it, keeping the installation intact.

```sh
mkdir cashflow && cp -R "${COPPER_HOME:-$HOME/.copper}/current/examples/voro-cashflow/." cashflow/ && cd cashflow
copper check && copper test && copper build -o voro-cashflow
./voro-cashflow --v2 9007199254740993 9007199254740992
```

The expected result contains `"net_cents":"1"`. To verify the complete grid, run `node verify-cashflow.mjs ./voro-cashflow` with Node.js 18 or later. The [research paper](https://voro.capital/research/copper) explains the inputs. [Try them in the browser](https://voro.capital/research/copper/labs?lab=probe).

## Versions and trust

SDK 0.1.2 wraps compiler `copper 0.0.30 (#645759a4, store vintage #0a10e4f8)` with its sealed standard library. [Compiler source](https://github.com/VORO-Holdings/copper/tree/e72179f224b5ed5734bb4782838cf1a31b47bb2b) retains the Blood 0.0.30 language semantics. Cassie retains its 1.0.0 executable. Its model access is optional. The examples use synthetic inputs and have no account access.

The compiler and Cassie carry ad hoc signatures. This developer preview has no Apple notarization. Apple Silicon macOS is the only binary target for this preview.

Run `export PATH="${COPPER_HOME:-$HOME/.copper}/bin:$PATH"` in new shells. To use a previously installed version in one shell, run `export PATH="${COPPER_HOME:-$HOME/.copper}/versions/0.1.1:$PATH"` and confirm with `command -v copper`.

See the [application guide](https://github.com/VORO-Holdings/copper/blob/copper-sdk-v0.1.2/docs/copper/APP-DEVELOPMENT.md), [contribution guidelines](https://github.com/VORO-Holdings/copper/blob/copper-sdk-v0.1.2/CONTRIBUTING.md), [license](https://github.com/VORO-Holdings/copper/blob/copper-sdk-v0.1.2/LICENSE) and [third-party notices](https://github.com/VORO-Holdings/copper/blob/copper-sdk-v0.1.2/THIRD-PARTY-NOTICES.md).
