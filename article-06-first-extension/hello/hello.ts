// ~/.pi/extensions/hello.ts
// 最简 Pi Extension — Hello World
// 验证: 启动 pi 应看到 "👋 Hello from my first Pi Extension!"

export default function(pi) {
  pi.on('session_start', () => {
    console.log('👋 Hello from my first Pi Extension!')
  })
}
