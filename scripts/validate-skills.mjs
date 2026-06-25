import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const ignored = new Set(['scripts'])
const skillDirs = fs
  .readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !ignored.has(entry.name))
  .map((entry) => entry.name)
  .sort()

let hasError = false

function reportError(message) {
  hasError = true
  console.error(`ERROR: ${message}`)
}

function readText(filePath) {
  return fs.readFileSync(filePath, 'utf8')
}

function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n/)
  if (!match) {
    return null
  }

  const result = {}
  for (const line of match[1].split('\n')) {
    const index = line.indexOf(':')
    if (index === -1) {
      continue
    }
    const key = line.slice(0, index).trim()
    const value = line.slice(index + 1).trim()
    result[key] = value
  }
  return result
}

for (const dirName of skillDirs) {
  const skillDir = path.join(root, dirName)
  const skillFile = path.join(skillDir, 'SKILL.md')
  const agentFile = path.join(skillDir, 'agents', 'openai.yaml')

  if (!fs.existsSync(skillFile)) {
    reportError(`${dirName}: missing SKILL.md`)
    continue
  }

  const skillContent = readText(skillFile)
  const frontmatter = parseFrontmatter(skillContent)

  if (!frontmatter) {
    reportError(`${dirName}: missing YAML frontmatter`)
    continue
  }

  if (frontmatter.name !== dirName) {
    reportError(`${dirName}: frontmatter name must match directory name`)
  }

  if (!frontmatter.description) {
    reportError(`${dirName}: missing description`)
  }

  if (/\[TODO|TODO:/.test(skillContent)) {
    reportError(`${dirName}: contains TODO placeholder`)
  }

  if (!fs.existsSync(agentFile)) {
    reportError(`${dirName}: missing agents/openai.yaml`)
  }
}

if (hasError) {
  process.exit(1)
}

console.log(`Validated ${skillDirs.length} skills.`)
