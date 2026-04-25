import type { IpcMain } from 'electron';
import { exec } from 'child_process';
import util from 'util';
import { dialog } from 'electron';

const execPromise = util.promisify(exec);

export function registerShellHandlers(ipcMain: IpcMain) {
  ipcMain.handle('shell:execute', async (_event, command: string, cwd?: string) => {
    // SECURITY GATE: Require explicit user approval for shell commands
    const { response } = await dialog.showMessageBox({
      type: 'warning',
      title: 'Action Required',
      message: 'NEXUS wants to execute a command',
      detail: `Command: ${command}\n\nDo you want to allow this?`,
      buttons: ['Allow', 'Deny'],
      defaultId: 1,
      cancelId: 1,
    });

    if (response !== 0) {
      throw new Error('Command execution denied by user');
    }

    try {
      const { stdout, stderr } = await execPromise(command, { cwd });
      return { stdout, stderr };
    } catch (error: any) {
      throw new Error(`Command failed: ${error.message}`);
    }
  });
}
