# Pi Extension 核心概念演示
# 展示 Extension 的三大 API 和权限门控原理

Output /root/.openclaw/workspace/pi-sdk-demos/recordings/extensions-overview.gif

Set FontSize 20
Set Width 1200
Set Height 900
Set PlaybackSpeed 1.0
Set Theme "Builtin Dark"

Enter
Sleep 300ms

Type "# Pi Extension 核心机制"
Enter
Sleep 500ms

Type "# 1. Hello World - 最简 Extension"
Enter
Type "cat <<'EOF' > hello.ts"
Enter
Sleep 100ms
Type "export default function(pi) {"
Enter
Type "  pi.on('session_start', () => {"
Enter
Type "    console.log('👋 Hello!')"
Enter
Type "  })"
Enter
Type "}"
Enter
Type "EOF"
Enter
Sleep 500ms

Type "# 2. 事件监听 (pi.on)"
Enter
Type "pi.on('tool_call', async (ctx) => {"
Enter
Type "  if (ctx.tool === 'bash') {"
Enter
Type "    const cmd = ctx.args.command"
Enter
Type "    console.log('🔧 工具调用:', cmd)"
Enter
Type "  }"
Enter
Type "})"
Enter
Sleep 500ms

Type "# 3. 自定义工具 (pi.registerTool)"
Enter
Type "pi.registerTool({"
Enter
Type "  name: 'weather',"
Enter
Type "  description: '查询城市天气',"
Enter
Type "  parameters: {"
Enter
Type "    type: 'object',"
Enter
Type "    properties: {"
Enter
Type "      city: { type: 'string' }"
Enter
Type "    },"
Enter
Type "    required: ['city']"
Enter
Type "  },"
Enter
Type "  execute: async (args) => {"
Enter
Type "    const resp = await fetch('https://wttr.in/'+args.city+'?format=3')"
Enter
Type "    return { output: await resp.text() }"
Enter
Type "  }"
Enter
Type "})"
Enter
Sleep 500ms

Type "# 4. 自定义命令 (pi.registerCommand)"
Enter
Type "pi.registerCommand({"
Enter
Type "  name: 'deploy',"
Enter
Type "  description: '部署到指定环境',"
Enter
Type "  execute: async (ctx) => {"
Enter
Type "    const env = await ctx.ui.select('选择环境：', ["
Enter
Type "      { label: '开发', value: 'dev' },"
Enter
Type "      { label: '生产', value: 'prod' }"
Enter
Type "    ])"
Enter
Type "    ctx.ui.notify('✅ 部署到 ' + env)"
Enter
Type "  }"
Enter
Type "})"
Enter
Sleep 500ms

Type "# 5. 权限门控 - Safety Gate"
Enter
Type "pi.on('tool_call', async (ctx) => {"
Enter
Type "  if (ctx.tool !== 'bash') return"
Enter
Type "  const DANGEROUS = ['rm -rf /', 'sudo rm']"
Enter
Type "  const matched = DANGEROUS.find(d =>"
Enter
Type "    ctx.args.command.includes(d))"
Enter
Type "  if (matched) {"
Enter
Type "    const confirmed = await ctx.ui.confirm("
Enter
Type "      '⚠️ 危险命令: ' + matched + ' 确认执行？',"
Enter
Type "      { default: false }"
Enter
Type "    )"
Enter
Type "    if (!confirmed) ctx.cancel('已拦截')"
Enter
Type "  }"
Enter
Type "})"
Enter
Sleep 1000ms

Type "# Pi Extension = pi.on + pi.registerTool + pi.registerCommand"
Enter
Sleep 2000ms
