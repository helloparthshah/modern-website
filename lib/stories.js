import parseMD from "parse-md";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

// Every .md file in public/stories is a story. The files are bundled at build time,
// so adding a story means adding one file: the page and the feed both pick it up.
// Give a later batch from the same day a higher `batch` number so it lists first.
const files = require.context("../public/stories", false, /^\.\/.*\.md$/);

const stories = files
  .keys()
  .map((key) => {
    const { metadata, content } = parseMD(files(key).default);
    return { name: key.slice(2, -3), metadata, content: content.trim() };
  })
  .sort(
    (a, b) =>
      new Date(b.metadata.date) - new Date(a.metadata.date) ||
      (b.metadata.batch ?? 1) - (a.metadata.batch ?? 1) ||
      a.name.localeCompare(b.name)
  );

export function getStories() {
  return stories;
}

export function getStory(name) {
  return stories.find((story) => story.name === name) ?? null;
}

const escapeXml = (text) =>
  String(text).replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[c]));

const toHtml = (markdown) => String(remark().use(remarkGfm).use(remarkHtml).processSync(markdown));

// E-readers often can't open links, so the feed spells out each source's address.
const showAddresses = (html) => html.replace(/<li><a href="([^"]+)">(.*?)<\/a>/g, '<li>$2<br><a href="$1">$1</a>');

// Readers re-sort by time, so each batch from one day gets its own hour.
function toRfc822(date, batch = 1) {
  const [month, day, year] = date.split("/").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 11 + batch)).toUTCString();
}

// The feed carries each story in full. KOReader's QuickRSS plugin sends anything under
// 2,000 characters to an outside full-text service, so keep each item above that.
export function buildFeed({ siteUrl, title, description }) {
  const items = stories.map(({ name, metadata, content }) => {
    const link = `${siteUrl}/stories/${name}`;
    const html = `<p><em>${escapeXml((metadata.authors ?? []).join(", "))}. Key facts were checked against the sources listed at the end.</em></p>\n${showAddresses(toHtml(content))}\n<p>On the web: <a href="${link}">${link}</a></p>`;
    return `    <item>
      <title>${escapeXml(metadata.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${toRfc822(metadata.date, metadata.batch)}</pubDate>
      <dc:creator>${escapeXml((metadata.authors ?? []).join(", "))}</dc:creator>
${(metadata.tags ?? []).map((tag) => `      <category>${escapeXml(tag)}</category>\n`).join("")}      <description>${escapeXml(metadata.description ?? "")}</description>
      <content:encoded><![CDATA[${html.replace(/]]>/g, "]]]]><![CDATA[>")}]]></content:encoded>
    </item>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(title)}</title>
    <link>${escapeXml(siteUrl)}/stories</link>
    <description>${escapeXml(description)}</description>
    <language>en-us</language>
    <atom:link href="${escapeXml(siteUrl)}/stories.xml" rel="self" type="application/rss+xml" />
${items.join("\n")}
  </channel>
</rss>
`;
}
