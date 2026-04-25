import { contextBridge, ipcRenderer } from 'electron';

/**
 * Secure IPC bridge — exposes only typed, validated channels to the renderer.
 * The renderer (Next.js) can NEVER access Node.js APIs directly.
 */
const nexusAPI = {
  // Window controls
  window: {
    minimize: () => ipcRenderer.invoke('window:minimize'),
    maximize: () => ipcRenderer.invoke('window:maximize'),
    close: () => ipcRenderer.invoke('window:close'),
    isMaximized: () => ipcRenderer.invoke('window:isMaximized'),
  },

  // File system (sandboxed)
  fs: {
    readFile: (filePath: string) => ipcRenderer.invoke('fs:readFile', filePath),
    writeFile: (filePath: string, content: string) =>
      ipcRenderer.invoke('fs:writeFile', filePath, content),
    listDir: (dirPath: string) => ipcRenderer.invoke('fs:listDir', dirPath),
    exists: (filePath: string) => ipcRenderer.invoke('fs:exists', filePath),
    getHomeDir: () => ipcRenderer.invoke('fs:getHomeDir'),
  },

  // System information
  system: {
    getInfo: () => ipcRenderer.invoke('system:getInfo'),
    getMemoryUsage: () => ipcRenderer.invoke('system:getMemoryUsage'),
    getCpuUsage: () => ipcRenderer.invoke('system:getCpuUsage'),
    openExternal: (url: string) => ipcRenderer.invoke('system:openExternal', url),
    getClipboard: () => ipcRenderer.invoke('system:getClipboard'),
    setClipboard: (text: string) => ipcRenderer.invoke('system:setClipboard', text),
  },

  // Shell (requires approval)
  shell: {
    execute: (command: string, cwd?: string) =>
      ipcRenderer.invoke('shell:execute', command, cwd),
  },

  // Notifications
  notify: {
    send: (title: string, body: string) =>
      ipcRenderer.invoke('notify:send', title, body),
  },

  // Navigation events from main process
  on: (channel: string, callback: (...args: unknown[]) => void) => {
    const allowedChannels = ['navigate', 'voice:wake', 'system:theme-changed'];
    if (allowedChannels.includes(channel)) {
      ipcRenderer.on(channel, (_event, ...args) => callback(...args));
    }
  },

  removeAllListeners: (channel: string) => {
    ipcRenderer.removeAllListeners(channel);
  },
};

contextBridge.exposeInMainWorld('nexus', nexusAPI);

// Type declaration for the renderer
export type NexusAPI = typeof nexusAPI;
