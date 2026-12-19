// ─────────────────────────────────────────────────────────────
// Project data. Each entry powers both the Work list and the
// case-study page (/project/:id).
// ─────────────────────────────────────────────────────────────

import hrmStaffWorkspace from '../assets/hrm/hrm-staff-workspace.jpg';
import hrmSignIn from '../assets/hrm/hrm-sign-in.jpg';
import hrmLivePresence from '../assets/hrm/hrm-live-presence.jpg';
import makeupStoreHero from '../assets/makeup-store/makeup-store-hero.jpg';
import makeupStoreAppBanner from '../assets/makeup-store/makeup-store-app-banner.jpg';
import dacianaHero from '../assets/daciana/daciana-hero.jpg';

export const projects = [
  {
    id: 'the-makeup-store-wangkhei',
    title: 'The Makeup Store Wangkhei',
    shortTitle: 'The Makeup Store',
    year: '2025',
    category: 'Beauty & Retail',
    type: 'Web App · iOS · Android',
    featured: true,
    rating: '4.8',
    ratingMeta: '120+ reviews on Play Store',
    summary:
      'A full e-commerce storefront for a luxury makeup retailer in Imphal, shipped with live Android and iOS apps.',
    problem:
      'A local luxury beauty retailer was limited to walk-in customers and needed to sell online, manage a large multi-brand catalog, and reach shoppers across Imphal East and West.',
    approach:
      'Built a complete storefront with brand and category browsing, search, wishlist, accounts, cart and checkout, offers, rewards, and local shipping rules, all backed by an admin-managed product catalog. The site was then packaged as native Android and iOS apps for on-the-go shopping.',
    outcome:
      'Live on both Google Play (4.8★, 120+ reviews) and the App Store, selling a full catalog of luxury makeup and skincare brands.',
    role: 'Design & Development',
    tech: ['Next.js', 'Supabase', 'TailwindCSS', 'Android (TWA)', 'iOS'],
    cover: makeupStoreHero,
    views: [
      {
        label: 'Storefront',
        src: makeupStoreHero,
      },
      {
        label: 'App',
        src: makeupStoreAppBanner,
      },
      {
        label: 'Catalog',
        src: 'https://play-lh.googleusercontent.com/zSDjHhn7ehIOHfurwYupa8n9QplLtAZphaYIUWiXsAkqlWv1TgLqlAcsoj222s5HN46nIXMfCVJgDnz_pxcH8A=w1052-h592-rw',
      },
      {
        label: 'Checkout',
        src: 'https://play-lh.googleusercontent.com/Lvi1yQXDNiW5PfcKXNd3VCaBiXN-J40OIl601C3_c_k7fZ_rckau1CmRBLHopnyzH1xe-fEbkdAwSHKr8D1eKQ=w1052-h592-rw',
      },
    ],
    screenshots: [
      makeupStoreAppBanner,
      'https://play-lh.googleusercontent.com/zSDjHhn7ehIOHfurwYupa8n9QplLtAZphaYIUWiXsAkqlWv1TgLqlAcsoj222s5HN46nIXMfCVJgDnz_pxcH8A=w1052-h592-rw',
      'https://play-lh.googleusercontent.com/Lvi1yQXDNiW5PfcKXNd3VCaBiXN-J40OIl601C3_c_k7fZ_rckau1CmRBLHopnyzH1xe-fEbkdAwSHKr8D1eKQ=w1052-h592-rw',
    ],
    liveUrl: 'https://themakeupstorewangkhei.com',
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.themakeupstorewangkhei.twa',
    appStoreUrl: 'https://apps.apple.com/in/app/the-makeup-store/id6807716530',
    githubUrl: null,
    color: '#1b131d',
    accent: '#c4ceff',
  },
  {
    id: 'daciana',
    title: 'Daciana',
    shortTitle: 'Daciana',
    year: '2025',
    category: 'Cosmetics & Stationery',
    type: 'Web App · iOS · Android',
    featured: true,
    rating: null,
    ratingMeta: 'Live on Play Store & App Store',
    summary:
      'A dual-category online store uniting cosmetics and stationery in two cleanly separated product worlds.',
    problem:
      'A brand selling both cosmetics and stationery needed a single online store that kept two very different product lines easy to browse without feeling disjointed.',
    approach:
      'Built a unified storefront with a clear category split, product variants, discounts, saved items, customer accounts, and a bag and checkout flow, plus a self-serve admin for managing the catalog.',
    outcome:
      'Live online store plus native Android and iOS apps, serving cosmetics and stationery customers from a single, easy-to-manage storefront.',
    role: 'Design & Development',
    tech: ['Next.js', 'Supabase', 'TailwindCSS', 'Android', 'iOS'],
    cover: dacianaHero,
    views: [
      {
        label: 'Storefront',
        src: dacianaHero,
      },
      {
        label: 'Everyday',
        src: 'https://bcozsouelwdvlkcfxerx.supabase.co/storage/v1/object/public/storefront-media/storefront/collections/everyday-edit-4fb82874381d.webp',
      },
      {
        label: 'Beauty',
        src: 'https://bcozsouelwdvlkcfxerx.supabase.co/storage/v1/object/public/storefront-media/storefront/collections/beauty-edit-3737f8c0a043.webp',
      },
      {
        label: 'Stationery',
        src: 'https://bcozsouelwdvlkcfxerx.supabase.co/storage/v1/object/public/storefront-media/storefront/collections/stationery-edit-6d954d3300ea.webp',
      },
    ],
    screenshots: [
      'https://bcozsouelwdvlkcfxerx.supabase.co/storage/v1/object/public/storefront-media/storefront/collections/beauty-edit-3737f8c0a043.webp',
      'https://bcozsouelwdvlkcfxerx.supabase.co/storage/v1/object/public/storefront-media/storefront/collections/stationery-edit-6d954d3300ea.webp',
      'https://play-lh.googleusercontent.com/Nb4zEaUjT5E0IgXZWNvEb-CGGfJUoNGOtwOm9ubBsvnOqXakxMRXdRD26iNf4_l8BX3ojUdK3trO7YSNta93mQ=w526-h296-rw',
      'https://play-lh.googleusercontent.com/5PWNTBU6bGrU7exj9TYw4iw1h9MrYt31vJZBw4Xx_cZNHrAACOl11099jVTM8MY6t7Ltp59FrJeKzO942dhYsA=w526-h296-rw',
      'https://play-lh.googleusercontent.com/8jO-oqoAHwT9TLlhPYd3bMFE3r3dYHkfOWfs1CIBpaSwhkyYTJXCk1RC4QuxDo9Og5nbT6w0_JS0LLowHG1pt5A=w526-h296-rw',
    ],
    liveUrl: 'https://dacianastore.in',
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.luwangtech.daciana',
    appStoreUrl: 'https://apps.apple.com/in/app/daciana-store/id6835797825',
    githubUrl: null,
    color: '#171520',
    accent: '#c4ceff',
  },
  {
    id: 'hrm-portal',
    title: 'The Makeup Store HRM',
    shortTitle: 'Store HRM',
    year: '2026',
    category: 'Internal Tools & Operations',
    type: 'Web App',
    featured: true,
    rating: null,
    ratingMeta: 'Live staff & admin workspace',
    summary:
      'A custom HR and store operations portal covering staff shifts, live floor presence, attendance tracking, leave requests, and payroll.',
    problem:
      'Running a busy beauty retailer meant coordinating floor shifts, attendance, daily checklists, leave requests, and payroll across staff without a single shared workspace.',
    approach:
      'Designed and built separate staff and administration workspaces. Staff can view their daily shift, upcoming schedule, tasks, checklists, and request shift changes. Admins get live floor presence, attendance stations, shift planning, swap and leave approvals, location audits, consolidated reports, and payroll.',
    outcome:
      'In daily production use at hrm.themakeupstorewangkhei.com, uniting scheduling, attendance, and operations in one focused dark-mode web app.',
    role: 'Design & Development',
    tech: ['Web App', 'Auth & Roles', 'Attendance', 'Shift Planner', 'Payroll'],
    cover: hrmSignIn,
    views: [
      { label: 'Sign in', src: hrmSignIn },
      { label: 'Staff workspace', src: hrmStaffWorkspace },
      { label: 'Live presence', src: hrmLivePresence },
    ],
    screenshots: [hrmStaffWorkspace, hrmLivePresence],
    liveUrl: 'https://hrm.themakeupstorewangkhei.com',
    playStoreUrl: null,
    appStoreUrl: null,
    githubUrl: null,
    color: '#1b131d',
    accent: '#c4ceff',
  },
];
