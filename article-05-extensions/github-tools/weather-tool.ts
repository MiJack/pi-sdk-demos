// ~/.pi/extensions/weather-tool.ts
// 自定义 Tool Extension — 天气查询工具
export default function(pi) {
  pi.registerTool({
    name: 'weather',
    description: '查询指定城市的当前天气信息',
    parameters: {
      type: 'object',
      properties: {
        city: {
          type: 'string',
          description: '城市名称，如 Beijing, Shanghai, Tokyo'
        }
      },
      required: ['city']
    },
    execute: async (args) => {
      try {
        const resp = await fetch(`https://wttr.in/${args.city}?format=3`)
        const text = await resp.text()
        return { output: text }
      } catch (err) {
        return { output: '', error: `天气查询失败: ${err.message}` }
      }
    }
  })

  pi.on('session_start', () => {
    console.log('🌤️ Weather Tool Extension 已加载')
    console.log('   Agent 现在可以调用 weather 工具查询天气')
  })
}
