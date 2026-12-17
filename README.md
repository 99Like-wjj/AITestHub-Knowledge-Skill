# AITestHub 项目知识 Skill

[English](README.en.md) · [AITestHub 平台](https://github.com/99Like-wjj/AITestHub) · [Skill 使用入口](skills/ath-project-knowledge/SKILL.md)

**[下载 ath-project-knowledge 0.2.0 正式版](https://github.com/99Like-wjj/AITestHub-Knowledge-Skill/releases/download/v0.2.0/ath-project-knowledge-0.2.0.zip)** · [校验文件](https://github.com/99Like-wjj/AITestHub-Knowledge-Skill/releases/tag/v0.2.0)

将 ZIP 解压到宿主的 Skill 目录，保留完整的 `ath-project-knowledge` 文件夹，重新打开会话。按条目比较本地提案和平台修订，明确选择后再提交。

[整理一条规则](#quick-start) · [比较与写回](#hosts) · [源码维护](#maintenance)

`ath-project-knowledge` 帮团队维护带层级目录的项目功能地图、通用规则和资料索引。测试人员可以让 AI 查一条规则的来源，也可以把本地资料与平台条目逐项比较。下一次设计用例时，团队能直接引用选定的知识修订。

<a id="quick-start"></a>

## 整理一条可复用的规则

以订单工作台为例。功能地图说明从哪里打开订单详情，业务规则说明“已支付”的展示条件，接口索引指向订单和支付记录。把三者拆成条目，写用例时就能只取本次涉及的材料。

1. 指定项目、知识目录和允许读取的需求或文档。AI 先读树和轻索引，再打开与问题有关的正文；内部链接按稳定条目 UUID 跳转。
2. AI 起草条目，写明规则、适用范围、例外和来源。如果代码观察与已确认需求不一致，把差异交给业务人员核对。
3. 本地和平台各有一份材料时，先比较。对每项差异，人可以选本地、选平台，或编辑合并稿。提交时平台再次核对基准版本，并保留选择回执。未选的条目继续保留。

> 用 `ath-project-knowledge` 整理订单的状态展示规则。只读我选的需求 V1 和订单功能地图，标明依据。如果平台已有相关条目，先给我看差异。

下图由 Ego 在 AITestHub 0.1.19 实际页面截取，使用公开演示数据。

![项目知识中的订单规则与条目目录](docs/readme/project-knowledge.png)

通过“导入并比较”可以查看两份资料的差异，通过“版本历史”可以回查条目的修订。目录可以移动、归档和恢复，空子库可以删除；用例设计可引用当前任务实际选中的条目。[用例设计 Skill](https://github.com/99Like-wjj/AITestHub-CaseDesign-Skill)

<a id="hosts"></a>

## 哪些内容会写回平台

平台保存正式条目、比较结果和修订历史。账号和环境配置由相应的平台服务管理，知识条目只引用这些配置并解释其用途。一次导入缺少某条资料时，既有条目继续保留。两个人同时修改同一条目时，平台会返回版本冲突供人处理。

本地 AI 使用宿主配置的官方 MCP。命令行处理私有工作区中的草稿、查看和恢复，`KnowledgeWorkflow` 通过宿主提供的工具读取平台资料、比较和提交。恢复未知写入时，先核对原命令回执。[本地命令](src/cli.ts) · [平台工作流](src/workflow.ts) · [私有工作区适配器](src/local.ts)

[内容与来源](skills/ath-project-knowledge/references/content-and-sources.md) · [逐项比较与选择](skills/ath-project-knowledge/references/platform-workflow.md) · [运行工具](skills/ath-project-knowledge/references/runtime.md) · [官方 MCP 客户端](https://github.com/99Like-wjj/AITestHub/blob/main/tooling/local-client/README.md)

<a id="maintenance"></a>

## 从源码构建与打包

使用 [package.json](package.json) 锁定的版本。打包脚本通过 `pwsh` 创建归档，检查 TypeScript 源码可只运行类型检查与构建。[打包脚本](scripts/package.mjs)

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm typecheck
pnpm build
pnpm package
pnpm verify:package
```

提交前运行 `pnpm quality:check`。真实资料、凭据和私有工作稿保存在仓库外。[协作约定](AGENTS.md) · [贡献指南](CONTRIBUTING.md) · [开发规范](docs/development/README.md) · [审查清单](docs/development/review-checklist.md) · [安全说明](SECURITY.md) · [源码发布范围](SOURCE_PUBLICATION.md) · [MIT 许可](LICENSE)
