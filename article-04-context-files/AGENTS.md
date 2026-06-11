# Project: Pi SDK Demos

## Tech Stack
- Runtime: Node.js 20+
- Language: TypeScript 5.x (strict mode)
- Agent: Pi SDK 0.79+

## Project Structure
- article-04-context-files/ - Context Files 示例
- article-05-extensions/ - Extension 核心机制示例
- article-06-first-extension/ - 第一个 Extension 实战

## Coding Conventions
- TypeScript strict 模式，no implicit any
- 变量用 camelCase，文件名用 kebab-case
- Extension 统一使用工厂函数导出

## Important Rules
- 不要修改 .pi/ 下的 settings.json
- 环境变量通过 .env 管理，禁止硬编码
- 所有 Extension 必须经过测试才能提交

## Common Tasks
- 运行 Pi: pi
- 调试模式: pi --debug
- 查看状态: /status
