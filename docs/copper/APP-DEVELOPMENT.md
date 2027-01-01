# Build your first Copper application

[Install the SDK](https://github.com/VORO-Holdings/copper#install) on an Apple Silicon Mac with Apple Command Line Tools. The SDK ships the native compiler and its exact sealed standard library together. Copper SDK 0.1.2 uses Blood 0.0.30 language semantics. You will see `.blood` files and some upstream diagnostic names.

## Start with an executable

```sh
copper new hello
cd hello
copper check
copper test
copper lint
copper run
copper build -o hello
./hello
```

A package has a `package.blood` manifest. Its entry specifies the function that runs. Use `copper new shared --lib` to create a library or `copper new studio --workspace` to group packages under `workspace.blood`. Start those commands in the parent directory where you want the new project.

## Build the Carbon component gallery

The full SDK includes a writable example you can copy into a new directory. Use a fresh destination for each command.

```sh
mkdir my-carbon && cp -R "${COPPER_HOME:-$HOME/.copper}/current/examples/carbon/." my-carbon/ && cd my-carbon && copper test pkg/carbon/ && copper build carbon_gallery.main -o ../carbon-demo && ../carbon-demo > index.html && open index.html
```

The [component reference](https://github.com/VORO-Holdings/copper/blob/main/pkg/carbon/README.md) covers all ten components. The gallery uses Copper to render the document and CSS. A small embedded browser script connects the previews and theme selector. It runs locally without a web server.

## Run either command-line example

From a fresh working directory, copy the sample of interest. These programs use synthetic inputs. They cannot reach an account, change a decision or place an order.

```sh
mkdir cashflow && cp -R "${COPPER_HOME:-$HOME/.copper}/current/examples/voro-cashflow/." cashflow/ && (cd cashflow && copper test && copper build -o cashflow && ./cashflow 120000 35500)
```

The whole-cent result should contain `"net_cents":84500`. For JavaScript, use the optional `--v2` format. Run this inside the copied `cashflow` folder after building it.

```sh
./cashflow --v2 9007199254740993 9007199254740992
```

The v2 result preserves the one-cent difference as `"net_cents":"1"`. The SDK includes the JavaScript BigInt reader in `cashflow-v2.mjs`. With Node.js 18 or later, run `node verify-cashflow.mjs ./cashflow` to test both formats across 121 input pairs. See the [research paper](https://voro.capital/research/copper) and [interactive labs](https://voro.capital/research/copper/labs).

```sh
mkdir underwriting && cp -R "${COPPER_HOME:-$HOME/.copper}/current/examples/voro-underwriting/." underwriting/ && (cd underwriting && copper test && copper build -o underwriting && ./underwriting 890000 35 142000 37000 9000 6.5 20 15000 20000)
```

## Optional Cassie connection

Cassie is VORO’s AI coding assistant. The compiler works offline without Cassie or a model account. To use a local OpenAI-compatible endpoint, replace the model identifier with one installed on your server.

```sh
export COPPER_BASE_URL=http://127.0.0.1:11434/v1
export COPPER_MODEL=your-installed-model
cassie models
cassie tui
```

For a remote provider use HTTPS and supply `COPPER_API_KEY` through your environment. The chosen provider receives your prompts. Review generated code, then run checks and tests before executing it. Keep credentials and private data out of examples and issues.

## Troubleshooting and rollback

- If `copper` is missing after reopening a shell, run `export PATH="${COPPER_HOME:-$HOME/.copper}/bin:$PATH"`.
- A missing compiler toolchain usually means Apple Command Line Tools need installing. Run `xcode-select --install` and finish setup before retrying.
- If a checksum fails, discard the unverified copy and fetch the same tagged release again. Never substitute a different compiler or standard library.
- The installer preserves older directories under `versions`. To use a previously installed 0.1.1 for this shell, prepend `$HOME/.copper/versions/0.1.1` to PATH and check `copper --version`. A fresh shell returns to your usual setup.
- The SDK installer changes no shell configuration. To stop using Copper, remove its PATH entry from your environment. Review any user projects before removing an installation directory.

## Work on the compiler

Clone the [public source](https://github.com/VORO-Holdings/copper) and read [the contributor guide](https://github.com/VORO-Holdings/copper/blob/main/CONTRIBUTING.md). Preserve upstream licenses and notices. Use a dedicated cache for local source builds. The matching seed compiler is Blood 0.0.30. Upstream release automation and update channels are separate from Copper distributions.
