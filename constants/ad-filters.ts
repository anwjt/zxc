export const AD_BLOCK_PATTERNS = [
    'doubleclick.net',
    'googlesyndication.com',
    'googleadservices.com',
    'adservice.google',
    'facebook.com/tr',
    'connect.facebook.net',
    'analytics.google.com',
    'google-analytics.com',
    'googletagmanager.com',
    'scorecardresearch.com',
    'outbrain.com',
    'taboola.com',
    'advertising.com',
    'amazon-adsystem.com',
    '/ads/',
    '/ad/',
    '/advert',
    '/banner',
    'popup',
    'popunder',
  ];
  
  export const TRACKER_PATTERNS = [
    'analytics',
    'tracking',
    'tracker',
    'telemetry',
    'beacon',
    'pixel',
    'statcounter',
    'hotjar',
    'mixpanel',
    'segment.com',
    'fullstory.com',
  ];
  
  export const AD_BLOCK_CSS = `
    [class*="ad-"],
    [class*="ads-"],
    [id*="ad-"],
    [id*="ads-"],
    [class*="banner"],
    [id*="banner"],
    .advertisement,
    .ad-container,
    .ads-container,
    .sponsored,
    iframe[src*="doubleclick"],
    iframe[src*="googlesyndication"],
    iframe[src*="adservice"] {
      display: none !important;
      visibility: hidden !important;
      opacity: 0 !important;
      width: 0 !important;
      height: 0 !important;
    }
  `;
  