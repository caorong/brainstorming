# Brainstorming

一个可独立安装的 Agent Skill：在开始实现之前，通过逐步提问、方案比较、分段确认和书面规格，把模糊想法整理成可执行的设计。

本仓库从 `obra/superpowers` 的 `skills/brainstorming` 拆分而来，并做了独立化处理。核心工作流保持不变，视觉协作工具也完整保留；仓库不再依赖 Superpowers 的目录结构、品牌服务、遥测开关或其他 skill。

## 能力

- 实现前的强制设计门禁
- 一次只问一个澄清问题
- 比较 2–3 种可行方案并说明取舍
- 分段展示设计并逐步获得确认
- 输出并自检书面规格
- 可选的浏览器视觉协作工具，用于线框图、布局比较、架构图和其他视觉决策
- 零运行时 npm 依赖

## 独立化调整

相对于上游版本，本仓库做了这些调整：

- 将 skill 放到仓库根目录，入口为 `SKILL.md`
- 默认规格路径从 `docs/superpowers/specs/` 改为 `docs/specs/`
- 移除对 `writing-plans` 及其他 Superpowers skills 的硬依赖
- 将视觉协作会话目录从 `.superpowers/brainstorm/` 改为 `.brainstorming/`
- 移除 Superpowers 品牌图片、遥测相关逻辑和外部品牌请求
- 保留会话密钥、同源检查、安全响应头、进程身份校验和空闲退出等安全机制
- 增加独立仓库文档、来源记录和测试

完整来源与变更说明见 [UPSTREAM.md](UPSTREAM.md)。

## 仓库结构

```text
.
├── SKILL.md                         # Skill 入口和完整工作流
├── visual-companion.md              # 可选视觉协作指南
├── spec-document-reviewer-prompt.md # 可选规格审查子代理提示词
├── scripts/
│   ├── start-server.sh              # 启动本地视觉协作服务器
│   ├── stop-server.sh               # 安全停止服务器
│   ├── server.cjs                   # 零依赖 HTTP/WebSocket 服务器
│   ├── helper.js                    # 浏览器交互与自动重连
│   └── frame-template.html          # 默认视觉页面框架
└── tests/                            # 结构、单元和端到端冒烟测试
```

## 安装

把整个仓库放到你的 Agent Skills 搜索目录中，并保留目录名 `brainstorming`：

```bash
git clone https://github.com/caorong/brainstorming.git /path/to/skills/brainstorming
```

宿主只需能发现该目录下的 `SKILL.md`。主工作流是纯 Markdown，不需要安装依赖。

### 可选视觉协作工具的环境要求

- Node.js 18 或更高版本
- Bash
- 一个可访问本地 HTTP 服务的浏览器

缺少这些工具时，skill 会继续以纯文本方式工作，不会阻塞 brainstorming 流程。

## 使用

在支持 skills 的编码代理中明确调用它，或提出一个需要先设计再实现的需求，例如：

```text
使用 brainstorming 帮我设计一个支持团队协作的任务看板。
```

该 skill 会先理解项目背景和目标，再逐步澄清需求、比较方案、确认设计，最后写出规格文档。它不会在设计获得批准前直接开始实现。

## 视觉协作工具

只有在用户接受视觉协作方式后才启动：

```bash
scripts/start-server.sh --project-dir /path/to/project --open
```

命令返回包含完整会话密钥的 JSON，包括浏览器 URL、`screen_dir` 和 `state_dir`。详细交互流程见 [visual-companion.md](visual-companion.md)。

默认情况下，服务器只监听 `127.0.0.1`，每个会话使用随机密钥；持久会话文件写入项目下的 `.brainstorming/`。建议将该目录加入项目的 `.gitignore`。

停止服务器：

```bash
scripts/stop-server.sh /path/to/session-directory
```

## 验证

```bash
npm test
```

测试包括：

- `SKILL.md` 元数据和独立化约束检查
- WebSocket 帧、浏览器启动器和重连退避单元测试
- Shell 与 JavaScript 语法检查
- 真实启动服务器、验证密钥保护、推送页面并停止服务的端到端冒烟测试

## 更新上游

本次拆分基于上游提交 `d884ae04edebef577e82ff7c4e143debd0bbec99`。后续同步时，先比较上游 `skills/brainstorming/` 与本仓库，再重新应用 [UPSTREAM.md](UPSTREAM.md) 中列出的独立化改动，并运行 `npm test`。

## License

MIT。原始版权声明保留在 [LICENSE](LICENSE) 中。
