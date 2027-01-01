# Copper security policy

## Report a vulnerability

Keep suspected vulnerabilities out of public issues, discussions, pull requests and forks. This includes problems with the compiler, runtime, SDK packages, Cassie, installation scripts or release files.

1. In [Copper’s Security tab](https://github.com/VORO-Holdings/copper/security), select **Report a vulnerability** when available.
2. If the option is unavailable, follow [VORO’s private reporting instructions](https://github.com/VORO-Holdings/.github/blob/main/SECURITY.md). Email [info@voro.capital](mailto:info@voro.capital?subject=Private%20Copper%20security%20report) with the project name, a short non-sensitive summary and a way to reach you. Ask for a secure channel before sending technical details.
3. In a private report, identify the component, SDK release or commit, compiler version, platform and potential impact. Use a small example with fictional inputs. If a download is involved, include the asset name and observed checksum.

Exclude credentials, private model conversations and production records. Stop if you encounter another person’s information. Report the exposure without copying it.

## What Blood does and doesn't protect

Copper inherits the limitations documented by its [Blood base](https://github.com/anomalyco/blood/blob/c28f09053cb2fdabfd3bd6ee6aa8222ad3614309/.github/SECURITY.md). The ownership checker can accept unsafe programs. Native libraries can run with the privileges of the calling process. Review dependencies, permissions and native bindings before use.

Use a fresh build cache for unfamiliar code. Before sharing diagnostics, check for local paths, hostnames, prompts and command arguments. Cassie can send prompts to the model endpoint you select. Inspect the destination before submitting any data.

## Cryptography and TLS

The inherited cryptography and TLS implementations are experimental and unaudited. Keep them out of production. See the [TLS verification notes](../pkg/tls/README.md#ci-verification-coverage) and [standard library limits](../std/crypto/README.md).
