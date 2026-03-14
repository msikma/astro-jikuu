
import {getYearMonthTimestamp} from '@jikuu/util/time.ts';
import {type CollectionEntry, getCollection, render} from 'astro:content';

/**
 * Returns all posts ordered by publication date.
 */
export async function getPosts(): Promise<CollectionEntry<'post'>[]> {
  const posts = (await getCollection('post')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  return posts;
}

/**
 * Wraps posts per month.
 * 
 * Used on the archive page.
 */
export function wrapPostsPerMonth(posts: CollectionEntry<'post'>[]): [string, CollectionEntry<'post'>[]][] {
  const monthMap = new Map<string, CollectionEntry<'post'>[]>();

  for (const post of posts) {
    const postMonth = getYearMonthTimestamp(post.data.pubDate);
    if (!monthMap.has(postMonth)) {
      monthMap.set(postMonth, []);
    }
    monthMap.get(postMonth)!.push(post);
  }

  return [...monthMap.entries()];
}
