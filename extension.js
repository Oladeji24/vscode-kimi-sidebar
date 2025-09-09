const vscode = require('vscode');
function activate(context) {
const provider = new KimiViewProvider(context.extensionUri);
context.subscriptions.push(
vscode.window.registerWebviewViewProvider('kimiView', provider)
);
}
class KimiViewProvider {
constructor(_extensionUri) { this._extensionUri = _extensionUri; }
resolveWebviewView(webviewView) {
webviewView.webview.options = { enableScripts: true };
webviewView.webview.html = `
<!DOCTYPE html>
<html style="height:100%">
<head>
<meta charset="utf-8"/>
<style>body{margin:0;height:100%;display:flex}iframe{width:100%;height:100%;border:none}</style>
</head>
<body>
<iframe src="https://kimi.moonshot.cn"></iframe>
</body>
</html>`;
}
}
function deactivate() {}
module.exports = { activate, deactivate };