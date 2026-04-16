import { RuntimeService } from '../services/RuntimeService';

async function testRuntimes() {
  console.log('--- Testing TypeScript Transpilation ---');
  const tsCode = 'const x: number = 42; console.log("The answer is", x);';
  const jsCode = RuntimeService.transpileTS(tsCode);
  console.log('Transpiled JS:', jsCode);

  console.log('\n--- Testing JS Execution ---');
  await RuntimeService.runJS(jsCode, (out) => console.log('JS Output:', out));

  console.log('\n--- Testing Python Execution ---');
  const pyCode = 'print("Hello from Python!")';
  await RuntimeService.runPython(pyCode, (out) => console.log('PY Output:', out));
}

testRuntimes().catch(console.error);
