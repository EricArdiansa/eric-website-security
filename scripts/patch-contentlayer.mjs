// Patch contentlayer2's code generator so the files it writes into
// .contentlayer/generated/**/_index.mjs use the modern import-attributes
// syntax `with { type: 'json' }` instead of the legacy `assert { type: 'json' }`.
//
// Node.js 22 removed the `assert { type: 'json' }` import-assertion syntax, so
// without this patch `next build` crashes while loading the generated contentlayer
// index modules ("SyntaxError: Unexpected identifier 'assert'"). This runs at the
// start of the build script, i.e. before next build triggers contentlayer codegen.
//
// It only rewrites a string literal inside an already-installed dependency; it does
// not change any dependency version.
import { readFileSync, writeFileSync, existsSync } from 'fs'

const targets = [
  'node_modules/@contentlayer2/core/dist/generation/generate-dotpkg.js',
  'node_modules/@contentlayer/core/dist/generation/generate-dotpkg.js',
]

let changed = 0
for (const target of targets) {
  if (!existsSync(target)) continue
  const src = readFileSync(target, 'utf8')
  const patched = src.replaceAll("assert { type: 'json' }", "with { type: 'json' }")
  if (patched !== src) {
    writeFileSync(target, patched)
    console.log(`[patch-contentlayer] assert -> with  ${target}`)
    changed++
  }
}
if (changed === 0) {
  console.log('[patch-contentlayer] nothing to patch (already patched or generator absent)')
}
