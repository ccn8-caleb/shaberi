// Shaberi's settings for the shared concatn8 modules (site/js/c8/, copied from
// ccn8-caleb/concatn8-modules). This file is Shaberi's own: copying a new release of the
// modules never touches it. Every field is required.
//
// Shaberi uses util, pwa and prefs. It keeps its own icons (site/js/core/icons.js, a
// bolder set with a fill option) and has no need for web-core's ui.js.

export default {
  // localStorage keys: shaberi_lang, shaberi_theme (unchanged from before the modules).
  storagePrefix: 'shaberi',
  defaultLang: 'ja',
  // <meta name="theme-color"> for each theme: Shaberi's own, louder palette.
  themeColor: { light: '#fff7ec', dark: '#1a1033' },
  serviceWorker: new URL('../../sw.js', import.meta.url),
};
