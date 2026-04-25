import type { IpcMain } from 'electron';
import { Notification } from 'electron';

export function registerNotificationHandlers(ipcMain: IpcMain) {
  ipcMain.handle('notify:send', (_event, title: string, body: string) => {
    if (Notification.isSupported()) {
      const notification = new Notification({
        title,
        body,
        silent: false,
      });
      notification.show();
      return true;
    }
    return false;
  });
}
