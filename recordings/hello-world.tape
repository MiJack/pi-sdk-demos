# Pi Extension Hello World Demo
# 技术栈揭示

Output /root/.openclaw/workspace/pi-sdk-demos/recordings/hello-world.gif

Set FontSize 18
Set Width 1200
Set Height 800
Set PlaybackSpeed 1.5
Set TypingSpeed 40ms
Set Theme "Builtin Dark"

Enter
Sleep 500ms

Type "cat > .pi/extensions/hello.ts << 'EOF'"
Enter
Sleep 200ms

Type "// ~/.pi/extensions/hello.ts"
Enter
Sleep 100ms
Type "# Hi Extension — Hello World"
Enter
Sleep 100ms
Type ""
Enter
Sleep 100ms
Type "export default function(pi) {"
Enter
Sleep 100ms
Type "  pi.on('session_start', () => {"
Enter
Sleep 100ms
Type "    console.log('👋 Hello from my first Pi Extension!')"
Enter
Sleep 100ms
Type "  })"
Enter
Sleep 100ms
Type "}"
Enter
Sleep 200ms
Type "EOF"
Enter
Sleep 500ms

Type "# 启动 Pi"
Enter
Type "pi"
Enter
Sleep 2500ms

Type "exit"
Enter
Sleep 2000ms

Type "exit"
Enter
Sleep 500ms
