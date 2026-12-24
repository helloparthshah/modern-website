import { buildFeed } from "@/lib/stories";

export function getServerSideProps({ res }) {
  const { url, pages } = process.env.CONFIG;
  res.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.end(buildFeed({ siteUrl: url, title: pages.stories.title, description: pages.stories.subtitle }));
  return { props: {} };
}

export default function StoriesFeed() {
  return null;
}
