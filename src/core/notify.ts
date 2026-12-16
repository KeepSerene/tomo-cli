/**
 * @copyright 2026 Dhrubajyoti Bhattacharjee
 * @license Apache-2.0
 */

import { execFile } from "node:child_process";

const APP_NAME = "Tomo";

const ignore = () => {};

export default function notify(phase: "Focus" | "Break") {
  const message = `Your ${phase} session is complete`;

  if (process.platform === "darwin") {
    const script = `display notification "${message}" with title "${APP_NAME}"`;
    execFile("osascript", ["-e", script], ignore);
  } else if (process.platform === "linux") {
    execFile("notify-send", [APP_NAME, message], ignore);
  } else if (process.platform === "win32") {
    const psScript = `
        $null = [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime]
        $xml = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent([Windows.UI.Notifications.ToastTemplateType]::ToastText02)
        $text = $xml.GetElementsByTagName('text')
        $null = $text.Item(0).AppendChild($xml.CreateTextNode('${APP_NAME}'))
        $null = $text.Item(1).AppendChild($xml.CreateTextNode('${message}'))
        $appId = '{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\\WindowsPowerShell\\v1.0\\powershell.exe'
        $toast = [Windows.UI.Notifications.ToastNotification]::new($xml)
        [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier($appId).Show($toast)
    `;
    const encoded = Buffer.from(psScript, "utf16le").toString("base64");
    execFile(
      "powershell.exe",
      ["-NoProfile", "-NonInteractive", "-EncodedCommand", encoded],
      { windowsHide: true },
      ignore,
    );
  }
}
