import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SITE_URL, escapeHtml, readCollection, readDocument } from './content.mjs';

const pages = ['index.html'];
function collect(directory) {
  for (const entry of fs.readdirSync(path.join(ROOT, directory), { withFileTypes: true })) {
    const file = `${directory}/${entry.name}`;
    if (entry.isDirectory()) collect(file);
    else if (entry.name.endsWith('.html')) pages.push(file);
  }
}
collect('blog');
collect('courses');

function sourceDate(file) {
  const absolute = path.join(ROOT, 'content', file);
  if (!fs.existsSync(absolute)) return null;
  return fs.statSync(absolute).mtime.toISOString().slice(0, 10);
}

const posts = readCollection(path.join(ROOT, 'content', 'blog'), ['title', 'date', 'excerpt', 'category']);
const courses = fs.readdirSync(path.join(ROOT, 'content', 'courses'), { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(entry => {
    const meta = readDocument(path.join(ROOT, 'content', 'courses', entry.name, 'index.md'), ['title', 'subtitle', 'description']);
    const chapters = readCollection(path.join(ROOT, 'content', 'courses', entry.name, 'chapters'), ['title', 'excerpt', 'order']);
    return { ...meta, id: entry.name, chapters };
  });

function lastmod(file) {
  if (file === 'index.html') return sourceDate('profile.md');
  const post = file.match(/^blog\/posts\/(.+)\.html$/);
  if (post) return sourceDate(`blog/${post[1]}.md`);
  if (file === 'blog/index.html') {
    return posts.map(item => sourceDate(`blog/${item.slug}.md`)).filter(Boolean).sort().at(-1) || null;
  }
  const chapter = file.match(/^courses\/([^/]+)\/chapters\/(.+)\.html$/);
  if (chapter) return sourceDate(`courses/${chapter[1]}/chapters/${chapter[2]}.md`);
  const course = file.match(/^courses\/([^/]+)\/index\.html$/);
  if (course) return sourceDate(`courses/${course[1]}/index.md`);
  if (file === 'courses/index.html') {
    return courses.map(course => sourceDate(`courses/${course.id}/index.md`)).filter(Boolean).sort().at(-1) || null;
  }
  return null;
}

const urls = pages.sort().map(file => {
  const url = `${SITE_URL}/${file.replace(/(^|\/)index\.html$/, '$1')}`;
  const modified = lastmod(file);
  const stamp = modified ? `<lastmod>${modified}</lastmod>` : '';
  return `  <url><loc>${escapeHtml(url)}</loc>${stamp}</url>`;
});
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);

const profile = readDocument(path.join(ROOT, 'content', 'profile.md'), ['name', 'role', 'description', 'summary']);
const lines = [
  `# ${profile.name}`,
  '',
  `> ${profile.summary} ${profile.description} Based in Bilaspur, India. Senior DevOps Engineer. Public site: ${SITE_URL}/`,
  '',
  'This file is a map of the public site for assistants and crawlers. The HTML pages are the source of truth.',
  '',
  '## Profile',
  '',
  `- [Portfolio](${SITE_URL}/): ${profile.description}`,
  `- [LinkedIn](${profile.linkedin})`,
  '- [GitHub](https://github.com/devsrakesh)',
  '- Email: trsrajput1@gmail.com',
  '- WhatsApp: +91 99933 13608',
  '',
  '## Writing',
  '',
  ...posts
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(post => `- [${post.title}](${SITE_URL}/blog/posts/${post.slug}.html): ${post.excerpt}`),
  '',
  '## Courses',
  '',
];
for (const course of courses) {
  lines.push(`- [${course.title}](${SITE_URL}/courses/${course.id}/): ${course.subtitle}`);
  for (const chapter of [...course.chapters].sort((a, b) => a.order - b.order)) {
    lines.push(`  - [${chapter.title}](${SITE_URL}/courses/${course.id}/chapters/${chapter.slug}.html): ${chapter.excerpt}`);
  }
}
lines.push('', `Sitemap: ${SITE_URL}/sitemap.xml`, `Feed: ${SITE_URL}/feed.xml`, '');
fs.writeFileSync(path.join(ROOT, 'llms.txt'), `${lines.join('\n')}\n`);

const rssItems = posts
  .sort((a, b) => b.date.localeCompare(a.date))
  .map(post => `    <item>
      <title>${escapeHtml(post.title)}</title>
      <link>${SITE_URL}/blog/posts/${post.slug}.html</link>
      <guid>${SITE_URL}/blog/posts/${post.slug}.html</guid>
      <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeHtml(post.excerpt)}</description>
    </item>`)
  .join('\n');
fs.writeFileSync(path.join(ROOT, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Rakesh Rajput — Writing</title>
    <link>${SITE_URL}/blog/</link>
    <description>Notes and case studies on AWS, DevOps, and full-stack engineering.</description>
    <language>en</language>
${rssItems}
  </channel>
</rss>
`);

fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`);

console.log(`✓ Built sitemap with ${pages.length} real pages, plus llms.txt, feed.xml, and robots.txt`);
