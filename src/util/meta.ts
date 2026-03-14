import {locale, getAbsoluteTimestamp, getRelativeTimestamp} from './time.ts';

/**
 * Returns an article's byline.
 */
export function getMetaByline(author: string | undefined, date: Date, includeAbsolute: boolean = false): string {
  const absoluteTimestamp = getAbsoluteTimestamp(date);
  const relativeTimestamp = getRelativeTimestamp(date);

  let authorByline = '';

  if (locale === 'ja-JP') {
    authorByline = `${relativeTimestamp}に${author ? `${author}から投稿されました` : '投稿'}`;
    if (includeAbsolute) {
      authorByline = `${absoluteTimestamp}（${authorByline}）`
    }
    return authorByline;
  }

  authorByline = `Posted ${relativeTimestamp}${author ? ` by ${author}` : ''}`;

  if (includeAbsolute) {
    authorByline = `${absoluteTimestamp} (${authorByline})`;
  }

  return authorByline;
}

/**
 * Returns an article's tags prefix.
 */
export function getMetaTagsPrefix(): string {
  if (locale === 'ja-JP') {
    return `タグ：`
  }
  return `Tags: `;
}

/**
 * Returns a tag archive header.
 */
export function getTagArchiveHeader(tagName: string) {
  if (locale === 'ja-JP') {
    return `タグ：${tagName}が付けられている投稿1件を表示しています`;
  }
  return `Posts tagged with "${tagName}"`
}
