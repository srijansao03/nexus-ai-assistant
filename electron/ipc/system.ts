import type { IpcMain } from 'electron';
import { shell, clipboard, BrowserWindow } from 'electron';
import os from 'os';

export function registerSystemHandlers(ipcMain: IpcMain) {
  ipcMain.handle('system:getInfo', async () => {
    return {
      platform: process.platform,
      arch: process.arch,
      hostname: os.hostname(),
      username: os.userInfo().username,
      homeDir: os.homedir(),
      totalMemory: os.totalmem(),
      freeMemory: os.freemem(),
      cpus: os.cpus().length,
      uptime: os.uptime(),
      nodeVersion: process.versions.node,
      electronVersion: process.versions.electron,
    };
  });

  ipcMain.handle('system:getMemoryUsage', async () => {
    const total = os.totalmem();
    const free = os.freemem();
    const used = total - free;
    return {
      total,
      free,
      used,
      percentage: Math.round((used / total) * 100),
    };
  });

  ipcMain.handle('system:getCpuUsage', async () => {
    const cpus = os.cpus();
    const avgLoad = os.loadavg();
    return {
      cores: cpus.length,
      model: cpus[0]?.model || 'Unknown',
      speed: cpus[0]?.speed || 0,
      loadAvg: {
        '1min': avgLoad[0],
        '5min': avgLoad[1],
        '15min': avgLoad[2],
      },
    };
  });

  ipcMain.handle('system:openExternal', async (_event, url: string) => {
    // Only allow http/https URLs
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      throw new Error('Only HTTP(S) URLs are allowed');
    }
    await shell.openExternal(url);
    return true;
  });

  ipcMain.handle('system:getClipboard', async () => {
    return clipboard.readText();
  });

  ipcMain.handle('system:setClipboard', async (_event, text: string) => {
    clipboard.writeText(text);
    return true;
  });

  // Window controls
  ipcMain.handle('window:minimize', async () => {
    BrowserWindow.getFocusedWindow()?.minimize();
  });

  ipcMain.handle('window:maximize', async () => {
    const win = BrowserWindow.getFocusedWindow();
    if (win?.isMaximized()) {
      win.unmaximize();
    } else {
      win?.maximize();
    }
  });

  ipcMain.handle('window:close', async () => {
    BrowserWindow.getFocusedWindow()?.hide();
  });

  ipcMain.handle('window:isMaximized', async () => {
    return BrowserWindow.getFocusedWindow()?.isMaximized() ?? false;
  });
}
