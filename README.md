# Kimi Sidebar Extension for VS Code

A minimal VS Code extension that opens a Kimi chat session in the Side Bar Webview.

## Installation

1. Install the Visual Studio Code Extension Manager globally (if you haven't already):
   ```bash
   npm install -g vsce
   ```

2. Package the extension:
   ```bash
   vsce package
   ```
   This will produce a `kimi-sidebar-0.1.0.vsix` file.

3. Install the extension in VS Code:
   - Go to Extensions
   - Click on the "..." (Views-more-actions) menu
   - Select "Install from VSIX…"
   - Pick the `kimi-sidebar-0.1.0.vsix` file

## Usage

1. Reload VS Code after installation.

2. In the Explorer activity bar, you'll see a new "Kimi" icon.

3. Click on the Kimi icon to open the chat interface.

4. Sign in to your Kimi account and start chatting while you code.

## Optional Tweaks

- Replace the iframe URL with `https://kimi.moonshot.cn/chat/…` if you want to land on a specific thread.
- Add a title-bar command ("Kimi: Focus") or keyboard shortcut by editing `contributes.commands` in package.json.
- Bundle a local icon: drop a 128×128 PNG in the folder and add `"icon": "icon.png"` to package.json.

## License

MIT
