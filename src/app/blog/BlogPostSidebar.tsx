import type { BlogPost } from "@/data/blogPosts";
import { BLOG_FILTER_CATEGORIES, postMatchesCategory } from "@/data/blogCategories";
import BlogSidebarPostLink from "./BlogSidebarPostLink";
import styles from "./BlogPost.module.css";
import Link from "next/link";

type Props = {
  currentPost: BlogPost;
  allPosts: BlogPost[];
  relatedPosts: BlogPost[];
};

function postsForCategory(posts: BlogPost[], category: string, excludeSlug: string, limit = 4) {
  return posts
    .filter((p) => p.slug !== excludeSlug && postMatchesCategory(p, category))
    .slice(0, limit);
}

export default function BlogPostSidebar({ currentPost, allPosts, relatedPosts }: Props) {
  const primaryCategory = currentPost.tags?.[0] ?? "Insights";

  // Only the categories this article belongs to (fall back to its first tag)
  const matched: string[] = BLOG_FILTER_CATEGORIES.filter((c) => postMatchesCategory(currentPost, c));
  const categories = matched.length ? matched : [primaryCategory];

  const groups = categories
    .map((category) => ({ category, posts: postsForCategory(allPosts, category, currentPost.slug) }))
    .filter((group) => group.posts.length > 0);

  return (
    <aside className={styles.sidebar} aria-label="Blog navigation">
      {groups.length > 0 ? (
        <div className={`${styles.sidebarBlock} ${styles.sidebarCategories}`}>
          <h2 className={styles.sidebarHeading}>Relevant blogs</h2>
          {groups.map(({ category, posts }) => (
            <div key={category} className={styles.categoryGroup}>
              <Link
                href={`/blog?category=${encodeURIComponent(category)}`}
                className={`${styles.categoryLabel} ${styles.categoryLabelActive}`}
              >
                {category}
              </Link>
              {posts.map((p) => (
                <BlogSidebarPostLink key={p.slug} post={p} />
              ))}
            </div>
          ))}
        </div>
      ) : null}

      {relatedPosts.length > 0 ? (
        <div className={styles.sidebarBlock}>
          <h2 className={styles.sidebarHeading}>Related post</h2>
          <div className={styles.relatedList}>
            {relatedPosts.map((rp) => (
              <div key={rp.slug} className={styles.relatedItem}>
                <BlogSidebarPostLink post={rp} />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <Link href="/blog" className={styles.backLink}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to blog page
      </Link>
    </aside>
  );
}
