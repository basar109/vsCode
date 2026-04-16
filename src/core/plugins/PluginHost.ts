import { useEditorStore } from '../../store/useEditorStore';

export class PluginHost {
  private static instance: PluginHost;
  private messageListeners: ((message: any) => void)[] = [];

  private constructor() {}

  static getInstance(): PluginHost {
    if (!PluginHost.instance) {
      PluginHost.instance = new PluginHost();
    }
    return PluginHost.instance;
  }

  async loadPlugin(id: string, wasmBinary: string): Promise<void> {
    try {
      console.log(`Loading WASM plugin ${id}...`);
      // In a real mobile app, this would be executed in a sandboxed WebView or a JS engine like QuickJS.
      // We would use WebAssembly.instantiate() here.

      const hostAPI = {
        insertText: (text: string) => {
          console.log(`Plugin ${id} calling insertText: ${text}`);
          // Implementation would communicate back to the active editor
        },
        setTheme: (theme: 'light' | 'dark') => {
          useEditorStore.getState().setTheme(theme);
        }
      };

      // Mocking the WASM instantiation and start
      console.log(`Plugin ${id} loaded successfully.`);
    } catch (error) {
      console.error(`Failed to load plugin ${id}:`, error);
    }
  }

  onMessage(callback: (message: any) => void) {
    this.messageListeners.push(callback);
  }
}
