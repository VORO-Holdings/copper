<div align="center">

<img src="docs/copper/brand/copper-hero.webp" alt="Brushed copper C on a carbon surface" width="100%">

# Copper

**Native development. Your model. Your code.**

The VORO systems-language SDK, derived from [Blood](https://github.com/anomalyco/blood) v0.0.30, with Cassie Taylor, VORO SyntheticBeing™, as an integrated coding partner.

![SDK](https://img.shields.io/badge/SDK-0.1.0-B87333) ![Compiler](https://img.shields.io/badge/compiler-0.0.30-464646) ![Platform](https://img.shields.io/badge/macOS-Apple%20Silicon-111111) [![License](docs/copper/brand/license.svg)](LICENSE)

[Install](#install) · [Develop apps](#develop-apps) · [Cassie](#cassie) · [Documentation](docs/copper/APP-DEVELOPMENT.md) · [VORO Developers](https://voro.capital/developers) · [Website](https://voro.capital/copper)

</div>

## Install

Copper SDK 0.1.0 is an early developer release for Apple Silicon macOS, not a general-availability OS or production-service migration. Install Apple Command Line Tools first (`xcode-select --install`). The pinned installer downloads the release and checks its SHA-256 before installing locally. No administrator access or API key is required for the compiler.

```sh
d=$(mktemp -d) && curl -fsSL https://github.com/VORO-Holdings/copper/releases/download/copper-sdk-v0.1.0/install-online.sh -o "$d/install-online.sh" && sh "$d/install-online.sh" && export PATH="$HOME/.copper/bin:$PATH"
```

[Release downloads, multipart archive and SHA-256 checksums](https://github.com/VORO-Holdings/copper/releases/tag/copper-sdk-v0.1.0). For subsequent shells, add `export PATH="$HOME/.copper/bin:$PATH"` to your shell configuration if desired. No shell profile is modified automatically.

## Develop apps

```sh
copper new my-app
cd my-app
copper check
copper test
copper lint
copper run
copper build -o my-app
```

Copper preserves Blood source compatibility: `.blood`, `package.blood`, `workspace.blood`, the upstream namespaces and package format. Some inherited diagnostics and scaffolding messages retain the Blood name. The compiler and matching sealed standard library are distributed together. Create libraries with `copper new my-lib --lib` or workspaces with `copper new my-workspace --workspace`.

## Cassie

Cassie is openly synthetic, not a human or legal agent. Use any supported OpenAI-compatible Chat Completions endpoint, including a local model server. Model capabilities and behavior vary.

```sh
export COPPER_BASE_URL=http://127.0.0.1:11434/v1
export COPPER_MODEL=your-installed-model
cassie models
cassie tui
cassie code "Write a Copper package for a JSON records application"
```

HTTPS endpoints may use an optional `COPPER_API_KEY` supplied in your environment. Explicitly enabling keyless HTTP to non-loopback hosts requires `COPPER_ALLOW_HTTP=1`. Never commit keys. Cassie returns reviewable proposals; models may emit Markdown fences or incorrect code. Review source before writing it, and run the compiler gates yourself. Cassie does not automatically edit files or execute generated code.

## Native examples

- [Cashflow](examples/voro-cashflow): whole-cent arithmetic with JSON output and validation tests.
- [Underwriting](examples/voro-underwriting): deterministic sample financial calculation, tests and JSON output. This example cannot execute trades or commit capital.

```sh
cd examples/voro-cashflow
copper test
copper build -o voro-cashflow
./voro-cashflow 120000 35500
```

Expected result: `{"gross_cents":120000,"expense_cents":35500,"net_cents":84500}`.

## Build from source

Use the matching upstream Blood v0.0.30 seed compiler and standard-library store. Preserve their compatibility, and install a supported native target toolchain.

```sh
git clone https://github.com/VORO-Holdings/copper.git
cd copper
blood check apps/cassie/
blood test apps/cassie/
blood build cassie.main -o cassie
blood build blood.drive.main -o copper
BLOOD_STD_STORE=0 ./copper build --std-store ./std-store-copper
```

The standard-library store is sealed to the exact compiler binary. Do not use the upstream toolchain update command to update Copper.

## Release scope

The SDK includes the native compiler, sealed standard library, project generator, Cassie CLI/TUI, sample packages, and developer documentation. Apple Silicon is the initial validated target. Linux, Windows, browser/WASM deployment and the full compiler test suite require further validation. The production VORO web and OS runtime migration is separate.

## Attribution

Copper derives from Blood by Anomaly, pinned to upstream commit `c28f09053cb2fdabfd3bd6ee6aa8222ad3614309`. The original MIT license and third-party notices are retained. This public repository is a clean source snapshot; it does not contain private VORO history or operating records. See [LICENSE](LICENSE), [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) and [upstream documentation](docs/copper/UPSTREAM-README.md).

[**VORO Holdings**](https://voro.capital) · Ownership with purpose.

Release delivery uses ordered archive parts. The installer assembles them and verifies the full archive hash before extraction.
