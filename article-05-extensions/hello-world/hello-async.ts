// ~/.pi/extensions/hello-async.ts
// 异步工厂函数示例
export default async function(pi) {
  // 模拟异步初始化（实际场景可能是读取远程配置）
  const config = await new Promise(resolve => {
    setTimeout(() => resolve({ version: '1.0.0' }), 100)
  })

  pi.on('session_start', () => {
    console.log(`✅ 异步配置加载完成: v${config.version}`)
  })
}
