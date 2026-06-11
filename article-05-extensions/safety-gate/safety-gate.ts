// ~/.pi/extensions/safety-gate.ts
// 权限门控 Extension — 拦截危险命令

const DANGEROUS_PATTERNS = [
  'rm -rf /',
  'rm -rf /*',
  'rm -rf ~',
  'sudo rm',
  'chmod 777',
  'dd if=',
  ':(){:|:&};:',  // fork bomb
  'mkfs.',
  '> /dev/sda',
]

export default function(pi) {
  pi.on('tool_call', async (ctx) => {
    // 只拦截 bash 工具
    if (ctx.tool !== 'bash') return

    const command = ctx.args.command || ''

    // 检查是否匹配危险模式
    const matched = DANGEROUS_PATTERNS.find(pattern =>
      command.toLowerCase().includes(pattern.toLowerCase())
    )

    if (!matched) return

    // 弹窗确认
    const confirmed = await ctx.ui.confirm(
      `⚠️ 检测到危险命令！\n\n` +
      `命令: \`${command}\`\n` +
      `匹配规则: \`${matched}\`\n\n` +
      `是否允许执行？`,
      { default: false }
    )

    if (!confirmed) {
      ctx.cancel(`用户拒绝执行危险命令: ${matched}`)
    }
  })

  pi.on('session_start', () => {
    console.log('🛡️ Safety Gate Extension 已加载')
    console.log(`   监控 ${DANGEROUS_PATTERNS.length} 条危险规则`)
  })
}
