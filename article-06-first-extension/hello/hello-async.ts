// ~/.pi/extensions/hello-async.ts
// 异步工厂函数 — 阻塞式初始化
// 验证: 启动 pi 应看到 "✅ 异步配置加载完成: v1.0.0"

export default async function(pi) {
  // 异步初始化会阻塞 Pi 启动，直到 Promise resolve
  const config = await new Promise(resolve => {
    setTimeout(() => resolve({ version: '1.0.0' }), 100)
  })

  pi.on('session_start', () => {
    console.log(`✅ 异步配置加载完成: v${config.version}`)
  })
}
