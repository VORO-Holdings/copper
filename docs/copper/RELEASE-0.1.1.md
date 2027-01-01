# Copper SDK 0.1.1

The SDK ships as one Apple Silicon archive, alongside separate Carbon, Cassie, Cashflow and Underwriting packages. Its compiler, Cassie executable and sealed sysroot have the same SHA-256 digests as the public 0.1.0 distribution. Carbon adds a pure Copper library, a standalone source workspace and a gallery that opens offline. The previous multipart installer remains pinned to 0.1.0.

## Verify before installation

Use the [verified one-line installer](../../README.md#install) or download [install.sh](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.1/install.sh), the [archive](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.1/Copper-0.1.1-macos-arm64.tar.gz) and [SHA256SUMS.txt](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.1/SHA256SUMS.txt) together. From their directory, check the installer and install without further network downloads.

```sh
test "$(shasum -a 256 install.sh | cut -d' ' -f1)" = d340546adf9e79c9441a0c26a66eb2b66f4a65adb9fc6bc646a345f0fb7d7b5a && sh install.sh --archive Copper-0.1.1-macos-arm64.tar.gz --checksums SHA256SUMS.txt
```

The installer pins the SDK digest `9a0a9ba44e53d46f74286b4109b3d0a420f00f2f72fce30ddada2906dc139e80`. Check your downloads against the manifest before extracting individual packages. If you downloaded every asset, use `shasum -a 256 -c SHA256SUMS.txt`. GitHub's automatically generated source archives are separate.

## Layout and rollback

The default location is `~/.copper/versions/0.1.1`. The installer updates the managed `current` symlink after checking both tools. It leaves earlier version folders, shell configuration and application data in place. To use an earlier installed SDK for this shell, run `export PATH="$HOME/.copper/versions/0.1.0:$PATH"`. Verify the selected path with `command -v copper`. Both releases use language version 0.0.30.

## Platform and trust

The packaged executables carry ad hoc signatures and have no Apple notarization. Use the source if your device policy requires a local build. The SDK targets Apple Silicon Macs with Apple Command Line Tools. Other operating systems have no qualified binary in this release. The generated HTML gallery is portable.

The public compiler code and examples use the repository license and third-party notices. Model weights and credentials are excluded. The CLI examples perform illustrative calculations with synthetic inputs. They confer no authority to transact.
