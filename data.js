/*
  Your portfolio content. Edit this file, then publish.
  Leave apps empty to show the "coming soon" page.

  App fields:
    name, tagline, desc        text
    platforms                  e.g. ['iOS', 'Android', 'Web']
    status                     'live' | 'beta' | 'dev'
    year                       e.g. 2026
    color                      hex, e.g. '#0f7b8a'
    glyph                      wave, coins, leaf, note, sun, peak, term, mic, chat, game, heart, bolt, glasses, fish
    features                   list of highlights
    stack                      list of technologies
    link                       https:// address
    featured                   true for the one app shown at the top
    screens                    optional: names of the app's main views
    photos                     optional: product photos or screenshots, e.g.
                                 [{ src: 'images/adam-1.jpg', caption: 'Markets view on the glasses' }]
                               Put the image files in an images/ folder next to this file.
    diagram                    optional: a technical diagram of how the app works.
                                 columns: [{ title, nodes: [{ id, label, note, key }] }]
                                 links:   [[fromId, toId], [fromId, toId, 'both']]
*/
window.SITE = {
  profile: {
    name: 'DogFoofa',
    headline: 'DogFoofa',
    intro: 'I am a developer based in North Dakota, I focus on a broad range of apps that cater to my needs, and release them to the public for people who need similar apps.',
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
      photos: [],
      diagram: {
        title: 'How A.D.A.M. works',
        caption: 'Data flow from public sources to the glasses',
        columns: [
          { title: 'Sources', nodes: [
            { id: 'yahoo', label: 'Yahoo Finance', note: 'NYSE and NASDAQ quotes' },
            { id: 'coingecko', label: 'CoinGecko', note: 'Bitcoin and Solana prices' },
            { id: 'bbc', label: 'BBC World News', note: 'RSS headlines' },
            { id: 'usgs', label: 'USGS', note: 'Earthquakes M4.5+, last 24 hours' }
          ] },
          { title: 'Fetch', nodes: [
            { id: 'proxy', label: 'CORS proxy', note: 'Direct, allorigins or corsproxy.io' },
            { id: 'rss', label: 'rss2json', note: 'Converts RSS to JSON' }
          ] },
          { title: 'Processing', nodes: [
            { id: 'adam', label: 'A.D.A.M.', note: 'HTML and JavaScript app', key: true },
            { id: 'claude', label: 'Claude API', note: 'Summaries, conflict tracking, disaster fallback' }
          ] },
          { title: 'Output', nodes: [
            { id: 'decks', label: '5 decks', note: 'Status, Markets, Wire, Conflict, Disasters' },
            { id: 'glasses', label: 'Meta Ray-Ban Display', note: 'Swipe and tap to move between decks' }
          ] }
        ],
        links: [
          ['yahoo', 'proxy'], ['coingecko', 'proxy'], ['usgs', 'proxy'], ['bbc', 'rss'],
          ['proxy', 'adam'], ['rss', 'adam'], ['adam', 'claude', 'both'],
          ['adam', 'decks'], ['decks', 'glasses']
        ]
      },
      featured: false
    },
    {
      id: 'fishpaper',
      featured: true,
      name: 'Fishpaper',
      tagline: 'Video and GIF wallpapers',
      desc: 'Plays a video or GIF as your desktop wallpaper, behind your icons. Fishpaper is native and small, runs from the menu bar or system tray, and pauses itself when you can\'t see the desktop. The Windows version is experimental.',
      platforms: ['macOS', 'Windows'],
      status: 'live',
      year: 2026,
      color: '#0d8fa0',
      glyph: 'fish',
      features: [
        'Video and GIF wallpapers behind your desktop icons',
        'Plays on every display',
        'Pauses when the desktop is covered, the screen is locked or the display is off',
        'Fill the screen or fit the whole video',
        'Opens at login and lives in the menu bar or system tray',
        'Keeps its own copy of each file, so you can move or delete the original'
      ],
      stack: ['Swift', 'AppKit', 'AVFoundation', 'C++', 'Win32', 'Media Foundation'],
      link: 'https://github.com/DOGFOOFA/fishpaper/releases/latest',
      photos: [],
      diagram: {
        title: 'How Fishpaper works',
        caption: 'From your file to the desktop',
        columns: [
          { title: 'Input', nodes: [
            { id: 'file', label: 'Your video or GIF', note: 'MP4, MOV, M4V, GIF (and WMV on Windows)' }
          ] },
          { title: 'Library', nodes: [
            { id: 'lib', label: 'Fishpaper library', note: 'Its own copy of each file', key: true }
          ] },
          { title: 'Playback', nodes: [
            { id: 'mac', label: 'macOS player', note: 'AVFoundation, looping' },
            { id: 'win', label: 'Windows player', note: 'Media Foundation, muted' }
          ] },
          { title: 'Desktop', nodes: [
            { id: 'desk', label: 'Behind your icons', note: 'One layer per display' },
            { id: 'pause', label: 'Auto pause', note: 'Covered, locked or display off' }
          ] }
        ],
        links: [['file', 'lib'], ['lib', 'mac'], ['lib', 'win'], ['mac', 'desk'], ['win', 'desk'], ['desk', 'pause']]
      }
    }
  ]
};
