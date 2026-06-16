#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';

const feedUrl = process.argv[2] ?? 'https://blog.hubeen.kr/rss';
const outputDir = path.join(process.cwd(), 'src', 'content', 'posts');
const reportPath = path.join(process.cwd(), 'docs', 'migration-report.json');

function textBetween(source, tag) {
  const match = source.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  if (!match) return '';
  return match[1].replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '').trim();
}

function stripHtml(html) {
  return html
    .replace(/<br\s*\/?\>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .trim();
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9가-힣]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72) || `post-${Date.now()}`;
}

function frontmatter(value) {
  return String(value ?? '').replace(/"/g, '\\"');
}

async function main() {
  await fs.mkdir(outputDir, { recursive: true });
  const response = await fetch(feedUrl);
  if (!response.ok) throw new Error(`Failed to fetch RSS ${feedUrl}: ${response.status}`);
  const xml = await response.text();
  const items = xml.match(/<item[\s\S]*?<\/item>/gi) ?? [];
  const report = { feedUrl, imported: [], failed: [] };

  for (const item of items) {
    try {
      const title = textBetween(item, 'title') || 'Untitled';
      const link = textBetween(item, 'link');
      const pubDate = textBetween(item, 'pubDate') || textBetween(item, 'dc:date') || new Date().toISOString();
      const descriptionHtml = textBetween(item, 'description') || textBetween(item, 'content:encoded');
      const body = stripHtml(descriptionHtml) || `원문: ${link}`;
      const date = new Date(pubDate).toISOString().slice(0, 10);
      const slug = slugify(`${date}-${title}`);
      const filePath = path.join(outputDir, `${slug}.md`);
      const description = stripHtml(descriptionHtml).slice(0, 140) || '기존 블로그에서 이관된 글입니다.';
      const markdown = `---\ntitle: "${frontmatter(title)}"\ndescription: "${frontmatter(description)}"\npublishedAt: ${date}\ntags: ["imported"]\nfeatured: false\noriginalUrl: "${frontmatter(link)}"\n---\n\n${body}\n`;
      await fs.writeFile(filePath, markdown, 'utf8');
      report.imported.push({ title, link, file: path.relative(process.cwd(), filePath) });
    } catch (error) {
      report.failed.push({ item: item.slice(0, 160), error: error instanceof Error ? error.message : String(error) });
    }
  }

  await fs.writeFile(reportPath, JSON.stringify(report, null, 2), 'utf8');
  console.log(`Imported ${report.imported.length} posts, failed ${report.failed.length}. Report: ${reportPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
