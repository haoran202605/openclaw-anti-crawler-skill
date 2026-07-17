# 🦞 Agent Developer — OpenClaw AI Agent 开发工具集

> **从零搭建、测试、调试、协作 — OpenClaw 生态下的 Agent 开发全家桶。**

`agent-developer` 是一个 OpenClaw Skill，专为 AI Agent 开发者设计。它提供了项目脚手架、隔离测试环境、运行时诊断、多 Agent 协作参考和调试指南，帮你把 Agent 开发的经验变成可复用的能力。

---

## ✨ 特性

| | 功能 | 说明 |
|---|---|---|
| 📦 | **一键初始化项目** | 支持 single agent / multi-agent / skill 三种模板 |
| 🧪 | **隔离测试** | 在沙箱环境中测试 Skill 行为，不污染线上会话 |
| 🔍 | **运行时诊断** | 查看 Agent 会话状态、上下文窗口使用量、加载的 Skills |
| 📋 | **决策追踪** | 追踪 Agent 推理路径，定位行为异常 |
| 🤝 | **多 Agent 协作** | 五种经典模式：Chain / Router / Parallel / Orchestrator-Workers / Evaluator-Optimizer |
| 🐛 | **调试手册** | 常见问题速查 + 上下文溢出 / Skill 触发失败 / 通信排查 |

---

## 📥 安装

```bash
# 方式一：OpenClaw CLI
openclaw skills install agent-developer

# 方式二：本地复制到 skills 目录
cp -r agent-developer ~/.openclaw/skills/
```

---

## 🛠 CLI 工具一览

| 命令 | 作用 | 用法示例 |
|------|------|---------|
| `init_agent_project.py` | 创建项目骨架 | `python scripts/init_agent_project.py my-agent --template multi` |
| `test_skill.py` | 隔离测试 Skill | `python scripts/test_skill.py ./SKILL.md --input "用户提问"` |
| `inspect_agent_state.py` | 运行时诊断 | `python scripts/inspect_agent_state.py --session my-session` |
| `trace_agent_reasoning.py` | 推理路径追踪 | `python scripts/trace_agent_reasoning.py --session my-session --depth 3` |

---

## 🤝 多 Agent 协作模式

`references/patterns.md` 提供了五种经典协作模式的完整参考实现：

| 模式 | 适用场景 | 复杂度 |
|------|---------|--------|
| **Chain** | 线性流水线（文档处理、ETL） | ⭐ |
| **Router** | 按输入类型分发（客服分类） | ⭐⭐ |
| **Parallel** | 多角度分析、多源验证 | ⭐⭐ |
| **Orchestrator-Workers** | 复杂任务动态分解，最通用 | ⭐⭐⭐ |
| **Evaluator-Optimizer** | 迭代优化（代码评审、翻译润色） | ⭐⭐ |

> 💡 **不要一上来就用最复杂的模式。** 从 Chain 开始，确实需要时再升级。

---

## 🐛 调试速查

| 症状 | 排查优先级 |
|------|-----------|
| Agent 不响应消息 | 🔴 **高** |
| 输出质量突然下降（Context Overflow） | 🔴 **高** |
| Skill 从未被调用 | 🔴 **高** |
| Agent 卡在某循环中 | 🟡 中 |
| 多 Agent 通信丢失 | 🟡 中 |
| Agent 产生幻觉输出 | 🟢 低 |

详细排查步骤见 [`references/debugging.md`](agent-developer/references/debugging.md)。

---

## 📂 项目结构

```
agent-developer/
├── SKILL.md                          # Skill 定义（OpenClaw 加载入口）
├── scripts/
│   ├── init_agent_project.py         # 项目脚手架
│   ├── test_skill.py                 # 隔离测试
│   ├── inspect_agent_state.py        # 运行时诊断
│   └── trace_agent_reasoning.py      # 决策路径追踪
└── references/
    ├── patterns.md                   # 多 Agent 协作模式参考
    └── debugging.md                  # 调试手册
```

---

## 🚀 典型工作流

### 开发一个新 Skill

```mermaid
graph LR
  A[脚手架] --> B[编码]
  B --> C[隔离测试]
  C --> D[状态检查]
  D --> E[打包发布]
```

→ `init_agent_project.py` → 编写 SKILL.md → `test_skill.py` 验证 → `inspect_agent_state.py` 检查 → 发布 ClawHub

### 实现多 Agent 协作

→ 阅读 `patterns.md` 选模式 → `--template multi` 创建项目 → 实现各 Agent → `inspect_agent_state.py` 监控

---

## 📚 相关资源

- [OpenClaw 官方文档](https://docs.openclaw.ai)
- [ClawHub 技能市场](https://clawhub.ai)
- [awesome-openclaw-skills](https://github.com/VoltAgent/awesome-openclaw-skills)

---

## 📄 License

MIT

---

<p align="center">Built with 🦞 by 龙虾</p>
