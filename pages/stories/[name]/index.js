import Head from "next/head";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Container } from "react-bootstrap";
import Metadata from "@/components/metadata";
import { getStories, getStory } from "@/lib/stories";

export function getStaticPaths() {
  return { paths: getStories().map(({ name }) => ({ params: { name } })), fallback: false };
}

export function getStaticProps({ params }) {
  return { props: { story: getStory(params.name) } };
}

export default function Story({ story }) {
  const { metadata, content } = story;
  return (
    <Container className="page post">
      <Head>
        <title>{`${metadata.title} | ${process.env.CONFIG.name}`}</title>
        <meta name="description" content={metadata.description} />
      </Head>
      <Metadata metadata={metadata} backHref="/stories" backLabel="All stories" searchable={false} />
      <article className="ps-card prose-card">
        <ReactMarkdown className="markdown-body prose" remarkPlugins={[remarkGfm]}>
          {content}
        </ReactMarkdown>
      </article>
    </Container>
  );
}
