# AITestHub Project Knowledge Skill

**Turn project maps, testing rules, and knowledge entries into traceable material your team can compare and maintain.**

`ath-project-knowledge` · [AITestHub](https://github.com/99Like-wjj/AITestHub) · [简体中文](README.md) · [Skill entry point](skills/ath-project-knowledge/SKILL.md)

[Quick start](#quick-start) · [Hosts and boundaries](#hosts) · [Source checks and maintenance](#maintenance)

<a id="quick-start"></a>

## Quick start

1. **Choose the sources: ** Name the project, knowledge collection, and authorized material. Start with the index and retrieve full entries only when needed.
2. **Extract and attribute: ** Use `ath-project-knowledge` to identify applications, pages, and module entry points. Cite sources, scope, and exceptions, and separate observations from confirmed rules.
3. **Resolve differences in AITestHub: ** When both sides have independent material, compare first. A person chooses what to keep from each side or merge. Missing or unselected content is not deleted.

> Example prompt: Use `ath-project-knowledge` to map the sample project's login module and confirmed rules from the sources I selected. Show any differences with the platform before resolving them.

Project knowledge can inform [Case Design](https://github.com/99Like-wjj/AITestHub-CaseDesign-Skill); retrieve the material relevant to the case and its actual revision.

<a id="hosts"></a>

## Hosts and boundaries

AITestHub holds canonical knowledge, comparisons, and revision history. Platform services own configuration, identities, and environments; use knowledge entries for explanations and references. Do not upload source code, secrets, or entire libraries, or resolve conflicts automatically.

Connect to AITestHub through the host’s configured official MCP. The [local CLI](src/cli.ts) manages, inspects, and recovers local drafts only; it has no MCP transport, model calls, or request replay. Platform reads, comparisons, and submissions use [KnowledgeWorkflow](src/workflow.ts) with injected tools, while the [local adapter](src/local.ts) opens the private workspace.

[Content and sources](skills/ath-project-knowledge/references/content-and-sources.md) · [Platform comparison workflow](skills/ath-project-knowledge/references/platform-workflow.md) · [Runtime helpers](skills/ath-project-knowledge/references/runtime.md) · [Official MCP client documentation](https://github.com/99Like-wjj/AITestHub/blob/main/tooling/local-client/README.md)

<a id="maintenance"></a>

## Source checks and maintenance

Use the tool versions pinned in [package.json](package.json) and the committed lockfile. These commands maintain the source; they do not install the Skill into a host.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm typecheck
pnpm build
pnpm package
pnpm verify:package
```

Packaging requires PowerShell (`pwsh`) on the command path; [package.mjs](scripts/package.mjs) calls it to create the archive. Run `pnpm typecheck` and `pnpm build` for source checks without packaging.

Before making changes, read [AGENTS.md](AGENTS.md), the [contribution guide](CONTRIBUTING.md), [development standards](docs/development/README.md), and the [review checklist](docs/development/review-checklist.md). Run `pnpm quality:check` before committing. Source checks do not verify live host integration, permissions, or business acceptance.

Keep real project material, credentials, execution evidence, and private tests out of public source.

[Security](SECURITY.md) · [Source publication scope](SOURCE_PUBLICATION.md) · [MIT](LICENSE)
