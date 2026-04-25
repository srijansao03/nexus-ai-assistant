import type { NexusAPI } from '../electron/preload';

declare global {
  interface Window {
    nexus: NexusAPI;
  }
}

export {};
