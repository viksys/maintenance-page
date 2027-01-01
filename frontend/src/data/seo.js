/*
  SEO / entity registry — single source of truth for page metadata.

  Consumed by:
    - src/components/Seo.js   (runtime <head> management)
    - src/pages/*Detail.js    (detailMeta, for the data-driven detail routes)
    - src/data/searchIndex.js (ROUTES, for the site search index)
    - scripts/generate-seo.js (sitemap.xml + static prerendered head tags)

  Principles:
    - Every route has a unique, human-written title and description.
    - Descriptions read as sentences a person would want to see in a result,
      not keyword lists. Entity coverage comes from writing accurately about
      the subject, not from repetition.
    - No unverifiable superlatives ("first", "only", "largest", "best").

  This module must not import anything. Two reasons, both load-bearing:
  scripts/generate-seo.js evaluates this file directly in Node at build time,
  where a bundler alias like '@/components/Icon' cannot be resolved; and it is
  reached from the application shell, so an import of a data module would pull
  every page's content into the first chunk a visitor downloads. Metadata for
  the data-driven routes is derived by detailMeta() from a record the caller
  already holds, not by importing the data modules here.
*/

export const SITE = {
  name: 'VIKASANA Systems',
  legalName: 'VIKASANA Systems Private Limited',
  url: 'https://vikasanasystems.tech',
  logo: 'https://vikasanasystems.tech/assets/img/Vikasana_Systems_on-light.svg',
  ogImage: 'https://vikasanasystems.tech/assets/img/og-card.jpg',
  email: 'info@vikasanasystems.tech',
  locality: 'Mangaluru',
  region: 'Karnataka',
  country: 'India',
  founded: '2026',
  /* Empty by direction: there is no published social presence, and
     Seo.js's setMeta() drops the twitter:site tag entirely when this is
     falsy rather than emitting content="". twitter:card, :image and :title
     stay — those format a shared link, they do not claim an account. */
  twitter: '',
  description:
    'VIKASANA Systems is a software-defined, hardware-enabled defence technology company building command and control, interoperability, and edge-intelligence software for autonomous defence systems. Based in Mangaluru, Karnataka, India.',
};

/*
  The default social card.

  A dedicated 1200×630 JPEG rather than one of the page images: card renderers
  crop to that ratio and several of them still refuse WebP, and every raster
  asset on the site is now WebP. The dimensions live here because they are
  declared to crawlers in og:image:width/height — a size we do not know is a
  size we must not assert, so anything else is published without them.
*/
export const SOCIAL_CARD = {
  url: SITE.ogImage,
  width: '1200',
  height: '630',
  alt: 'VIKASANA Systems — mission systems for autonomous defence',
};

/* Site-relative paths are stored throughout the data modules; crawlers require
   absolute URLs in og:image and friends. Already-absolute values pass through
   so a caller can point at an external asset. */
