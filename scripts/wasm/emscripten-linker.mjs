import { spawnSync } from 'node:child_process'

const linker = process.env.OVRLEY_EMSCRIPTEN_LINKER
if (!linker) throw new Error('OVRLEY_EMSCRIPTEN_LINKER must name the Emscripten C++ linker.')

const args = []
for (let i = 2; i < process.argv.length; i++) {
  const arg = process.argv[i]
  // Rust 1.98.1's built-in Emscripten target still injects this deprecated setting.
  if (arg === '-sWASM_BIGINT' || arg.startsWith('-sWASM_BIGINT=')) continue
  if (arg === '-s' && /^WASM_BIGINT(?:=|$)/.test(process.argv[i + 1] ?? '')) {
    i++
    continue
  }
  args.push(arg)
}

const result = spawnSync(linker, args, { env: process.env, stdio: 'inherit' })
if (result.error) throw result.error
if (result.signal) throw new Error(`Emscripten linker terminated by ${result.signal}.`)
process.exit(result.status ?? 1)
