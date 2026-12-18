interface CaseStudy {
  title: string;
  description: string;
  // Link the first occurrence of each phrase in the WordPress copy.
  links: Record<string, string>;
}

export const caseStudies: Record<string, CaseStudy> = {
  "a-new-generation": {
    title: "A New Generation: Custom WordPress Website Redesign",
    description:
      "Kelp mapped every page, designed a custom WordPress theme and managed redirects so A New Generation could launch its new website with zero downtime.",
    links: {
      WordPress: "/platforms/wordpress/",
      "Web Support": "/services/website-support/",
    },
  },
  "artisan-talent": {
    title: "Artisan Talent: WordPress, Angular & HubSpot Development",
    description:
      "Kelp updated Artisan Talent’s Angular job applications, HubSpot landing pages and blog to give candidates a consistent experience across its WordPress site.",
    links: {
      WordPress: "/platforms/wordpress/",
      HubSpot: "/platforms/hubspot/",
      "Web Development": "/services/website-development/",
    },
  },
  "beverlin-hills-quality-goods": {
    title: "Beverlin Hills Quality Goods: Branding & Shopify Development",
    description:
      "Kelp designed a brand identity for Beverlin Hills Quality Goods that carries from apparel and packaging to the company’s Shopify store.",
    links: { Shopify: "/platforms/shopify/", Branding: "/services/branding/" },
  },
  "blue-stone-construction": {
    title: "Blue Stone Construction: Branding & Website Design",
    description:
      "Kelp brought four decades of construction experience online with a new brand, photography and website for Blue Stone Construction.",
    links: {
      Branding: "/services/branding/",
      "Web Development": "/services/website-development/",
    },
  },
  "compliance-signs-safework-insider-blog": {
    title: "Compliance Signs: Blog Migration & Redesign of 500+ Posts",
    description:
      "Kelp migrated 500+ posts from four websites into one redesigned SafeWork Insider blog, making it easier to organize articles and feature products.",
    links: {
      "Website Migration": "/services/website-development/",
      "Digital Design": "/services/digital-design/",
    },
  },
  "croom-brewery": {
    title: "Croom Brewery: Logo & Apparel Design",
    description:
      "Kelp drew on local wildlife and landscapes to design a logo and supporting badges for Croom Brewery’s brand and apparel.",
    links: {
      Branding: "/services/branding/",
      "Apparel Design": "/services/apparel-design/",
    },
  },
  "deals-in-dirt": {
    title: "Deals In Dirt: Brand Identity & Web Design",
    description:
      "Kelp paired a live oak with a map pin to give Deals In Dirt a recognizable visual identity rooted in land ownership and local heritage.",
    links: {
      Branding: "/services/branding/",
      "Web Design": "/services/website-development/",
    },
  },
  "elev8-fun": {
    title: "Elev8 Fun: HubSpot Website Design & Paid Social Campaigns",
    description:
      "Kelp designed a HubSpot website for Elev8 Fun and created paid social campaigns and motion graphics to promote attractions and encourage bookings.",
    links: {
      HubSpot: "/platforms/hubspot/",
      "Paid Social": "/services/social-ppc/",
      "Motion Graphics": "/services/motion-graphics/",
    },
  },
  "good-time": {
    title: "Good Time: WooCommerce Wine Shop for Local Pickup",
    description:
      "Kelp built a WooCommerce wine shop for Good Time in Brooksville, Florida, with local pickup and spreadsheet imports for product photos and stock levels.",
    links: {
      "Mountaineer Coffee": "/work/mountaineer-coffee/",
      WordPress: "/platforms/wordpress/",
    },
  },
  "harts-meat-market": {
    title: "Hart’s Meat Market: Branding & Packaging Design",
    description:
      "Kelp created a logo, packaging badges and icons for Hart’s Meat Market so customers can recognize the Brooksville butcher’s products in print and online.",
    links: { Branding: "/services/branding/", Shopify: "/platforms/shopify/" },
  },
  "herbert-sherbert-deliciousness": {
    title: "Herbert Sherbert: Custom Ecommerce Website Development",
    description:
      "Kelp built a custom WordPress store for Herbert Sherbert to take frozen dessert orders online and simplify ordering and distribution.",
    links: {
      WordPress: "/platforms/wordpress/",
      Ecommerce: "/services/ecommerce/",
    },
  },
  "hilltop-market-eatery": {
    title: "Hilltop Market & Eatery: Logo Design & Brand Guidelines",
    description:
      "Kelp helped Hilltop Market & Eatery define its personality and translate the founders’ vision for a community gathering place into a logo and brand guidelines.",
    links: { Branding: "/services/branding/" },
  },
  "hivis-supply": {
    title: "HiVis Supply: Product Video Production for Safety Apparel",
    description:
      "Kelp filmed and edited product videos with animated feature highlights so HiVis Supply could launch its DOME75 safety apparel line on social media.",
    links: { "Video Production": "/services/video/" },
  },
  hsr: {
    title: "HS&R: HubSpot Website Migration & Redesign",
    description:
      "Kelp reorganized HS&R’s content, wrote new copy and migrated the agency’s website to HubSpot with a new design for its food industry audience.",
    links: {
      HubSpot: "/platforms/hubspot/",
      Copywriting: "/services/copywriting/",
      "Website Migration": "/services/website-development/",
    },
  },
  karv: {
    title: "KARV: Custom WordPress Theme for a Communications Firm",
    description:
      "Kelp turned KARV’s prototype into a custom WordPress theme so its communications team can update adviser profiles, publish news and manage navigation.",
    links: { "custom WordPress theme": "/platforms/wordpress/" },
  },
  "lowman-law-firm": {
    title: "Lowman Law Firm: Website Redesign & Digital Marketing",
    description:
      "Kelp redesigned Lowman Law Firm’s WordPress site and created video, radio and social ads to introduce its personal injury team to local clients.",
    links: {
      WordPress: "/platforms/wordpress/",
      "Digital Marketing": "/services/digital-marketing/",
    },
  },
  "marker-48": {
    title: "Marker 48 Brewing: Craft Beer Packaging & Apparel Design",
    description:
      "Explore five years of Kelp’s design work for Marker 48 Brewing, from craft beer can art and special releases to event promotions and apparel.",
    links: {
      "Apparel design": "/services/apparel-design/",
      Branding: "/services/branding/",
    },
  },
  monin: {
    title: "Monin: Digital Ad Design for Web & Email Marketing",
    description:
      "Kelp designed ads for Monin’s website and email newsletters to give product promotions a consistent look online and in customers’ inboxes.",
    links: { "Digital Design": "/services/digital-design/" },
  },
  "mountaineer-coffee": {
    title: "Mountaineer Coffee: WooCommerce Store & Packaging Design",
    description:
      "Kelp designed retail coffee bags and developed a WooCommerce store for Mountaineer Coffee, bringing the Brooksville roaster’s retro style online.",
    links: {
      WooCommerce: "/services/ecommerce/",
      WordPress: "/platforms/wordpress/",
    },
  },
  "murray-family-foundation": {
    title: "Murray Family Foundation: Nonprofit Website & Donation Portal",
    description:
      "Kelp built a nonprofit website with a donation gateway and filmed the Murray family’s story to help visitors understand and support the foundation’s mission.",
    links: {
      "Website Development": "/services/website-development/",
      "Video Production": "/services/video/",
    },
  },
  "pemberton-ferry": {
    title: "Pemberton Ferry Market: Brand Strategy & Logo Design",
    description:
      "Kelp worked with Pemberton Ferry Market’s founders to define their audience and develop primary and secondary logos for a new local market concept.",
    links: { Branding: "/services/branding/" },
  },
  "pizzarrito-pizza-meets-burrito": {
    title: "Pizzarrito: Restaurant Branding & Ecommerce Concept",
    description:
      "Kelp created a fictional restaurant brand to demonstrate how its website themes could support food ordering, apparel and ecommerce.",
    links: {
      Branding: "/services/branding/",
      "Web Development": "/services/website-development/",
    },
  },
  "spring-water-spirits": {
    title: "Spring Water Spirits: Logo Design & Brand Identity",
    description:
      "Kelp explored classic and modern logo concepts for Spring Water Spirits to create a visual identity for bottles, labels and digital use.",
    links: { Branding: "/services/branding/" },
  },
  "the-blue-screw": {
    title: "The Blue Screw: Ecommerce Website for Utility Tools",
    description:
      "Kelp built an ecommerce site for The Blue Screw where utility crews can watch product videos, compare valve box tools and select a shaft length.",
    links: { "product page": "/services/website-development/" },
  },
  "the-lodge-at-smoky-cove": {
    title: "The Lodge at Smoky Cove: Vacation Rental Branding & Web Design",
    description:
      "Kelp created a cabin-inspired logo, photography and website to help guests discover a new vacation rental in North Carolina’s Great Smoky Mountains.",
    links: {
      Branding: "/services/branding/",
      Photography: "/services/photography/",
      "Web Development": "/services/website-development/",
    },
  },
  unprofitable: {
    title: "Unprofitable: Experimental Branding & Headless Web Design",
    description:
      "Explore how Kelp turned playful business ideas into distinct brand identities and showcased them on a headless website built with Astro.",
    links: {
      Branding: "/services/branding/",
      Headless: "/platforms/headless/",
    },
  },
  "us-labels": {
    title: "US Labels: Custom WooCommerce Printing Integration",
    description:
      "Kelp built a custom Node.js and Express API to connect the US Labels WooCommerce store to its existing Windows printing software.",
    links: { "Web Design": "/services/website-development/" },
  },
  "whitehead-farms": {
    title: "Whitehead Farms: Agritourism Branding & Website Design",
    description:
      "Kelp created a brand, farm photography and a website where visitors can explore Whitehead Farms, find upcoming events and buy tickets.",
    links: {
      Branding: "/services/branding/",
      "Website Development": "/services/website-development/",
      Photography: "/services/photography/",
    },
  },
};

