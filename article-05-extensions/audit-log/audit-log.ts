// ~/.pi/extensions/audit-log.ts
// 对话日志记录 Extension
import { appendFileSync } from 'fs'

export default function(pi) {
  const logFile = '/tmp/pi-audit.log'

  const log = (msg) => {
    appendFileSync(logFile, `[${new Date().toISOString()}] ${msg}\n`)
  }

  pi.on('turn', (ctx) => {
    log(`[Turn ${ctx.turnNumber}] 用户: ${ctx.message}`)
  })

  pi.on('tool_call', (ctx) => {
    log(`[Tool Call] ${ctx.tool}: ${JSON.stringify(ctx.args)}`)
  })

  pi.on('tool_result', (ctx) => {
    log(`[Tool Result] ${ctx.tool} (${ctx.duration}ms)`)
  })

  pi.on('session_start', () => {
    console.log('📝 Audit Log Extension 已加载')
    console.log(`   日志文件: ${logFile}`)
  })
}
