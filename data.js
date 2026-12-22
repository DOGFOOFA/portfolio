/*
  Your portfolio content. Edit this file, then publish.
  Leave apps empty to show the "coming soon" page.

  App fields:
    name, tagline, desc        text
    platforms                  e.g. ['iOS', 'Android', 'Web']
    status                     'live' | 'beta' | 'dev'
    year                       e.g. 2026
    color                      hex, e.g. '#0f7b8a'
    glyph                      wave, coins, leaf, note, sun, peak, term, mic, chat, game, heart, bolt, glasses
    features                   list of highlights
    stack                      list of technologies
    link                       https:// address
    featured                   true for the one app shown at the top
    screens                    optional: names of the app's main views, cycled on the device in the hero
    device                     optional: 'glasses' or 'phone' (picked from platforms if left out)
*/
window.SITE = {
  profile: {
    name: '',
    headline: '',
    intro: '',
    bio: '',
    links: [
      // { label: 'GitHub', value: 'https://github.com/yourname' },
      // { label: 'Email', value: 'you@yourdomain.com' }
    ]
  },
  apps: [
    {
      id: 'adam',
      name: 'A.D.A.M.',
      tagline: 'Advanced Digital Analytic Manager',
      desc: 'An open-source intelligence dashboard for Meta Ray-Ban Display glasses. A.D.A.M. pulls world news, markets, conflicts and natural disasters into five swipeable decks you can check at a glance.',
      platforms: ['Meta Ray-Ban Display'],
      status: 'live',
      year: 2026,
      color: '#0090c0',
      glyph: 'glasses',
      features: [
        'AI summaries of global events',
        'Stock tracking for NYSE and NASDAQ',
        'Global conflict tracking',
        'Natural disaster tracking',
        'Swipe and tap gesture controls'
      ],
      stack: ['JavaScript', 'HTML', 'Claude API'],
      link: 'https://dogfoofa.github.io',
      screens: ['Status', 'Markets', 'Wire', 'Conflict', 'Disasters'],
      featured: true
    }
  ]
};
