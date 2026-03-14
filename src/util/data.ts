import {default as _slugify} from 'slugify';

/**
 * Slugifies a string.
 */
export function slugify(str: string) {
  return _slugify(str, {lower: true});
}
