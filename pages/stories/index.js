import Head from "next/head";
import { Container } from "react-bootstrap";
import BlogTile from "@/components/blogTile";
import PageHeader from "@/components/pageHeader";
import useReveal from "@/components/reveal";
import { getStories } from "@/lib/stories";

const FEED = "/stories.xml";

export function getStaticProps() {
  return { props: { stories: getStories() } };
}

export default function Stories({ stories }) {
  const page = process.env.CONFIG.pages.stories;
  const ref = useReveal();

  return (
    <Container className="blogs page">
      <Head>
        <title>{`${page.title} | ${process.env.CONFIG.name}`}</title>
        <meta name="description" content={page.subtitle} />
        <link rel="alternate" type="application/rss+xml" title={page.title} href={FEED} />
      </Head>
      <PageHeader {...page} />
      <p className="mb-4">
        <a href={FEED} className="ps-chip text-decoration-none">RSS feed</a>
      </p>
      <div ref={ref} className="blog-list">
        {stories.map((story) => <BlogTile key={story.name} blog={story} basePath="/stories" />)}
      </div>
    </Container>
  );
}
