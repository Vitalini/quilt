export function languageFromLocale(locale: string) {
  // Accept both BCP 47 (`en-US`) and POSIX-style (`en_US`) separators and
  // return only the top-level language subtag in lowercase.
  return locale.split(/[-_]/)[0].toLowerCase();
}
