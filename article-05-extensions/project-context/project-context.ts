// ~/.pi/extensions/project-context.ts
// 项目上下文自动加载 Extension
import { readFileSync, existsSync } from 'fs'

export default function(pi) {
  pi.on('session_start', (ctx) => {
    // 读取 package.json
    if (existsSync('package.json')) {
      const pkg = JSON.parse(readFileSync('package.json', 'utf-8'))
      ctx.state.projectName = pkg.name
      ctx.state.techStack = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies })
      ctx.ui.notify(`📦 已加载项目: ${pkg.name} v${pkg.version}`)
    }

    // 读取 README
    if (existsSync('README.md')) {
      const readme = readFileSync('README.md', 'utf-8')
      ctx.state.readme = readme.slice(0, 2000) // 限制长度
      ctx.ui.notify('📖 README 已加载')
    }
  })
}
