// ~/.pi/extensions/safety-gate.ts
// 权限门控 Extension — 拦截危险命令并弹窗确认
// 验证: 在 pi 中执行 "rm -rf /tmp/test" 应弹出确认对话框

interface SafetyGateConfig {
  blockedPatterns: string[]
  strictMode: boolean
}

const DEFAULT_CONFIG: SafetyGateConfig = {
  blockedPatterns: [
    'rm -rf /',
    'rm -rf /*',
    'rm -rf ~',
    'sudo rm',
    'chmod 777',
    'dd if=',
    ':(){:|:&};:',  // fork bomb
    'mkfs.',
    '> /dev/sda',
  ],
  strictMode: false,
}

export default function(pi) {
  const config = DEFAULT_CONFIG

  pi.on('tool_call', async (ctx) => {
    // 只拦截 bash 工具
    if (ctx.tool !== 'bash') return

    const command: string = ctx.args.command || ''

    // 检查是否匹配危险模式
    const matched = config.blockedPatterns.find(pattern =>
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
      // 用户拒绝，取消工具调用
      ctx.cancel(`用户拒绝执行危险命令: ${matched}`)
    }
    // 用户确认，继续执行
  })

  pi.on('session_start', () => {
    console.log('🛡️ Safety Gate Extension 已加载')
    console.log(`   监控 ${config.blockedPatterns.length} 条危险规则`)
  })
}
