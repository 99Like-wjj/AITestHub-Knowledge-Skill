# AITestHub 项目知识 Skill

**把项目功能地图、测试规则和知识条目整理成可追溯、可比较的团队资料。**

`ath-project-knowledge` · [AITestHub](https://github.com/99Like-wjj/AITestHub) · [English](README.en.md) · [Skill 使用入口](skills/ath-project-knowledge/SKILL.md)

[快速上手](#quick-start) · [宿主与使用边界](#hosts) · [源码验证与维护](#maintenance)

<a id="quick-start"></a>

## 快速上手

1. **限定资料范围**：指定项目、子库和允许读取的内容；先用索引找条目，需要时再查正文。
2. **整理并标明依据**：用 `ath-project-knowledge` 提炼应用、页面与模块入口；记录规则来源、适用范围和例外，区分观察与已确认规则。
3. **在平台处理差异**：两边首次都有独立材料时先比较，交给人逐项选择保留本地、平台或合并；缺席和未选内容不删除。

> 可以这样对 AI 说：用 `ath-project-knowledge` 整理示例项目的登录模块功能地图和已确认规则，只读我指定的资料；如果与平台不同，先列出差异。

整理好的项目知识可作为 [Case Design](https://github.com/99Like-wjj/AITestHub-CaseDesign-Skill) 的设计依据，仍需按用例范围与实际版本读取。

<a id="hosts"></a>

## 宿主与使用边界

正式知识、比较和修订历史在 AITestHub。配置、账号和环境由平台的结构化能力管理；知识中只放说明与引用。不上传源码、秘密或整库资料，不自动解决冲突。

本地通过宿主配置的官方 MCP 连接平台。[本地命令](src/cli.ts)只整理、查看及恢复本地工作稿，不连接 MCP、不调模型，也不重放请求；平台读取、比较及提交走注入受信工具的 [KnowledgeWorkflow](src/workflow.ts)，私有工作区由[本地适配器](src/local.ts)打开。

[内容与来源](skills/ath-project-knowledge/references/content-and-sources.md) · [平台比较流程](skills/ath-project-knowledge/references/platform-workflow.md) · [运行工具](skills/ath-project-knowledge/references/runtime.md) · [官方 MCP 客户端文档](https://github.com/99Like-wjj/AITestHub/blob/main/tooling/local-client/README.md)

<a id="maintenance"></a>

## 源码验证与维护

使用 [package.json](package.json) 锁定的工具版本和仓库锁文件。下面是源码维护命令，不是宿主安装命令。

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm typecheck
pnpm build
pnpm package
pnpm verify:package
```

打包需要命令行可用的 PowerShell（`pwsh`），归档命令由 [package.mjs](scripts/package.mjs) 调用。如果只检查 TypeScript 源码，可先运行 `pnpm typecheck` 和 `pnpm build`。

修改前请阅读 [AGENTS.md](AGENTS.md)、[贡献指南](CONTRIBUTING.md)、[开发规范](docs/development/README.md)和 [审查清单](docs/development/review-checklist.md)。提交前运行 `pnpm quality:check`。源码检查不代替真实宿主、权限或业务验收。

真实资料、凭据、运行证据和私有测试不进入公开源码。

[安全说明](SECURITY.md) · [源码发布范围](SOURCE_PUBLICATION.md) · [MIT](LICENSE)