export function workTitle(slug: string, fallback: string) {
  return caseStudies[slug]?.title ?? fallback;
}

export function workCardTitle(slug: string, fallback: string) {
  return caseStudies[slug]?.title.split(": ")[0] ?? fallback;
}

export function workContent(slug: string, html: string) {
  const study = caseStudies[slug];
  if (!study) return html;

  // Only link plain paragraph text. Leave existing links and markup intact.
  const links = new Map(Object.entries(study.links));
  for (const [phrase, href] of links) {
    if (html.includes(href)) links.delete(phrase);
  }
  const linked = html.replace(/<p\b[^>]*>.*?<\/p>/gis, (paragraph) => {
    if (!links.size) return paragraph;
    return paragraph.replace(/<a\b[^>]*>.*?<\/a>|<[^>]+>|[^<]+/gis, (text) => {
      if (text.startsWith("<")) return text;
      for (const [phrase, href] of links) {
        if (!text.includes(phrase)) continue;
        text = text.replace(phrase, `<a href="${href}">${phrase}</a>`);
        links.delete(phrase);
      }
      return text;
    });
  });

  if (slug !== "us-labels" || linked.includes("/services/ecommerce/"))
    return linked;
  return linked.replace(
    /(<h2\b[^>]*>The Results<\/h2>[\s\S]*?<p\b[^>]*>[\s\S]*?<\/p>)/i,
    '$1<p class="wp-block-paragraph">Explore Kelp’s <a href="/services/ecommerce/">ecommerce services</a>.</p>',
  );
}
