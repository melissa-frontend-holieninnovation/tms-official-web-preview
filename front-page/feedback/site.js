// What this page is made of. The tool itself knows nothing about the page: another website only needs its own copy of this file.

/** Which list the feedback goes to, and the receiver that files it there. */
export const SITE = 'website';
export const ENDPOINT = 'https://senditgo-review-feedback.review-feedback-receiver.workers.dev/feedback';
/** The site's base folder; this file is served from <base>feedback/. */
export const BASE = new URL('..', import.meta.url).pathname;
/** Which product a report is about, and which version of it. The number is asked once, when the page opens. */
export const part = () => 'website';
export const version = async () => (await (await fetch(`${BASE}preview-version.json`, { cache: 'no-store' })).json()).source.slice(0, 9);
/** The page starts with only the small tab: an open panel stood on the words and buttons of the first screen (28 Dec 2026). */
export const OPEN_AT_START = false;

/** Sections of the front page. The one that most recently passed the middle of the window is where the reader is. */
export const SECTIONS = [
  ['#main-content', 'Opening'],
  ['#sam', 'Meet SAM'],
  ['#console', 'Fleet screen'],
  ['#fleet-features', 'Fleet features'],
  ['#platform', 'Driver phone'],
  ['#delivery-tracking', 'Delivery tracking'],
  ['#activity', 'Results'],
  ['#features', 'Benefits'],
  ['[aria-labelledby="closing-title"]', 'Get started'],
  ['#root footer', 'Footer'],
];

/** Pages below the site's base folder. The front page is the empty path. */
const PAGES = { contact: 'Contact', 'privacy-policy': 'Privacy', 'design-review/privacy-policy': 'Privacy', company: 'About' };
export const pageName = rest => PAGES[rest];

/** Ready flows. The goal is shown; the expected steps appear only in the report, so they give nothing away. */
export const FLOWS = [
  { id: 'web-understand', name: ['Understand the product', '了解產品'], goal: ['Find out what it does and for whom.', '了解它能做什麼、適合誰用。'], steps: ['Opening', 'Meet SAM', 'Fleet screen', 'Fleet features', 'Results'] },
  { id: 'web-contact', name: ['Decide and get in touch', '決定並聯絡我們'], goal: ['Decide if it fits you, then find how to ask for access.', '判斷是否適合你，再找出如何申請試用。'], steps: ['Opening', 'Benefits', 'Get started', 'Contact'] },
  { id: 'web-driver', name: ['Look as a driver', '以司機的角度看'], goal: ['Find out what changes for a driver.', '了解司機的工作會有什麼不同。'], steps: ['Opening', 'Driver phone', 'Get started'] },
  { id: 'web-privacy', name: ['Check privacy', '查看隱私權'], goal: ['Find out what happens to your data, then return.', '查看你的資料會如何處理，再回到首頁。'], steps: ['Footer', 'Privacy', 'Opening'] },
];
