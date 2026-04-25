import type { IpcMain } from 'electron';
import { registerFileSystemHandlers } from './filesystem';
import { registerSystemHandlers } from './system';
import { registerShellHandlers } from './shell';
import { registerNotificationHandlers } from './notifications';

export function registerAllHandlers(ipcMain: IpcMain) {
  registerFileSystemHandlers(ipcMain);
  registerSystemHandlers(ipcMain);
  registerShellHandlers(ipcMain);
  registerNotificationHandlers(ipcMain);
}
