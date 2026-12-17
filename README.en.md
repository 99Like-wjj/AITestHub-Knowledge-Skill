# AITestHub Project Knowledge Skill

[简体中文](README.md) · [AITestHub](https://github.com/99Like-wjj/AITestHub/blob/main/README.en.md) · [Skill instructions](skills/ath-project-knowledge/SKILL.md)

**[Download ath-project-knowledge 0.2.0](https://github.com/99Like-wjj/AITestHub-Knowledge-Skill/releases/download/v0.2.0/ath-project-knowledge-0.2.0.zip)** · [Checksums](https://github.com/99Like-wjj/AITestHub-Knowledge-Skill/releases/tag/v0.2.0)

Extract the ZIP into your host’s skills directory. Keep the entire `ath-project-knowledge` folder, then start a new session. Compare local proposals with saved revisions and choose which changes to submit.

[Document a rule](#quick-start) · [Compare and save](#hosts) · [Source checks](#maintenance)

`ath-project-knowledge` maintains hierarchical project feature maps, shared rules, and source indexes. A tester can ask the AI where a rule came from or compare local notes with entries already in AITestHub. When the team designs its next case, it can cite the specific knowledge revision it used.

<a id="quick-start"></a>

## Document a rule the next tester can find

For an order workspace, a feature map tells the tester where to open order details. A business rule explains when an order should display “Paid.” An API index points to the order and payment definitions. Separate entries let a tester retrieve just the material relevant to a case.

1. Select the project, knowledge folder, and permitted sources. The AI reads the tree and index first, then opens the entries relevant to the question. Internal links resolve by stable entry UUID.
2. It drafts the rule with its scope, exceptions, and sources. If code behavior differs from a confirmed requirement, the discrepancy goes to a business reviewer.
3. When the local collection and platform both contain material, compare them first. A person chooses the local entry, the platform entry, or an edited merge for each difference. The platform checks the base revision again and records those decisions. Unselected entries keep their content.

> Use `ath-project-knowledge` to document the order status display rule from the V1 requirement and feature map I selected. Cite the source and show me the differences if the platform already has a related entry.

Captured in Ego on AITestHub 0.1.19. The interface is in Chinese and the project uses sample data.

![Order rules in the project knowledge library](docs/readme/project-knowledge.png)

**Import and compare** opens the comparison workflow. **Version history** shows how an entry changed. Folders can be moved, archived, restored, and only empty folders can be deleted. Case design can cite the entries selected for its task. [Case Design Skill](https://github.com/99Like-wjj/AITestHub-CaseDesign-Skill/blob/main/README.en.md)

<a id="hosts"></a>

## What gets saved to the platform

AITestHub stores the official entries, comparisons, and revision history. The relevant platform services manage accounts and environments. Knowledge entries reference those configurations and explain their purpose. Omitting an entry from an import preserves its current content. Concurrent edits to the same entry produce a version conflict for review.

A local AI uses its host's official MCP connection. The CLI inspects, organizes, and recovers private drafts. `KnowledgeWorkflow` reads, compares, and submits platform content through host-provided tools. If a write's outcome is uncertain, recovery looks up its original receipt. [Local CLI](src/cli.ts) · [Platform workflow](src/workflow.ts) · [Private workspace adapter](src/local.ts)

[Content and sources](skills/ath-project-knowledge/references/content-and-sources.md) · [Comparisons and choices](skills/ath-project-knowledge/references/platform-workflow.md) · [Runtime helpers](skills/ath-project-knowledge/references/runtime.md) · [Official MCP client](https://github.com/99Like-wjj/AITestHub/blob/main/tooling/local-client/README.md)

<a id="maintenance"></a>

## Building and packaging

Use the versions pinned in [package.json](package.json). The packager calls `pwsh` to create the archive. For a TypeScript source check, run the type check and build. [Packaging script](scripts/package.mjs)

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm typecheck
pnpm build
pnpm package
pnpm verify:package
```

Run `pnpm quality:check` before submitting changes. Keep actual project materials, credentials, and private drafts outside the repository. [Agent instructions](AGENTS.md) · [Contributing](CONTRIBUTING.md) · [Development standards](docs/development/README.md) · [Review checklist](docs/development/review-checklist.md) · [Security](SECURITY.md) · [Publication scope](SOURCE_PUBLICATION.md) · [MIT license](LICENSE)
