
// Locale we're using for all time formatting.
export const locale = 'ja-JP';

// Regular formatter, used for the primary post date at the top (underneath the title).
export const fmtRegular = new Intl.DateTimeFormat(locale, {weekday: undefined, year: 'numeric', month: 'long', day: 'numeric'});
// Year and month only formatter, used on the archive page to delineate months.
export const fmtYearMonth = new Intl.DateTimeFormat(locale, {year: 'numeric', month: 'long'});
// Relative formatter, used in various places in addition to the main timestamp.
export const fmtRelative = new Intl.RelativeTimeFormat(locale, {style: 'long', numeric: 'auto'});

/**
 * Returns an ISO date-only timestamp.
 */
export function getISODateTimestamp(date: Date | undefined) {
  if (date == null) {
    return 'Unknown';
  }
  return date.toISOString().split('T')[0];
}

/**
 * Returns a formatted absolute timestamp.
 */
export function getAbsoluteTimestamp(date: Date): string {
  return fmtRegular.format(date)
}

/**
 * Returns a formatted relative timestamp.
 */
export function getRelativeTimestamp(dateA: Date, dateB: Date = new Date()): string {
  const diffInSeconds = Math.round((Number(dateA) - Number(dateB)) / 1000);
  
  const units = {
    year:    60 * 60 * 24 * 365,
    month:   60 * 60 * 24 * 30,
    week:    60 * 60 * 24 * 7,
    day:     60 * 60 * 24,
    hour:    60 * 60,
    minute:  60,
    second:  1
  }

  let formattedTimestamp = fmtRelative.format(0, 'second');
  
  for (const [unit, seconds] of Object.entries(units)) {
    if (Math.abs(diffInSeconds) >= seconds || unit === 'second') {
      const value = Math.round(diffInSeconds / seconds);
      formattedTimestamp = fmtRelative.format(value, unit as Intl.RelativeTimeFormatUnit);
      break;
    }
  }
  
  if (locale === 'ja-JP') {
    formattedTimestamp = formattedTimestamp.replaceAll(' ', '');
  }
  
  return formattedTimestamp;
};

/**
 * Returns the year and month for a given date.
 */
export function getYearMonthTimestamp(date: Date): string {
  return fmtYearMonth.format(date)
}

/**
 * Returns a hybrid timestamp, containing both an absolute and a relative part.
 */
export function getHybridTimestamp(date: Date | undefined, noRelativePart: boolean = false): string {
  if (date == null) {
    return 'Unknown';
  }
  const absoluteTimestamp = getAbsoluteTimestamp(date);
  const relativeTimestamp = getRelativeTimestamp(date);
  if (noRelativePart) {
    return absoluteTimestamp;
  }
  return combineHybridTimestamp(absoluteTimestamp, relativeTimestamp);
}

/**
 * Combines an absolute and relative timestamp together into a single string.
 */
function combineHybridTimestamp(absoluteTimestamp: string, relativeTimestamp: string): string {
  let left = ' (';
  let right = ') ';
  if (locale === 'ja-JP') {
    left = '（';
    right = '）';
  }
  return [absoluteTimestamp, left, relativeTimestamp, right].join('')
}
