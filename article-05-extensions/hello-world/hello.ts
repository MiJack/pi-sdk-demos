// ~/.pi/extensions/hello.ts
// 最简 Pi Extension — Hello World
export default function(pi) {
  pi.on('session_start', () => {
    console.log('👋 Hello from my first Pi Extension!')
  })
}
