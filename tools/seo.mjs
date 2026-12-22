import {existsSync, writeFileSync} from 'node:fs';
import copy from './search-copy.mjs';

// Use the public directory that serves the generated HTML, including its trailing slash.
export const siteRoot = 'https://hvacsewa.com/';
const absolute = path => new URL(path, siteRoot).href;
// Keep the existing WordPress page addresses when the static site takes over.
export const directories = {services:'services/',projects:'projects/',about:'about-us/',contact:'contact-us/'};
const canonical = key => absolute(key === 'index' ? '' : directories[key] || key + '.html');
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const pages = {
  index: ['WebPage', 'Home', 'img/hero/hero-1.webp', 'Air conditioning equipment at HVAC Sewa'],
  about: ['AboutPage', 'About Us', 'img/team/service.webp', 'HVAC technician checking an outdoor unit with a pressure gauge'],
  contact: ['ContactPage', 'Contact', 'img/banners/contact.webp', 'Wall-mounted air conditioner in a living room'],
  services: ['CollectionPage', 'Services', 'img/hero/hero-3.webp', 'Technician inspecting a ceiling ventilation duct'],
  projects: ['CollectionPage', 'Projects', 'img/banners/projects.webp', 'HVAC Sewa projects in Nepal']
};
const business = {
  '@type':'HVACBusiness', '@id':absolute('#business'),
  name:'HVAC Sewa', url:siteRoot, logo:absolute('img/logo.png'), image:absolute(pages.index[2]),
  telephone:'+9779851126882', email:'airpatnepal@gmail.com',
  address:{
    '@type':'PostalAddress', streetAddress:'Dasarath Chand Marg, Baluwatar',
    addressLocality:'Kathmandu', addressCountry:'NP'
  },
  areaServed:{'@type':'Country', name:'Nepal'},
  hasMap:'https://maps.app.goo.gl/THq7dXowyW2kVHRLA',
  sameAs:[
    'https://www.facebook.com/profile.php?id=100063484961462',
    'https://www.instagram.com/hvacsewa/'
  ]
};
const provider = {'@id':business['@id']};
const site = {
  '@type':'WebSite', '@id':absolute('#website'), url:siteRoot,
  name:business.name, publisher:provider, inLanguage:'en-NP'
};

function structuredData(key, title, description, image, card) {
  const [section, id] = key.split('/');
  const url = canonical(key);
  const page = {
    '@type': id ? 'WebPage' : pages[section][0], '@id':url+'#webpage',
    url, name:title, description, inLanguage:'en-NP', image,
    isPartOf:{'@id':site['@id']}, publisher:provider
  };
  const graph = [business,site,page];
  if (['index','about','contact'].includes(key)) page.about = provider;
  if (section === 'services' && id) {
    const service = {
      '@type':'Service', '@id':url+'#service', url, name:card.title, description, image, provider,
      areaServed:id === 'emergency' ? {'@type':'City',name:'Kathmandu'} : business.areaServed
    };
    graph.push(service);
    page.mainEntity = {'@id':service['@id']};
  }
  if (key !== 'index') {
    const trail = [['Home', siteRoot],[pages[section][1],canonical(section)]];
    if (card) trail.push([card.title,url]);
    page.breadcrumb = {
      '@type':'BreadcrumbList',
      itemListElement:trail.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))
    };
  }
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c');
}

export function withSeo(html, key, card) {
  if (!copy[key]) throw Error('Add search copy for '+key+' to tools/search-copy.mjs');
  const [heading, description] = copy[key];
  const title = key.startsWith('projects/') || key === 'contact' ? heading : heading + ' | ' + business.name;
  const url = canonical(key);
  const [, , fallback, alt] = pages[key.split('/')[0]];
  const file = card?.image || fallback;
  if (!existsSync(file)) throw Error('Missing share image '+file);
  const image = absolute(file);
  const metadata = [
    '<title>'+escape(title)+'</title>',
    '<meta name="description" content="'+escape(description)+'">',
    '<link rel="canonical" href="'+escape(url)+'">',
    '<meta name="robots" content="max-image-preview:large">',
    ...Object.entries({
      type:'website', site_name:business.name, locale:'en_NP', title, description, url,
      image, 'image:alt':card?.alt || alt
    }).map(([key,value])=>`<meta property="og:${key}" content="${escape(value)}">`),
    '<meta name="twitter:card" content="summary_large_image">',
    '<script type="application/ld+json">'+structuredData(key,title,description,image,card)+'</script>'
  ];
  if (key === 'index') {
    metadata.push(
      '<link rel="preload" as="image" href="img/hero/hero-1-mobile.webp" media="(max-width: 720px)" fetchpriority="high">',
      '<link rel="preload" as="image" href="img/hero/hero-1.webp" media="not all and (max-width: 720px)" fetchpriority="high">'
    );
  }
  const block = /<!-- SEO -->[\s\S]*?<!-- End SEO -->/;
  if (!block.test(html)) throw Error('Missing metadata insertion point for '+key);
  return html.replace(block,()=>['<!-- SEO -->',...metadata,'<!-- End SEO -->'].join('\n'));
}

export function writeSitemap(keys) {
  const entries = keys.map(key=>'  <url><loc>'+escape(canonical(key))+'</loc></url>');
  writeFileSync('sitemap.xml', [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries, '</urlset>', ''
  ].join('\n'));
  writeFileSync('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: '+absolute('sitemap.xml')+'\n');
}
