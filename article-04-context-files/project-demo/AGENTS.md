# Project: Demo App

## Tech Stack
- Frontend: React 18.3 + TypeScript 5.4
- Backend: Node.js 20 + Express 4.18
- Database: PostgreSQL 16 + Prisma ORM 5.x
- Testing: Vitest 1.6 + Playwright 1.44

## Project Structure
- src/components/ - React 组件（每个组件一个文件夹）
- src/api/ - Express API 路由
- src/utils/ - 通用工具函数
- prisma/schema.prisma - 数据库 Schema
- tests/ - 测试文件

## Coding Conventions
- TypeScript strict 模式，no implicit any
- 组件用函数式 + hooks，不用 class
- API 错误统一用 AppError 类，包含 statusCode
- 变量用 camelCase，文件名用 kebab-case
- 提交信息遵循 Conventional Commits

## Important Rules
- 不要修改 prisma/migrations/ 下的文件
- API 路由必须做 Zod 参数校验
- 所有新功能必须有 Vitest 单元测试
- 环境变量通过 .env 管理，禁止硬编码

## Common Tasks
- 启动开发服务器: npm run dev
- 运行测试: npm test
- 数据库迁移: npx prisma migrate dev
- 构建生产版本: npm run build
