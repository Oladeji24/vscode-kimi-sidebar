@echo off
echo Installing Kimi Sidebar Extension for VS Code
echo ==============================================

echo Installing Visual Studio Code Extension Manager...
npm install -g vsce

echo Packaging extension...
vsce package

echo.
echo Installation complete!
echo.
echo To install the extension in VS Code:
echo 1. Open VS Code
echo 2. Go to Extensions
echo 3. Click on the "..." (Views-more-actions) menu
echo 4. Select "Install from VSIX..."
echo 5. Pick the kimi-sidebar-0.1.0.vsix file
echo.
echo After installation, reload VS Code and look for the Kimi icon in the Explorer activity bar.
