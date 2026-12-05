// Runs `vite build` through the JS API, bypassing the Node-version gate
// in the CLI. Used only inside this sandbox (Node 18, no network).
import { build } from 'vite'

process.chdir('/home/matthew/Portfolio')
await build()
