# Cassie acceptance

Apple Silicon macOS, January 1, 2027.

- Native check and six tests passed before distribution.
- Native CLI executable built; version and help report Cassie SyntheticBeing 1.0.0 and code/ask/models/tui.
- A local OpenAI-compatible service returned models; a local inference request produced a minimal Copper program. The developer removed Markdown fences, reviewed the code and verified it with check/build/run.
- Generated source remains untrusted, and Cassie does not automatically write or execute it.

Cloud providers, Linux and Windows, streamed completions, tool calling, multi-file writes and bootable kernels are not accepted in this release.
