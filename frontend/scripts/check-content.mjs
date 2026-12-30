// Stops the build with a clear message when content/tools.json does not match its schema.
import { access, readFile } from 'node:fs/promises'
import Ajv from 'ajv'

const root = new URL('../', import.meta.url)
const read = async (file) => JSON.parse(await readFile(new URL(file, root), 'utf8'))
const [schema, content] = [await read('content/tools.schema.json'), await read('content/tools.json')]

const check = new Ajv({ allErrors: true }).compile(schema)
const problems = check(content) ? [] : check.errors.map(({ instancePath, message, params }) => {
  const [, , index, ...rest] = instancePath.split('/')
  const where = index === undefined ? 'the file' : `"${content.tools[index]?.name ?? `tool ${+index + 1}`}" ${rest.join('.')}`.trim()
  return `${where}: ${message}${params.additionalProperty ? ` (${params.additionalProperty})` : ''}`
})
for (const tool of content.tools ?? []) {
  for (const { src = '' } of tool.pictures ?? []) {
    if (src.startsWith('/')) await access(new URL(`public${src}`, root)).catch(() => problems.push(`"${tool.name}" pictures: public${src} does not exist`))
  }
}
if (problems.length) {
  console.error(`content/tools.json needs fixing:\n${problems.map((p) => `- ${p}`).join('\n')}`)
  process.exit(1)
}
