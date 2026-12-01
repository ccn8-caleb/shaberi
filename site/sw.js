// Shaberi's service worker: the shared concatn8 one (js/c8/sw/core.js), network-first
// with an offline cache.
//
// CI replaces VERSION and PRECACHE at deploy time (`bh static stamp`). Locally they stay
// as below and pages are cached as they are visited.

const VERSION = 'dev';
const PRECACHE = [];
importScripts('js/c8/sw/core.js');
c8ServiceWorker({ name: 'shaberi', version: VERSION, precache: PRECACHE });
