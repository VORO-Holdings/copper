<div align="center">

<img src="docs/copper/brand/copper-hero.webp" alt="Brushed copper C on a carbon surface" width="100%">

# Copper

**An open-source systems language and SDK from VORO.**

The VORO systems-language SDK, derived from [Blood](https://github.com/anomalyco/blood) v0.0.30, with Cassie Taylor, VORO SyntheticBeing™, as an integrated coding partner.

![SDK](https://img.shields.io/badge/SDK-0.1.2-B87333) ![Compiler](https://img.shields.io/badge/compiler-0.0.30-464646) ![Platform](https://img.shields.io/badge/macOS-Apple%20Silicon-111111) [![License](docs/copper/brand/license.svg)](LICENSE)

[Install](#install) · [Carbon](#carbon-components) · [Developer guide](docs/copper/APP-DEVELOPMENT.md) · [Contribute](CONTRIBUTING.md) · [Discussions](https://github.com/VORO-Holdings/copper/discussions)

</div>

## Install

The 0.1.2 developer preview supports Apple Silicon Macs. Install Apple Command Line Tools first with `xcode-select --install` if needed. The command below checks the installer hash. The installer then verifies one complete SDK archive before extracting it. No administrator privileges, model account or shell profile edits are needed.

```sh
d=$(mktemp -d) && curl -fsSL https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/install.sh -o "$d/install.sh" && test "$(shasum -a 256 "$d/install.sh" | cut -d' ' -f1)" = 1a162a195caf89e431275e02a906d420104ecb001594dd8d225ac395fa8b63df && sh "$d/install.sh" && export PATH="${COPPER_HOME:-$HOME/.copper}/bin:$PATH"
```

To use Copper in a new shell, run `export PATH="$HOME/.copper/bin:$PATH"`. Set `COPPER_HOME` before setup to choose a different absolute installation directory. See the [installer source](tools/install/copper-install.sh) and [release notes](docs/copper/RELEASE-0.1.2.md) for offline setup and rollback.

## Develop apps

```sh
copper new hello && cd hello && copper check && copper test && copper run
```

Use `copper new my-lib --lib` for a library or `copper new studio --workspace` for multiple packages. Copper keeps Blood’s `.blood` syntax, `package.blood` manifests and `workspace.blood` layout. Generated project instructions use `copper`. Some diagnostics retain upstream names. The SDK includes the compiler and its matched standard library.

## Single-file packages

| Download | Contents |
| --- | --- |
| [Complete SDK](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/Copper-0.1.2-macos-arm64.tar.gz) | Compiler, sealed standard library, Cassie, all three examples and documentation |
| [Carbon starter](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/Copper-Carbon-0.1.2.tar.gz) | Reusable controls, pure HTML dependency, tests, gallery source and an offline preview |
| [Cassie](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/Copper-Cassie-0.1.2-macos-arm64.tar.gz) | Standalone macOS arm64 coding assistant |
| [Cashflow](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/Copper-Cashflow-0.1.2.tar.gz) | Whole-cent CLI, optional decimal strings, JavaScript reader and seven native tests |
| [Underwriting](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/Copper-Underwriting-0.1.2.tar.gz) | Example CLI with scenario calculations and five tests |

[SHA-256 checksums](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/SHA256SUMS.txt) · [All release files](https://github.com/VORO-Holdings/copper/releases/tag/copper-sdk-v0.1.2) · [Source archive](https://github.com/VORO-Holdings/copper/archive/refs/tags/copper-sdk-v0.1.2.tar.gz)

## Exact cents in JavaScript

Build the [Cashflow example from source](examples/voro-cashflow/) to try `--v2`. It returns decimal strings that a BigInt reader can subtract exactly. SDK 0.1.2 and the standalone Cashflow archive include this example and its verifier. The two-argument form still emits numeric JSON. [Try the same inputs in the browser](https://voro.capital/research/copper/labs?lab=probe).

## Carbon components

Run `copper pkg search carbon` to find the package in the compiler catalog.

Open the [offline component gallery](https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.2/Carbon-Gallery.html) in your browser or generate it from the SDK. This command copies the starter into a new working directory and builds it locally.

```sh
mkdir my-carbon && cp -R "${COPPER_HOME:-$HOME/.copper}/current/examples/carbon/." my-carbon/ && cd my-carbon && copper test pkg/carbon/ && copper build carbon_gallery.main -o ../carbon-demo && ../carbon-demo > index.html && open index.html
```

[![Carbon components with buttons, form controls, feedback and source examples](docs/copper/carbon-gallery.png)](pkg/carbon/README.md)

[Carbon API](pkg/carbon/README.md) · [Gallery application](apps/carbon-gallery) · [Application development](docs/copper/APP-DEVELOPMENT.md)

Carbon renders HTML and CSS in Copper. It ships ten components, four themes and keyboard-operable controls. A small embedded script handles the interactive gallery. No external web assets or model calls are needed.

## Cassie

Cassie Taylor is VORO’s AI-powered coding assistant. Configure a local OpenAI-compatible model server and replace the example model identifier before starting a conversation.

```sh
export COPPER_BASE_URL=http://127.0.0.1:11434/v1
export COPPER_MODEL=your-installed-model
cassie models
cassie tui
```

For remote providers choose HTTPS and supply `COPPER_API_KEY` through your environment. Prompts go to the selected provider. Review suggestions and run the compiler checks before executing generated code.

## Open development

[Outside pull requests are welcome](CONTRIBUTING.md). [Fork the repository](https://github.com/VORO-Holdings/copper/fork), [report a bug](https://github.com/VORO-Holdings/copper/issues/new/choose) or [discuss a proposal](https://github.com/VORO-Holdings/copper/discussions). Use [private security reporting](.github/SECURITY.md) for suspected vulnerabilities.

```sh
git clone https://github.com/VORO-Holdings/copper.git
cd copper
copper check apps/carbon-gallery/
copper test pkg/carbon/
copper build carbon_gallery.main -o ../gallery
```

Read [the architecture](docs/invariants.md) and [compiler workflow](docs/compiler-workflow.md) before modifying the toolchain. The upstream seed for compiler development is Blood 0.0.30. Preserve its matching standard library. Use VORO's tagged releases for SDK updates.

## Attribution

Copper derives from Blood by Anomaly, pinned to `c28f09053cb2fdabfd3bd6ee6aa8222ad3614309`. The original MIT license and third-party notices are retained. See [LICENSE](LICENSE), [third-party notices](THIRD-PARTY-NOTICES.md) and [upstream documentation](docs/copper/UPSTREAM-README.md).

[**VORO Holdings**](https://voro.capital) · [Developers](https://voro.capital/developers)
