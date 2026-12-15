// Everything about you that appears on the site lives here.
export const site = {
  name: 'Yufei Qi',
  tagline: `Master's student
[Russian and Slavic Studies](https://as.nyu.edu/departments/russianslavic.html)
[New York University](https://nyu.edu)`,
  description: 'Personal website of Yufei Qi.',

  // Put your photo in /public (e.g. public/photo.jpg) and set this to '/photo.jpg'.
  // Leave empty to show a placeholder box.
 photo: '/photo.jpg.jpg',

  // The About section: an opening paragraph, your two lines of research, and a closing paragraph.
  // Everything in [brackets] is a placeholder to replace. Links can be written as [text](https://…).
  about: {
    intro: `I’m broadly interested in how machine learning systems represent language and internalize knowledge.
My research approaches this question from two angles.`,
    lines: [
      {
        title: 'Empirical learning dynamics',
        text: `I’m increasingly interested in how large language models internalize knowledge when they improve
themselves, and in how we can probe and control their reasoning. Much of these works is in collaboration with [Chonghe Jiang](https://chonghe-jiang.github.io/)`,
      },
      {
        title: 'History and philosophy of computation and representation',
        text: `I’m also interested in the epistemology and history of machine learning. I’m currently
working on my master’s thesis on the history of language tokenization through its Soviet lineage.`,
      },
    ],
    closing: `I’m currently a master’s student in [Russian and Slavic Studies](https://as.nyu.edu/departments/russianslavic.html) at [NYU](https://nyu.edu). I’m affiliated with the [Digital Theory Lab](https://digitaltheory.org/), led by [Leif Weatherby](https://as.nyu.edu/faculty/leif-allison-reid-weatherby.html). Before coming to New York, I spent four years in Connecticut, where I received my BA in the [College of Letters](https://www.wesleyan.edu/col/) and minored in [Russian, East European, and Eurasian Studies](https://www.wesleyan.edu/russian/) at [Wesleyan University](https://www.wesleyan.edu/).`,
  },

  // Your e-mail address, in two halves. It is shown as plain text, not as a link, in the form
  // "you [at] example [dot] com" — and so never appears whole, here or on the page.
  email: { user: 'yq2179', domain: 'nyu.edu' },

  // Links beside the e-mail address, in this order. With `icon`, the link is shown as that
  // icon (a file in src/icons/, see the README); without, as its label.
  links: [
    { label: 'GitHub', href: 'https://github.com/yufeihq', icon: 'code' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harrison-yufei-qi-797a0820b', icon: 'profile' },
    // Add this back when you're ready:
    // { label: 'Scholar', href: 'https://scholar.google.com/citations?user=YOUR_ID' },
  ] as { label: string; href: string; icon?: string }[],

  // The CV page (/cv/). While `published` is false the page is not built into the public
  // site and is missing from the bar at the top; you can still see it with `npm run dev`.
  // Your real CV goes in src/content/cv.yaml — see the README before publishing.
  cv: {
    published: false,
    searchable: false, // once published: may search engines list the CV page?
  },

  // Crawlers. These are requests that well-behaved bots follow (robots.txt and page tags);
  // they cannot stop a scraper that ignores them.
  crawlers: {
    searchEngines: true, // let Google, Bing etc. list the site, so people can find you by name
    ai: false,           // AI-training and data-harvesting bots: false = ask them to stay out
  },

  // Copying. These discourage a visitor from lifting things by hand; they do nothing against
  // programs, which read the page's code directly.
  protect: {
    images: true, // images cannot be dragged out or saved from the right-click menu
    text: false,  // true = text cannot be selected or copied (also by readers who mean well)
  },

  // How many recent posts to show on the main page.
  recentPosts: 5,

  // Motion. Set any to false to switch it off.
  // All of it is skipped for readers whose device asks for reduced motion.
  effects: {
    background: true,  // faint neural network behind the page; the cursor pushes neurons aside and breaks nearby links
    scramble: true,    // your name "decodes" on the first page of a visit
    fadeIn: true,      // sections fade in softly on load
    themeSwitch: true, // light/dark change spreads out from the toggle
  },
};
