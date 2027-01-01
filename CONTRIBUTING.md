# Contributing to Copper

**Outside pull requests are welcome.** [Fork Copper](https://github.com/VORO-Holdings/copper/fork), help reproduce a bug, improve a guide or submit a working example. Copper is VORO’s fork of [Blood](https://github.com/anomalyco/blood). Submit Copper changes to `VORO-Holdings/copper` on `main`.

## Choose where to start

- **Small fixes.** Open a pull request directly for a correction, a focused regression test or a small bug fix.
- **New components, packages and language changes.** [Search existing issues](https://github.com/VORO-Holdings/copper/issues?q=is%3Aissue) and describe the problem, a short usage example and what a good result looks like. An early proposal helps others spot existing solutions and compatibility risks.
- **Bug reports.** [Choose a template](https://github.com/VORO-Holdings/copper/issues/new/choose) and include the smallest example that fails. Use invented data. Keep patches in pull requests so reviewers can check the exact diff.
- **Suspected security issues.** Follow [private reporting](.github/SECURITY.md). Keep details out of public issues, branches and pull requests.

## Make a change

Install [Copper](README.md#install) and the Apple Command Line Tools on an Apple Silicon Mac for the packaged SDK. A model account is optional. In the commands below, replace `YOUR-ACCOUNT` with the owner of your fork.

```sh
git clone https://github.com/YOUR-ACCOUNT/copper.git
cd copper
git remote add upstream https://github.com/VORO-Holdings/copper.git
git fetch upstream main
git switch -c fix/example upstream/main
copper --version
```

The current compiler uses Blood 0.0.30 language semantics. Keep the compiler and standard library paired. Copper uses `.blood` sources, `package.blood` manifests and `workspace.blood` workspaces. Some tools still print the upstream name.

Read the [repository instructions](AGENTS.md), [language guide](skills/blood/SKILL.md), [style guide](docs/style.md) and [architecture rules](docs/invariants.md) before editing code. Check the directory for more specific guidance. Add behavior where it belongs and update examples and public API comments alongside it.

## Verify the change

Run the checks for the package you touched. For example, this sequence checks the Cassie client from the repository root and writes a test binary outside the checkout.

```sh
copper check apps/cassie/
copper test apps/cassie/
copper lint apps/cassie/
out=$(mktemp -d) && copper build cassie.main -o "$out/cassie"
```

| Change | Evidence to include |
| --- | --- |
| Bug fix | A focused test that reproduces the failure and passes after the fix |
| Package or compiler | The affected checks, test names and build target. Follow the [compiler workflow](docs/compiler-workflow.md) and the review gates in [AGENTS.md](AGENTS.md). |
| Component | A runnable example, relevant states and a keyboard check for interactive controls. Include a screenshot for visual changes and describe any accessibility gaps. |
| Installer | The platform, SDK version and clean installation result, including how the installer handled existing files |
| Documentation | A rendered preview, checked links and results for any commands you changed |

For changes that break existing behavior, start a line with `Breaking:` in both the commit and pull request. Describe the migration and follow the migration rules in [AGENTS.md](AGENTS.md).

## Send the pull request

1. Review `git status --short` and `git diff --check`. Stage just the intended files and inspect `git diff --cached`. Exclude caches, generated binaries, API keys, private prompts, personal paths and customer records.
2. Commit the change and push your branch to your fork with `git push -u origin HEAD`.
3. [Open a pull request](https://github.com/VORO-Holdings/copper/compare) against `main`. Describe the user-visible change, link any related issue and report exact checks, failures and skipped work. You can open a draft to ask for early feedback.

Anyone can review a change or contribute a reproduction. Maintainers decide what to merge and release. Comment on the specific behavior, explain tradeoffs and follow the [code of conduct](CODE_OF_CONDUCT.md). If you use an assistant, review the generated changes and verify every claim you submit.

Preserve the [MIT license](LICENSE), upstream credit and [third-party notices](THIRD-PARTY-NOTICES.md). Submit only work you have permission to contribute.
