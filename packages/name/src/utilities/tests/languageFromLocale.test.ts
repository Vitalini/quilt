import {languageFromLocale} from '../languageFromLocale';

describe('languageFromLocale()', () => {
  it('returns the locale as-is when it is already a top-level language', () => {
    expect(languageFromLocale('en')).toBe('en');
    expect(languageFromLocale('ja')).toBe('ja');
    expect(languageFromLocale('zh')).toBe('zh');
  });

  it('lowercases the language subtag', () => {
    expect(languageFromLocale('EN')).toBe('en');
    expect(languageFromLocale('JA')).toBe('ja');
  });

  it('extracts the top-level language from a BCP 47 locale with a region subtag', () => {
    expect(languageFromLocale('en-US')).toBe('en');
    expect(languageFromLocale('zh-CN')).toBe('zh');
    expect(languageFromLocale('zh-TW')).toBe('zh');
    expect(languageFromLocale('ja-JP')).toBe('ja');
  });

  it('extracts the top-level language from a POSIX-style locale using an underscore', () => {
    expect(languageFromLocale('en_US')).toBe('en');
    expect(languageFromLocale('zh_CN')).toBe('zh');
    expect(languageFromLocale('ja_JP')).toBe('ja');
  });

  it('handles mixed-case regional locales', () => {
    expect(languageFromLocale('ZH-cn')).toBe('zh');
    expect(languageFromLocale('Ja_jp')).toBe('ja');
  });
});
