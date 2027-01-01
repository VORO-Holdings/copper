# Build apps with Copper

Copper SDK is the VORO fork of Blood, with Cassie Taylor, VORO SyntheticBeing™ (openly synthetic Agentic Managing Partner), integrated as the coding assistant. Copper SDK 0.1.0 uses the v0.0.30 language semantics and retains `.blood`/ `package.blood` source compatibility. This deliberately avoids introducing a syntax fork before a compatibility test suite exists.

## Start a project

```sh
copper new my-app
cd my-app
copper check
copper test
copper lint
copper run
copper build -o my-app
```

Use `copper new my-lib --lib` for reusable packages and `copper new my-workspace --workspace` for multiple applications. Native compiler options include executable, C ABI library, static library and WebAssembly targets; check `copper build -h` and platform requirements.

## Cassie

```sh
export COPPER_BASE_URL=http://127.0.0.1:11434/v1
export COPPER_MODEL='your-installed-model'
cassie models
cassie tui
cassie ask 'Create a Copper function with explicit errors and tests for an asset registry.'
```

For an OpenAI-compatible cloud endpoint, use HTTPS and set `COPPER_API_KEY` in your shell or secret manager. Model credentials must not be committed. No automatic execution, file mutation or financial activity is performed by Cassie. Review every proposal, write it to your project and run check/test/lint/build.

## Production integration

- Build and test small native pure-domain libraries first, expose validated JSON or C ABI contracts, and benchmark in a shadow environment against the existing VORO service.
- Use the included VORO Cashflow sample as the initial deterministic integration boundary. It is a reference, not a substitute for full investment underwriting.
- Keep current VORO OS, Work, Asset Intelligence and web platform production routes intact until parity, error behavior, auth, auditability, load testing, dependency security, observability and rollback are demonstrated for each replacement.
- Pin the SDK release and archive digest. Do not use upstream automatic updates for Copper. Preserve upstream notices. No GitHub Actions or unapproved infrastructure.
- Copper compiler remains pre-1.0; treat compatibility and production rollout as gated, not guaranteed by branding alone.

## Acceptance

Every proposed Copper app needs a checked source commit, tests for normal/error cases, an actual native/target build, smoke test, recorded dependencies and permissions, and a reversible rollout. For finance, trading, legal and asset commitments, preserve explicit human authorization and audit trail.
