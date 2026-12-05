// ESM loader hook: redirect 'node:util' to a polyfill that adds styleText
// (Node 21.7+) so Vite 8 can run on this sandbox's Node 18.
// The shim itself imports the real 'node:util' (parent = shim → default).
export function resolve(specifier, context, nextResolve) {
  if (
    specifier === 'node:util' &&
    !context.parentURL?.includes('polyfill-util')
  ) {
    return {
      url: 'file:///home/matthew/Portfolio/scripts/polyfill-util.mjs',
      shortCircuit: true,
    }
  }
  return nextResolve(specifier, context)
}
