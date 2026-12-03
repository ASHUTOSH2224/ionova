// Blog content lives in this repo:
//   src/data/blog/posts.json        — one metadata entry per post
//   src/data/blog/posts/<slug>.html — the post body
//   public/assets/blog/             — post images, served from ionova.ai/assets/blog/
//
// To publish a post: add its body file, add its entry to posts.json, and put its
// images under public/assets/blog/. Posts are listed newest first by publishedAt.
import postsMeta from '@/data/blog/posts.json';

export interface BlogImage {
  src: string;
  width: number;
  height: number;
  srcset?: string;
  /** JPEG copy for og:image / JSON-LD (WebP is not accepted everywhere) */
  og?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  /** ISO 8601 */
  publishedAt: string;
  /** ISO 8601 */
  updatedAt: string;
  /** Minutes */
  readingTime: number;
  /** First tag is the category shown on cards and the post page */
  tags: string[];
  featured: boolean;
  cover: BlogImage | null;
  /** Extra tags for this post's <head>, e.g. font links used by its HTML blocks */
  headInjection: string;
  html: string;
}

const bodies = import.meta.glob<string>('/src/data/blog/posts/*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const posts: BlogPost[] = (postsMeta as Omit<BlogPost, 'html'>[])
  .map((meta) => {
    const html = bodies[`/src/data/blog/posts/${meta.slug}.html`];
    if (!html) {
      throw new Error(`[blog] Missing body file src/data/blog/posts/${meta.slug}.html`);
    }
    return { ...meta, html };
  })
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const knownSlugs = new Set(posts.map((p) => p.slug));
for (const path of Object.keys(bodies)) {
  const slug = path.split('/').pop()!.replace(/\.html$/, '');
  if (!knownSlugs.has(slug)) {
    throw new Error(`[blog] ${path} has no entry in src/data/blog/posts.json`);
  }
}

export function getAllPosts(): BlogPost[] {
  return posts;
}

export function getFeaturedPosts(limit = 5): BlogPost[] {
  return posts.filter((p) => p.featured).slice(0, limit);
}
