# Pi SDK 系列文章 — 配套 Demo 代码

This repo contains the companion demo code for the **「5周从入门到精通 Pi SDK」** WeChat article series.

## 目录结构

```
├── article-04-context-files/    # 第4篇: Context Files (AGENTS.md / SYSTEM.md)
│   ├── AGENTS.md                #   项目级 AGENTS.md 示例
│   └── project-demo/            #   多级加载演示项目
├── article-05-extensions/       # 第5篇: Extensions 扩展系统
│   ├── hello-world/             #   Hello World & 异步工厂
│   ├── safety-gate/             #   权限门控 Extension
│   ├── project-context/         #   项目上下文自动加载
│   ├── github-tools/            #   自定义 Tool (天气查询)
│   ├── token-monitor/           #   Token 用量监控
│   ├── audit-log/               #   对话日志记录
│   └── deploy/                  #   自定义 /deploy 命令
└── article-06-first-extension/  # 第6篇: 写你的第一个 Extension
    └── hello/                   #   Hello World → 权限门控 完整代码
```

## 运行方式

```bash
# 复制 Extension 到全局扩展目录
cp article-06-first-extension/hello/hello.ts ~/.pi/agent/extensions/

# 启动 Pi（交互模式）
pi

# 应看到输出:
# 👋 Hello from my first Pi Extension!
```

## 系列文章

| 序号 | 标题 | 文章链接 |
|------|------|---------|
| 4 | Context Files——AGENTS.md 和 SYSTEM.md 的项目级指令 | TODO |
| 5 | Extensions 扩展系统——Pi 的核心扩展机制 | TODO |
| 6 | 写你的第一个 Extension——从 Hello World 到权限门控 | TODO |
