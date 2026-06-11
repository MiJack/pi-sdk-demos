// ~/.pi/extensions/token-monitor.ts
// Token 用量监控 Extension
export default function(pi) {
  let totalTokens = 0

  pi.on('model_response', (ctx) => {
    totalTokens += ctx.usage.total_tokens
    const cost = (totalTokens * 0.00003).toFixed(4)
    ctx.ui.notify(`📊 Token: ${ctx.usage.total_tokens} | 累计: ${totalTokens} | 预估: $${cost}`)
  })

  pi.on('session_shutdown', () => {
    console.log(`\n📊 本次会话总 Token: ${totalTokens}`)
    console.log(`   预估费用: $${(totalTokens * 0.00003).toFixed(4)}`)
  })
}
