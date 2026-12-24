/*
 * Every address of the site with the data search engines and link previews need. The
 * application, the prerender step and the checks all read this one table.
 */
import { guides, homeFaq, partyFaq } from './content/guides.js';
import { dishTexts } from './content/dishes.js';
import { menu } from './data/menu.js';

export const origin = 'https://kebab.dawidolko.pl';
export const siteName = 'Kebab House';
/** Day of the last change to the content, for the sitemap. */
const updated = '2026-12-24';

const author = { '@type': 'Person', name: 'Dawid Olko', url: 'https://dawidolko.pl' };

const trail = (...steps) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...steps].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: origin + path,
  })),
});

const questions = (faq) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(([name, text]) => ({
    '@type': 'Question',
    name,
    acceptedAnswer: { '@type': 'Answer', text },
  })),
});

const tool = (name, path, description) => ({
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name,
  url: origin + path,
  description,
  applicationCategory: 'LifestyleApplication',
  operatingSystem: 'Any',
  isAccessibleForFree: true,
  author,
});

const pages = [
  {
    path: '/',
    page: 'home',
    title: 'Build Your Own Kebab, Layer by Layer',
    description:
      'Choose the bread, the filling, vegetables and sauces, watch every layer land and see the price change. A demonstration restaurant, nothing is ordered.',
    image: 'home',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: siteName,
        url: `${origin}/`,
        description: 'Demonstration restaurant website with a kebab builder, a menu and a cart.',
        author,
      },
      tool('Kebab builder', '/', 'Puts a kebab together layer by layer with a price from the menu.'),
      questions(homeFaq),
    ],
  },
  {
    path: '/menu/',
    page: 'menu',
    title: 'Kebab Menu with Prices for Every Size',
    description:
      'Three kebabs and three desserts with prices for every size: lamb, chicken and falafel, baklava, rice pudding and date cake. Compare them in one table.',
    image: 'menu',
    jsonLd: [trail(['Menu', '/menu/'])],
  },
  ...menu.map((dish) => ({
    path: `/menu/${dish.slug}/`,
    page: 'dish',
    slug: dish.slug,
    title: dishTexts[dish.slug].title,
    description: dishTexts[dish.slug].description,
    image: dish.slug,
    jsonLd: [trail(['Menu', '/menu/'], [dish.name, `/menu/${dish.slug}/`]), questions(dishTexts[dish.slug].faq)],
  })),
  {
    path: '/party-calculator/',
    page: 'party',
    title: 'How Much Kebab per Person? Party Calculator',
    description:
      'Set the number of guests and what they eat. The calculator splits lamb, chicken and falafel, counts the cost and lists the raw meat for cooking at home.',
    image: 'party-calculator',
    jsonLd: [
      trail(['Party calculator', '/party-calculator/']),
      tool('Kebab party calculator', '/party-calculator/', 'Works out how many kebabs a group needs and what they cost.'),
      questions(partyFaq),
    ],
  },
  {
    path: '/guides/',
    page: 'guides',
    title: 'Kebab Guides: Bread, Sauces, Meat, Leftovers',
    description:
      'Four short guides about kebab: döner, shawarma and gyros compared, sauces and what they suit, pita or wrap, and reheating without soggy bread.',
    image: 'guides',
    jsonLd: [trail(['Guides', '/guides/'])],
  },
  ...guides.map((guide) => ({
    path: `/guides/${guide.slug}/`,
    page: 'guide',
    slug: guide.slug,
    title: guide.title,
    description: guide.description,
    image: guide.slug,
    type: 'article',
    jsonLd: [
      trail(['Guides', '/guides/'], [guide.name, `/guides/${guide.slug}/`]),
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: guide.title,
        description: guide.description,
        image: `${origin}/og/${guide.slug}.jpg`,
        datePublished: updated,
        dateModified: updated,
        author,
        mainEntityOfPage: `${origin}/guides/${guide.slug}/`,
      },
      questions(guide.faq),
    ],
  })),
  {
    path: '/about/',
    page: 'about',
    title: 'About This Demonstration Restaurant',
    description:
      'What on this site is invented and what is real, how the kebab is drawn in code, where your data stays and who made it.',
    image: 'about',
    jsonLd: [trail(['About', '/about/'])],
  },
  {
    path: '/checkout/',
    page: 'checkout',
    title: 'Your Order',
    description: 'Look over the kebabs in your cart. Nothing is sent and nothing is paid.',
    image: 'home',
    noindex: true,
  },
];

export const routes = pages.map((route) => ({ updated, ...route }));

export const notFound = {
  path: '/404.html',
  page: 'missing',
  title: 'Page Not Found',
  description: 'This address does not match any Kebab House page.',
  image: 'home',
  noindex: true,
};

export const fullTitle = (route) => `${route.title} | ${siteName}`;

export function findRoute(pathname) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return routes.find((route) => route.path === path) ?? notFound;
}
