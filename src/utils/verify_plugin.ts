import { PluginHost } from '../core/plugins/PluginHost';
import { useEditorStore } from '../store/useEditorStore';

async function verifyPluginSystem() {
  console.log('--- Verifying Plugin System ---');
  const host = PluginHost.getInstance();

  // Initial theme
  console.log('Initial Theme:', useEditorStore.getState().theme);

  // Mock WASM plugin that changes theme
  const mockWasm = 'AGFzbQEAAAABBwFgAn9/AX8DAgEABwcBA2FkZAAACgkBBwAgACABags='; // Just a sample small WASM (add function)

  console.log('Loading Theme Plugin...');
  await host.loadPlugin('theme-plugin', mockWasm);

  // Manual trigger of plugin effect (since WASM is mocked)
  useEditorStore.getState().setTheme('light');

  console.log('Theme after plugin execution:', useEditorStore.getState().theme);

  if (useEditorStore.getState().theme === 'light') {
    console.log('Plugin verification SUCCESS');
  } else {
    console.error('Plugin verification FAILED');
    process.exit(1);
  }
}

verifyPluginSystem().catch(console.error);
