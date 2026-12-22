/*
 * Consistency check between the map pages and the posts' `maps` frontmatter.
 * It only reports problems and never changes any file.
 *
 * - Map pages: every .md file under content/maps/ that lists posts with
 *   getByFileSlug('<post-slug>'). Its id is its path relative to content/maps/
 *   without the extension (a folder's index.md takes the folder's path).
 * - Posts: every .md file under content/blog/. `maps` lists map ids.
 *
 * Usage: npm run check:maps
 * Exits with code 1 if any problem is found.
 */

const fs = require('fs')
const path = require('path')
const matter = require('gray-matter')
const chalk = require('chalk')

const ROOT = path.join(__dirname, '..')
const MAPS_DIR = path.join(ROOT, 'content', 'maps')
const POSTS_DIR = path.join(ROOT, 'content', 'blog')

const listMarkdownFiles = dir =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) return listMarkdownFiles(fullPath)
    return entry.name.endsWith('.md') ? [fullPath] : []
  })

const normalizeMapId = id => String(id).replace(/^\/+|\/+$/g, '')

const toMapId = file => {
  const relative = path.relative(MAPS_DIR, file).replace(/\.md$/, '')
  const id = path.basename(relative) === 'index' ? path.dirname(relative) : relative
  return id.split(path.sep).join('/')
}

// Map id -> ordered list of post slugs found on that map page
const maps = new Map()
for (const file of listMarkdownFiles(MAPS_DIR)) {
  const content = fs.readFileSync(file, 'utf8')
  const slugs = [...content.matchAll(/getByFileSlug\(\s*['"]([^'"]+)['"]\s*\)/g)].map(
    match => match[1]
  )
  if (slugs.length > 0) maps.set(toMapId(file), slugs)
}

// Post slug -> list of map ids from its frontmatter
const posts = new Map()
for (const file of listMarkdownFiles(POSTS_DIR)) {
  const { data } = matter(fs.readFileSync(file, 'utf8'))
  const slug = path.basename(file, '.md')
  posts.set(slug, (data.maps || []).map(normalizeMapId))
}

const problems = []
const warnings = []

for (const [mapId, slugs] of maps) {
  for (const slug of slugs) {
    if (!posts.has(slug)) {
      problems.push(`Map '${mapId}' lists '${slug}', but no post has that slug`)
    } else if (!posts.get(slug).includes(mapId)) {
      problems.push(`Map '${mapId}' lists '${slug}', but the post's \`maps\` doesn't include '${mapId}'`)
    }
  }
}

for (const [slug, mapIds] of posts) {
  if (mapIds.length === 0) {
    warnings.push(`Post '${slug}' isn't on any map`)
  }
  for (const mapId of mapIds) {
    if (!maps.has(mapId)) {
      problems.push(`Post '${slug}' lists map '${mapId}', which doesn't exist (or lists no posts)`)
    } else if (!maps.get(mapId).includes(slug)) {
      problems.push(`Post '${slug}' lists map '${mapId}', but that map page doesn't list the post`)
    }
  }
}

console.log(`Checked ${maps.size} maps and ${posts.size} posts.`)
warnings.forEach(message => console.log(chalk.yellow(`Warning: ${message}`)))
problems.forEach(message => console.log(chalk.red(`Problem: ${message}`)))

if (problems.length > 0) {
  console.log(chalk.red(`\n${problems.length} problem(s) found.`))
  process.exitCode = 1
} else {
  console.log(chalk.green('Maps and posts are consistent.'))
}