export function absoluteUrl(value) {
  if (!value) return '';
  const v = String(value).trim();
  if (!v) return '';
  if (/^https?:\/\//i.test(v)) return v;
  return `${SITE.url}${v.startsWith('/') ? '' : '/'}${v}`;
}

/*
  RECORD SLUG vs PUBLIC PATH, for the three hardware devices.

  A hardware record's slug is its model designation — 'gcs-x-l' — and that is
  what App.js hands <HardwareProduct slug=…> and what HARDWARE is keyed by. The
  public URL is not the model number: the devices sit under /products/hardware/
  with descriptive slugs, because that is what a buyer actually searches for.

  This lives HERE, in the registry, and not beside the records in data/hardware.js,
  because scripts/generate-seo.js evaluates seo.js as a LEAF module with no
  imports and stubs any import it does not know — a stubbed hardwarePath would
  return null and write a silently wrong canonical URL into every shell. The
  registry is the one module that may not import, so the mapping comes to it.
*/
export const HARDWARE_PUBLIC_SLUG = {
  'gcs-x-l': 'rugged-mission-pc',
  'gcs-x-h': 'tactical-tablet',
  'ecm-x': 'edge-compute-module',
};

export const HARDWARE_INDEX = '/products/hardware';

/** The public URL of one device, by record slug; null for anything else. */
export const hardwarePath = (slug) =>
  HARDWARE_PUBLIC_SLUG[slug] ? `${HARDWARE_INDEX}/${HARDWARE_PUBLIC_SLUG[slug]}` : null;

/*
  The one normal form for a path.

  sitemap.xml lists /company. A visitor can arrive at /company/, /Company, or
  /company?utm_source=x, and a canonical tag that echoes the address bar
  declares each of those a separate URL — which is the duplication the canonical
  tag exists to prevent. Normalising here means the canonical, og:url and the
  ROUTES lookup all agree with the sitemap: lower case, no query, no fragment,
  no repeated slashes, and no trailing slash except at the root.
*/
export function canonicalPath(pathname) {
  const raw = pathname == null ? '/' : String(pathname);
  const bare = raw.split('#')[0].split('?')[0].toLowerCase().replace(/\/{2,}/g, '/');
  const tidy = bare.replace(/\/+$/, '') || '/';
  return LEGACY_PATHS[tidy] || tidy;
}

/*
  Paths that used to be canonical and are not any more.

  The hardware devices moved from /hardware/<model> to
  /products/hardware/<descriptive-slug>, and DRISHTIKON-C2 from
  /software/drishtikon. Those URLs are indexed and linked from outside the site,
  so normalising them here keeps one canonical tag per device: an arrival on the
  old address declares the new one rather than competing with it.

  This is the canonical-tag half of the move. It does NOT redirect — see the
  redirects in vercel.json and the note in scripts/check-links.js.
*/
export const LEGACY_PATHS = {
  ...Object.keys(HARDWARE_PUBLIC_SLUG).reduce((acc, slug) => {
    acc[`/hardware/${slug}`] = hardwarePath(slug);
    return acc;
  }, {}),
  '/software/drishtikon': '/products/software/drishtikon-c2',
};

/* Titles are suffixed with the brand automatically; keep the `title` field short. */
const suffix = (t) => (t ? `${t} | VIKASANA Systems` : 'VIKASANA Systems');

/*
  Route metadata. `type` selects the schema emitted by <Seo>:
    website | organization | product | service | article | collection | faq | legal
*/
export const ROUTES = {
  /*
    Unlisted. Present here so the prerendered shell gets its own <title> and
    description rather than falling back to the site name — check-artifact
    requires every shell to have a distinct title, and a shell sharing the site
    name would collide with another.

    Being in ROUTES does NOT publish it: sitemapRoutes() in
    scripts/generate-seo.js filters everything named in scripts/hidden-routes.js,
    and the shell is written noindex with no canonical.
  */

  '/meet-scheduler': {
    title: 'Schedule a Call',
    description: 'Pick a time for a short introductory call with VIKASANA Systems.',
    type: 'website',
    priority: 0.1,
  },

  '/': {
    title: 'Mission Systems for Autonomous Defence',
    description:
      'VIKASANA Systems builds the command, control, interoperability, and edge-intelligence software — and the hardware to run it in the field — so heterogeneous autonomous systems operate as one coordinated force. Engineered in Mangaluru, India.',
    type: 'website',
    priority: 1.0,
  },

  /* --- Platforms ---------------------------------------------------------- */
  '/products/platform/vikasana-control': {
    title: 'VIKASANA Control — Unified Command & Control',
    description:
      'VIKASANA Control is a Unified command and control platform for heterogeneous unmanned systems, and the home of DRISHTIKON-C2, a Unifiedground control and mission management platform built around interoperability and human authority.',
    type: 'product',
    breadcrumb: [['Products', '/products/platform'], ['VIKASANA Control', '/products/platform/vikasana-control']],
    priority: 0.9,
  },
  '/products/platform/vikasana-edge': {
    title: 'VIKASANA Edge — Tactical Edge Computing',
    description:
      'VIKASANA Edge brings distributed compute, local sensor fusion, and mesh communications to the tactical edge, so a unit stays functional when the link back to command is degraded or unavailable.',
    type: 'product',
    breadcrumb: [['Products', '/products/platform'], ['VIKASANA Edge', '/products/platform/vikasana-edge']],
    priority: 0.9,
  },
  '/products/platform/vikasana-core': {
    title: 'VIKASANA CORE | AI-Enabled Command & Control for Multi-Domain Defence',
    description:
      'VIKASANA CORE is a multi-domain command and control platform for UAVs, UGVs, USVs and surveillance systems, combining sensor fusion, AI-enabled decision support, fleet management and distributed mission operations.',
    type: 'product',
    breadcrumb: [['Products', '/products/platform'], ['VIKASANA Core', '/products/platform/vikasana-core']],
    priority: 0.9,
  },


  /* --- Indexes ------------------------------------------------------------ */

  '/hardware': {
    title: 'Mission Computing Hardware',
    description:
      'The Rugged Mission PC, Tactical Tablet, and Edge Compute Module — purpose-built rugged hardware engineered to run the DRISHTIKON-C2 command-and-control stack in the field. Hardware built only where mission software performance depends on it.',
    type: 'collection',
    priority: 0.8,
  },


  /* --- Knowledge / editorial ---------------------------------------------- */
  '/knowledge': {
    title: 'Defence Technology Knowledge Base',
    description:
      'Clear definitions of the terms used across autonomous defence: ground control stations, command and control software, mission management, tactical edge computing, sensor fusion, multi-domain operations, and software-defined defence.',
    type: 'faq',
    priority: 0.9,
  },

  /* --- Company ------------------------------------------------------------ */
  '/company': {
    title: 'About VIKASANA Systems',
    description:
      'VIKASANA Systems is an indigenous defence technology company building the coordination layer above unmanned platforms — command, control, interoperability, and edge intelligence — from Mangaluru, Karnataka.',
    type: 'organization',
    priority: 0.9,
  },
  '/careers': {
    title: 'Careers — Build Mission Systems from Mangaluru',
    description:
  'Explore current job openings and internship opportunities at VIKASANA Systems.',
    type: 'website',
    priority: 0.8,
  },
  '/products/software/drishtikon-c2': {
    title:'DRISHTIKON NGC2 — Next Generation Command & Control',

    description:'Explore DRISHTIKON NGC2, VIKASANA’s multi-vendor, multi-fleet command and control platform for unmanned systems powered by UVICA architecture.',
    type: 'product',
    breadcrumb: [['Products', '/products/platform'], ['DRISHTIKON-C2', '/products/software/drishtikon-c2']],
    priority: 0.9,
  },

  /* The three VIKASANA Edge hardware devices. Titles carry the product name
     and the model designation, because procurement searches for one and
     operators search for the other. Descriptions state what the device is for,
     not what it is certified to — specifications are provisional and the pages
     say so. */
  '/products/hardware/rugged-mission-pc': {
    title: 'Rugged Mission PC (GCS-X-L) — Portable Operator Console',
    description:
      'The Rugged Mission PC is a portable operator console under VIKASANA Edge, engineered to run the full DRISHTIKON-C2 command-and-control stack on-device — built for heat, vibration, dust, intermittent power, and drop survival.',
    type: 'product',
    breadcrumb: [['Hardware', '/hardware'], ['Rugged Mission PC', '/products/hardware/rugged-mission-pc']],
    priority: 0.85,
  },
  '/products/hardware/tactical-tablet': {
    title: 'Tactical Tablet (GCS-X-H) — Rugged Handheld Command',
    description:
      'The Tactical Tablet is a ruggedised handheld under VIKASANA Edge, carrying the same DRISHTIKON-C2 command layer as the console in a form factor built for forward and dismounted operators.',
    type: 'product',
    breadcrumb: [['Hardware', '/hardware'], ['Tactical Tablet', '/products/hardware/tactical-tablet']],
    priority: 0.85,
  },
  '/products/hardware/edge-compute-module': {
    title: 'Edge Compute Module (ECM-X) — Headless Tactical Compute',
    description:
      'The Edge Compute Module is a headless, mountable compute node under VIKASANA Edge, running sensor fusion, inference, and mission processing at the point of collection with no reachback dependency.',
    type: 'product',
    breadcrumb: [['Hardware', '/hardware'], ['Edge Compute Module', '/products/hardware/edge-compute-module']],
    priority: 0.85,
  },
  /* The contact page. It answers where-we-are as well, but it is named and
     addressed for the question people actually come with.

     Moved from '/locations' on 23 September 2026, because a link labelled
     Contact Us that puts "locations" in the address bar reads as a
     misdirect. /locations redirects here — see the note in App.js.

     Priority 0.8, raised from 0.6: with the old /contact and /talk-to-sales
     retired, this is the site's only enquiry surface. */
  '/contact': {
    title: 'Contact Us',
    description:
      'For all queries and information, write to VIKASANA Systems at info@vikasanasystems.tech. Based in Mangaluru, Karnataka, with engineering, integration, and operations in one place.',
    type: 'organization',
    priority: 0.8,
  },

  /* --- Legal -------------------------------------------------------------- */
  '/privacy-policy': {
    title: 'Privacy Policy',
    description:
      'How VIKASANA Systems Private Limited collects, uses, maintains, and protects your information, and the rights available to you.',
    type: 'legal',
    priority: 0.3,
  },
  '/cookie-policy': {
    title: 'Cookie Policy',
    description:
      'How VIKASANA Systems Private Limited uses cookies and similar technologies, the categories in use, and how to manage or withdraw consent.',
    type: 'legal',
    priority: 0.3,
  },
  '/security-policy': {
    title: 'Security Policy & Responsible Disclosure',
    description:
      'How to report a security vulnerability to VIKASANA Systems: responsible disclosure process, security contact, safe harbor statement, and our response process.',
    type: 'legal',
    priority: 0.5,
  },
  '/terms-of-use': {
    title: 'Terms of Use',
    description:
      'Terms governing access to and use of the VIKASANA Systems website, alongside our privacy and cookie policies.',
    type: 'legal',
    priority: 0.2,
  },
  '/site-map': {
    title: 'Site Map',
    description:
      'A complete index of every public page on the VIKASANA Systems website, organised by products, company, resources, and legal.',
    type: 'collection',
    priority: 0.4,
  },
};

/*
  The data-driven route families. There is one: /hardware.

  ROUTES above covers the pages whose copy is written by hand. Anything under a
  detail index is generated from a data module instead, so the registry and the
  rendered page cannot disagree.

  This table once described seven families and fifty-six records. Six of those
  families and the eight records of the seventh were placeholder content for
  products the company does not build, and were removed. The mechanism is kept
  at one family rather than collapsed into a special case, because the cost of
  generality here is a four-line object and the cost of un-collapsing it later
  is every consumer.

  `label` and `index` are the breadcrumb text and the index page the family
  hangs off; `type` selects the schema, matching the vocabulary used by ROUTES.
*/
export const DETAIL_SECTIONS = {
  hardware: { label: 'Hardware', index: '/hardware', type: 'product' },
};

/*
  The PUBLIC url of one detail record.

  For hardware the public slug is not the record slug (see HARDWARE_PUBLIC_SLUG),
  so this is the only correct way to address a device. Anything else, and any
  record with no mapping, falls back to the section index — which is still right
  for a family whose URLs are its slugs.

  scripts/generate-seo.js calls this too, so the prerenderer, the sitemap and
  the registry lookup below cannot disagree about where a page lives.
*/
export function detailPath(section, slug) {
  const mapped = section === 'hardware' ? hardwarePath(slug) : null;
  if (mapped) return mapped;
  const meta = DETAIL_SECTIONS[section];
  return meta ? `${meta.index}/${slug}` : null;
}

/* A title written as a sentence ends in a full stop. In a <title> the stop sits
   directly before the brand separator — "Collection is not the constraint. |
   VIKASANA Systems" — where it does nothing, so it is dropped here rather than
   by editing the copy the page displays. */
const trimTitle = (t) => String(t == null ? '' : t).trim().replace(/\.+$/, '');

/*
  Metadata for one detail page, derived from the record the page already holds.

  A detail page reads its item from the data module, then spreads the result of
  this call into <Seo>:

    const item = getHardwareProduct(slug);
    return <Seo {...detailMeta({ section: 'hardware', ...item })} />;

  The summary field is read through a chain of spellings — description, summary,
  excerpt, intro, lead. Only hardware.js feeds this today, and its records carry
  `intro`; the rest of the chain is tolerance for a second data module arriving
  with its own vocabulary, so a caller never has to rename a field to be read.

  Precedence is: what the caller passes, then a hand-written ROUTES entry for
  the same path, then the record. The three devices are written by hand as well
  as generated, and written copy beats derived copy, so calling this from those
  pages is safe rather than a downgrade. Adding a ROUTES entry for any other
  detail route takes effect the same way, with no change here.

  Returns {title, description, type, image, breadcrumb}. `description` is left
  undefined when the record carries nothing usable, so <Seo> falls through to
  its own defaults rather than being handed the boilerplate. An unrecognised
  section or a missing slug returns an empty object: that is a wiring mistake
  rather than a content state, and falling back to the registry is better than
  publishing a breadcrumb that points at a page which does not exist.
*/
export function detailMeta(item) {
  const it = item || {};
  const section = DETAIL_SECTIONS[it.section];
  if (!section || !it.slug) return {};

  const url = `${section.index}/${it.slug}`;

  /*
    The registry is keyed by PUBLIC url, and a hardware record's slug is its
    model designation — 'gcs-x-l', not 'rugged-mission-pc'. So the lookup and
    the derived breadcrumb use different addresses: the written entry is found
    under /products/hardware/<public-slug>, while a record with no entry still
    derives its trail under the section index the reader navigates by.
  */
  const written = ROUTES[detailPath(it.section, it.slug) || url] || {};

  const name = trimTitle(it.name || it.title);
  const summary = it.description || it.summary || it.excerpt || it.intro || it.lead;

  return {
    title: written.title || name || undefined,
    description: written.description || summary || undefined,
    type: it.type || written.type || section.type,
    /* The item's own image, so a shared card is the fallback rather than the
       rule. <Seo> makes it absolute and declares dimensions only for the
       default card, whose size it knows. */
    image: it.image || written.image || SOCIAL_CARD.url,
    breadcrumb: written.breadcrumb || [
      [section.label, section.index],
      [name || it.slug, url],
    ],
  };
}

/* Registry lookup. Normalised so /Company/ and /company resolve to the same
   entry rather than the second one silently falling through to the defaults. */
export function metaFor(pathname) {
  return ROUTES[canonicalPath(pathname)] || null;
}

export const pageTitle = suffix;

/* Hand-written routes, in registry order. Read by scripts/generate-seo.js when
   it builds sitemap.xml; detail routes are derived there from the data modules
   and appended. */
export const STATIC_ROUTES = Object.keys(ROUTES);
