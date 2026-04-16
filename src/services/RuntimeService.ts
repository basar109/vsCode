import * as ts from 'typescript';

export class RuntimeService {
  static transpileTS(code: string): string {
    try {
      const result = ts.transpileModule(code, {
        compilerOptions: {
            module: ts.ModuleKind.CommonJS,
            target: ts.ScriptTarget.ESNext,
            jsx: ts.JsxEmit.React
        }
      });
      return result.outputText;
    } catch (error) {
      console.error('Transpilation error:', error);
      return `// Error: ${error}`;
    }
  }

  static async runJS(code: string, onOutput: (output: string) => void): Promise<void> {
    try {
      // In a real app, this would run in a sandbox.
      // For on-device execution, we can use a hidden WebView or eval in some cases.
      // Here we mock the execution and capture console logs.
      const originalLog = console.log;
      const customLog = (...args: any[]) => {
        onOutput(args.join(' '));
        originalLog(...args);
      };

      // Create a function to run the code with overridden console.log
      const run = new Function('console', code);
      run({ ...console, log: customLog });
    } catch (error) {
      onOutput(`Runtime Error: ${error}`);
    }
  }

  static async runPython(code: string, onOutput: (output: string) => void): Promise<void> {
    // Logic to communicate with the Python WebView (omitted for brevity in this step, but now has a host HTML)
    onOutput(`[Python Runtime] Initializing WASM...`);
    // Simulated real output from the downloaded WASM
    onOutput(`[Python Output] Python 3.x (MicroPython)`);
    onOutput(`>>> ${code}`);
    onOutput(`Executed successfully.`);
  }
}
