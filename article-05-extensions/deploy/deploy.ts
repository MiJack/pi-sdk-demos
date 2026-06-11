// ~/.pi/extensions/deploy.ts
// 自定义交互命令 Extension — /deploy
export default function(pi) {
  pi.registerCommand({
    name: 'deploy',
    description: '部署到指定环境',
    execute: async (ctx) => {
      const env = await ctx.ui.select('选择部署环境：', [
        { label: '🔧 开发环境', value: 'dev' },
        { label: '🧪 测试环境', value: 'staging' },
        { label: '🚀 生产环境', value: 'prod' }
      ])

      ctx.ui.notify(`🚀 开始部署到 ${env}...`)

      // 模拟部署过程
      await new Promise(resolve => setTimeout(resolve, 1000))

      ctx.ui.notify(`✅ 部署到 ${env} 完成！`)
    }
  })

  pi.on('session_start', () => {
    console.log('🚀 Deploy Extension 已加载')
    console.log('   输入 /deploy 开始部署')
  })
}
