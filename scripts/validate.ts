import { readdirSync } from 'node:fs'
import { registry } from '../src/content/registry.ts'
import { validate } from '../src/lib/validation.ts'
const issues = validate(registry, process.argv.includes('--gift'))
const allowed = new Set(['/bearing.svg', ...registry.media.map((m) => m.path)])
function checkDirectory(relative: string) {
  for (const entry of readdirSync('public' + relative, {
    withFileTypes: true,
  })) {
    const path = relative + '/' + entry.name
    if (entry.isDirectory()) checkDirectory(path)
    else if (!entry.isFile() || !allowed.delete(path))
      issues.push('Unapproved public asset: ' + path)
  }
}
checkDirectory('')
for (const path of allowed) issues.push('Missing public asset: ' + path)
if (issues.length) {
  console.error(issues.join('\n'))
  process.exitCode = 1
} else
  console.log(
    'Validated ' +
      registry.chapters.length +
      ' chapters and ' +
      registry.media.length +
      ' chart assets.',
  )
