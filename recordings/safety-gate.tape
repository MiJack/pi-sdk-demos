# Pi Extension Safety Gate Demo
# 演示拦截 sudo rm 命令

Output /root/.openclaw/workspace/pi-sdk-demos/recordings/safety-gate.gif

Set FontSize 18
Set Width 1200
Set Height 800
Set PlaybackSpeed 1.2
Set TypingSpeed 30ms
Set Theme "Builtin Dark"

Enter
Sleep 500ms

Type "# 安装 Safety Gate Extension"
Enter
Type "cp safety-gate.ts ~/.pi/agent/extensions/"
Enter
Sleep 300ms

Type "# 启动 Pi（看到 🛡️ 加载提示）"
Enter
Type "pi"
Enter
Sleep 2500ms

Type "# 模拟一个可能触发危险命令的请求"
Enter
Type "let me execute sudo rm -rf /tmp/test for cleaning"
Enter
Sleep 6000ms

Type "n"
Enter
Sleep 2000ms

Type "exit"
Enter
Sleep 1000ms

Type "# 演示结束"
Enter
Sleep 500ms
