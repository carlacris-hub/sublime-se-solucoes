// O vite-react-ssg 0.9.x importa 'react-router-dom/server.js', caminho que
// deixou de existir no React Router 7. No v7, as mesmas funções
// (StaticRouterProvider, createStaticHandler, createStaticRouter) vêm do
// pacote principal 'react-router'. Este script ajusta essa importação depois
// do npm install. Pode rodar várias vezes; remova quando o vite-react-ssg
// passar a suportar o React Router 7.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const dir = join(process.cwd(), 'node_modules', 'vite-react-ssg', 'dist')
if (!existsSync(dir)) process.exit(0)

const OLD = "import('react-router-dom/server.js')"
const NEW = "import('react-router')"
let patched = 0
let alreadyOk = 0

const walk = (d) => {
  for (const entry of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, entry.name)
    if (entry.isDirectory()) walk(p)
    else if (/\.(mjs|cjs|js)$/.test(entry.name)) {
      const src = readFileSync(p, 'utf8')
      if (src.includes(OLD)) {
        writeFileSync(p, src.split(OLD).join(NEW))
        patched++
      } else if (src.includes(NEW)) alreadyOk++
    }
  }
}
walk(dir)

if (!patched && !alreadyOk) {
  console.error('[patch-vite-react-ssg] importação esperada não encontrada; confira a versão do vite-react-ssg.')
  process.exit(1)
}
console.log(`[patch-vite-react-ssg] ${patched} arquivo(s) ajustado(s).`)
