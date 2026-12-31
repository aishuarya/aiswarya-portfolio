// Stops the build with a clear message when a file in content/ does not match its schema.
import { access, readFile } from 'node:fs/promises'
import Ajv from 'ajv'

const root = new URL('../', import.meta.url)
const read = async (file) => JSON.parse(await readFile(new URL(file, root), 'utf8'))

async function problemsIn(file, list) {
  const [schema, content] = [await read(`content/${file}.schema.json`), await read(`content/${file}.json`)]
  const items = content[list] ?? []
  const check = new Ajv({ allErrors: true }).compile(schema)
  const problems = check(content) ? [] : check.errors.map(({ instancePath, message, params }) => {
    const [, , index, ...rest] = instancePath.split('/')
    const where = index === undefined ? 'the file' : `"${items[index]?.name ?? `entry ${+index + 1}`}" ${rest.join('.')}`.trim()
    return `${where}: ${message}${params.additionalProperty ? ` (${params.additionalProperty})` : ''}`
  })
  for (const { name, pictures = [] } of items) {
    for (const { src = '' } of pictures) {
      if (src.startsWith('/')) await access(new URL(`public${src}`, root)).catch(() => problems.push(`"${name}" pictures: public${src} does not exist`))
    }
  }
  return problems
}

for (const [file, list] of [['tools', 'tools'], ['production', 'artifacts']]) {
  const problems = await problemsIn(file, list)
  if (!problems.length) continue
  console.error(`content/${file}.json needs fixing:\n${problems.map((p) => `- ${p}`).join('\n')}`)
  process.exitCode = 1
}
