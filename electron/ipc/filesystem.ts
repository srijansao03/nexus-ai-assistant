import type { IpcMain } from 'electron';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';

const ALLOWED_BASE_DIRS = [os.homedir()];

function isPathAllowed(filePath: string): boolean {
  const resolved = path.resolve(filePath);
  return ALLOWED_BASE_DIRS.some((dir) => resolved.startsWith(dir));
}

export function registerFileSystemHandlers(ipcMain: IpcMain) {
  ipcMain.handle('fs:readFile', async (_event, filePath: string) => {
    if (!isPathAllowed(filePath)) {
      throw new Error('Access denied: path outside allowed directories');
    }
    return await fs.readFile(filePath, 'utf-8');
  });

  ipcMain.handle(
    'fs:writeFile',
    async (_event, filePath: string, content: string) => {
      if (!isPathAllowed(filePath)) {
        throw new Error('Access denied: path outside allowed directories');
      }
      await fs.mkdir(path.dirname(filePath), { recursive: true });
      await fs.writeFile(filePath, content, 'utf-8');
      return true;
    }
  );

  ipcMain.handle('fs:listDir', async (_event, dirPath: string) => {
    if (!isPathAllowed(dirPath)) {
      throw new Error('Access denied: path outside allowed directories');
    }
    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    return entries.map((entry) => ({
      name: entry.name,
      isDirectory: entry.isDirectory(),
      path: path.join(dirPath, entry.name),
    }));
  });

  ipcMain.handle('fs:exists', async (_event, filePath: string) => {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  });

  ipcMain.handle('fs:getHomeDir', async () => {
    return os.homedir();
  });
}
