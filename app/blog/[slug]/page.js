import { BlogPostTemplate } from '@/components/templates/BlogPostTemplate';
import { primeiraConsultaPost } from '@/content/blog/primeira-consulta';
import { notFound } from 'next/navigation';

const POSTS = {
  [primeiraConsultaPost.slug]: primeiraConsultaPost,
};

export function generateMetadata({ params }) {
  const post = POSTS[params.slug];
  if (!post) return {};
  return {
    title: `${post.title} — Fadas do Bem`,
    description: post.dek,
  };
}

export default function BlogPostPage({ params }) {
  const post = POSTS[params.slug];
  if (!post) notFound();
  return <BlogPostTemplate post={post} />;
}
