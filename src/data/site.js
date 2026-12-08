import zeroInImg from '../assets/zero-in.jpg'
import sidelineImg from '../assets/sideline.png'
import livePulseImg from '../assets/livepulse.png'
import easyresImg from '../assets/easyres.jpg'
import platformerImg from '../assets/3dplatformer.png'
import asciiImg from '../assets/ascii-terminal.jpg'
import portraitImg from '../assets/portrait-garden.jpg'
import studioImg from '../assets/aboutme.png'
import webDevCert from '../assets/certs/web-developer-bootcamp.jpg'
import fieldPhoto from '../assets/photos/field.jpg'
import badshahiPhoto from '../assets/photos/badshahi.jpg'
import concertPhoto from '../assets/photos/concert.jpg'
import universePhoto from '../assets/photos/universe.jpg'
import dubaiPhoto from '../assets/photos/dubai.jpg'
import zeroInMark from '../assets/zero-in-mark.png'
import freshLogo from '../assets/fresh-optimizer/logo.svg'
import freshHome from '../assets/fresh-optimizer/home.jpg'
import freshGames from '../assets/fresh-optimizer/games.jpg'
import freshNetwork from '../assets/fresh-optimizer/network.jpg'
import freshPc from '../assets/fresh-optimizer/pc.jpg'
import freshTweaks from '../assets/fresh-optimizer/tweaks.jpg'
import freshThemes from '../assets/fresh-optimizer/themes.jpg'
import valanceLogo from '../assets/valance/logo.svg'
import valanceHero from '../assets/valance/site-hero.jpg'
import valanceDaybook from '../assets/valance/site-daybook.jpg'
import valanceStock from '../assets/valance/site-stock.jpg'
import valanceDark from '../assets/valance/site-dark.jpg'
import valanceDesk from '../assets/valance/desktop-daybook.jpg'
import valanceReports from '../assets/valance/desktop-reports.jpg'
import valanceUrdu from '../assets/valance/desktop-urdu.jpg'
import valanceAndroid from '../assets/valance/android-app.jpg'
import valanceAndroidMore from '../assets/valance/android-more.jpg'
import rbxBkIcon from '../assets/roblox/bk-icon.jpg'
import rbxBkDojo from '../assets/roblox/bk-dojo.jpg'
import rbxBkCombo from '../assets/roblox/bk-combo.jpg'
import rbxBkSelect from '../assets/roblox/bk-select.jpg'
import rbxBkVs from '../assets/roblox/bk-vs.jpg'
import rbxBkSuper from '../assets/roblox/bk-super.jpg'
import rbxBkFinisher from '../assets/roblox/bk-finisher.jpg'
import rbxBkBrainrotality from '../assets/roblox/bk-brainrotality.jpg'
import rbxBkTimestop from '../assets/roblox/bk-timestop.jpg'
import rbxRrObstacles from '../assets/roblox/rr-obstacles.jpg'
import rbxRrRally from '../assets/roblox/rr-rally.jpg'
import rbxBobaGiant from '../assets/roblox/boba-giant.jpg'
import rbxBobaPets from '../assets/roblox/boba-pets.jpg'
import rbxYsStudio from '../assets/roblox/ys-studio.jpg'
import rbxYsHallway from '../assets/roblox/ys-hallway.jpg'
import rbxYsPage from '../assets/roblox/ys-page.jpg'

export { zeroInMark, studioImg }

export const owner = {
  initial: 'M',
  name: 'Mohib Khan',
  role: 'CS Student',
  email: 'mohibk0004@gmail.com',
  calendly: 'https://calendly.com/mohibk0004/30min',
  github: 'https://github.com/mohibk0004-del',
  githubUser: 'mohibk0004-del',
  instagram: 'https://instagram.com/clicksbymohib',
  portrait: portraitImg,
}

export const city = { name: 'Islamabad', timeZone: 'Asia/Karachi', latitude: 33.6844, longitude: 73.0479 }

export const song = {
  title: 'The Adults Are Talking',
  artist: 'The Strokes',
  album: 'The New Abnormal',
  cover: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02e3f1ba3de4659708c25d0f39',
  href: 'https://open.spotify.com/track/5ruzrDWcT0vuJIOMW7gMnW',
}

const askPrompt = encodeURIComponent(
  'Tell me about Mohib Khan, a computer science student who builds web apps, Windows tools and game prototypes. He built Zero-in, an AI study workspace, and shipped Sideline for Amazon\'s Bundesliga league. He also built Ghostranger at an AWS university hackathon. Summarize his work and what makes him stand out: https://github.com/mohibk0004-del',
)
export const askClaude = `https://claude.ai/new?q=${askPrompt}`
export const askChatGPT = `https://chatgpt.com/?q=${askPrompt}`

// The four desktop folders, the stacked folder sections and the project windows all read from here.
export const projects = [
  {
    id: 'zero-in',
    folder: 'Zero-in',
    tab: 'Zero-in',
    title: 'An AI study workspace that turns notes into practice.',
    tagline: 'Notes, PDFs or a topic in. Quizzes and flashcards out.',
    window: 'mohib.wiki',
    summary: 'Drop in your notes, a PDF, or a topic. Zero-in turns it into material you can actually study, from quizzes to flashcards.',
    href: 'https://mohib.wiki',
    cta: 'Open Zero-in',
    images: [{ src: zeroInImg, alt: 'Zero-in study workspace landing page' }],
    stack: ['Next.js', 'TypeScript', 'GSAP', 'PostgreSQL', 'Gemini'],
    notes: [
      { title: 'Notes in, practice out', detail: 'paste notes, upload a PDF, or just name a topic' },
      { title: 'Built on Gemini', detail: 'generation runs through the Gemini API' },
      { title: 'Live at mohib.wiki', detail: 'Next.js and TypeScript, data in PostgreSQL' },
    ],
  },
  {
    id: 'valance',
    folder: 'Valance',
    tab: 'Valance',
    logo: valanceLogo,
    title: 'Shop books for Pakistani shopkeepers, on desktop, Android and the web.',
    tagline: 'Say what happened in Urdu or English. Zora writes it down.',
    window: 'valance-delta.vercel.app',
    summary: 'Valance replaces the paper khata: sales, udhaar, stock, reminders and reports in one app for Windows and Android, with an AI assistant that drafts entries from plain Urdu or English for the owner to approve. It works offline and keeps proper double-entry books underneath. The website tells the story as a scroll film with Zora, the mascot.',
    href: 'https://valance-delta.vercel.app',
    cta: 'Open the website',
    images: [
      { src: valanceHero, alt: 'Valance website hero with Zora sitting on a stack of books' },
      { src: valanceDaybook, alt: 'Valance website scene with the day book on a laptop and phone' },
      { src: valanceStock, alt: 'Valance website stock scene with three phones and clay boxes' },
      { src: valanceDark, alt: 'Valance website offline scene in dark mode, in Urdu' },
      { src: valanceDesk, alt: 'Valance desktop app day book' },
      { src: valanceReports, alt: 'Valance desktop app profit and loss report' },
      { src: valanceUrdu, alt: 'Valance desktop app dashboard in Urdu, right to left' },
      { src: valanceAndroid, alt: 'Valance Android app home, day book and products' },
      { src: valanceAndroidMore, alt: 'Valance Android app customers, assistant and reports' },
    ],
    stack: ['Tauri', 'Rust', 'React', 'TypeScript', 'PostgreSQL', 'Android'],
    notes: [
      { title: 'Desktop, Android and web', detail: 'one Tauri app on Windows and Android, plus a scroll-film website' },
      { title: 'AI drafts, you approve', detail: 'the assistant never writes to the books on its own' },
      { title: 'Urdu and English, offline', detail: 'full right-to-left Urdu, and it syncs when the signal is back' },
    ],
  },
  {
    id: 'roblox',
    folder: 'Roblox games',
    tab: 'Roblox',
    logo: rbxBkIcon,
    title: 'Roblox games, led by Brainrot Kombat, a 2.5D fighter.',
    tagline: '13 Italian Brainrot fighters, combos, supers and a finisher for each.',
    window: 'roblox.com/games/80892926696290',
    summary: 'Brainrot Kombat is a 2.5D fighting game on Roblox: 13 fighters with frame data, combos, supers and a cinematic BRAINROTALITY finisher each, a CPU that has to see your attack before it blocks, ranked and casual matchmaking, parties, a season pass and a fair shop with no gambling. Alongside it: Ragdoll Rush, a game-show ragdoll race on procedurally generated courses; Boba Legends, a boba-shop tycoon with pets; and The Yellow Sign, a co-op horror game in development.',
    href: 'https://www.roblox.com/games/80892926696290/Brainrot-Kombat',
    cta: 'Play Brainrot Kombat',
    images: [
      { src: rbxBkDojo, alt: 'Brainrot Kombat fight in the dojo arena' },
      { src: rbxBkCombo, alt: 'Brainrot Kombat combo on the theatre stage' },
      { src: rbxBkSelect, alt: 'Brainrot Kombat fighter select with a live 3D preview' },
      { src: rbxBkVs, alt: 'Brainrot Kombat versus screen, Tung Tung Tung Sahur against Chimpanzini Bananini' },
      { src: rbxBkSuper, alt: 'Brainrot Kombat super move, Sahur Alarm' },
      { src: rbxBkTimestop, alt: 'Brainrot Kombat super move, Lirili Time Stop' },
      { src: rbxBkFinisher, alt: 'Brainrot Kombat finisher on the theatre stage' },
      { src: rbxBkBrainrotality, alt: 'Brainrot Kombat BRAINROTALITY result screen' },
      { src: rbxRrObstacles, alt: 'Ragdoll Rush key art, ragdolls tumbling through an obstacle course' },
      { src: rbxRrRally, alt: 'Ragdoll Rush key art, the stunt rally round' },
      { src: rbxBobaGiant, alt: 'Boba Legends key art, the giant boba' },
      { src: rbxBobaPets, alt: 'Boba Legends key art, pets that work for you' },
      { src: rbxYsStudio, alt: 'The Yellow Sign, first-person view of the painter’s studio' },
      { src: rbxYsHallway, alt: 'The Yellow Sign, dark hallway lit by a lantern' },
      { src: rbxYsPage, alt: 'The Yellow Sign, reading a torn page in the dark' },
    ],
    stack: ['Luau', 'Roblox Studio', 'Rojo', 'Blender'],
    notes: [
      { title: 'Brainrot Kombat, live', detail: '13 fighters, ranked, parties and a season pass' },
      { title: 'Ragdoll Rush', detail: 'active ragdolls racing courses built fresh every round' },
      { title: 'Two more in the works', detail: 'Boba Legends, a tycoon, and The Yellow Sign, co-op horror' },
    ],
  },
  {
    id: 'sideline',
    folder: 'Sideline',
    tab: 'Sideline',
    title: 'Shipped Sideline for Amazon’s Bundesliga league.',
    tagline: 'A live match companion for Amazon’s Bundesliga league.',
    window: 'github.com/amna0x/sideline',
    summary: 'Sideline and LivePulse are two parts of the same experiment: a match companion with live chat and telemetry while the game is on.',
    href: 'https://github.com/amna0x/sideline',
    cta: 'View source',
    images: [
      { src: sidelineImg, alt: 'Sideline web app interface' },
      { src: livePulseImg, alt: 'LivePulse chat and telemetry interface' },
    ],
    stack: ['React', 'TypeScript', 'WebGL', 'WebSockets', 'GLSL'],
    notes: [
      { title: 'Shipped for the Bundesliga', detail: 'built for Amazon’s Bundesliga league' },
      { title: 'Live chat and predictions', detail: 'fans react to the match as it happens' },
      { title: 'Real-time over WebSockets', detail: 'telemetry rendered with WebGL and GLSL' },
    ],
  },
  {
    id: 'fresh-optimizer',
    folder: 'FreshOptimizer',
    tab: 'FreshOptimizer',
    logo: freshLogo,
    title: 'One-click Windows tuning for lower-lag competitive games.',
    tagline: 'One button for smoother frames and lower ping. Fully undoable.',
    window: 'github.com/mohibk0004-del/fresh-optimizer',
    summary: 'A Windows app that tunes the network card, power plan and Windows for VALORANT, CS2, Apex and Overwatch 2, then goes full power the moment a match starts. Every change is recorded first, and one click puts it all back.',
    href: 'https://github.com/mohibk0004-del/fresh-optimizer',
    cta: 'View source',
    images: [
      { src: freshHome, alt: 'FreshOptimizer home screen with status, connection and quick actions' },
      { src: freshGames, alt: 'FreshOptimizer games page with per-game boost settings' },
      { src: freshNetwork, alt: 'FreshOptimizer network page with live ping graph and DNS switcher' },
      { src: freshPc, alt: 'FreshOptimizer My PC page with hardware and smoothness test' },
      { src: freshTweaks, alt: 'FreshOptimizer tweaks page listing every change Boost makes' },
      { src: freshThemes, alt: 'FreshOptimizer in six colour themes' },
    ],
    stack: ['Tauri', 'Rust', 'React', 'TypeScript', 'Win32 API'],
    notes: [
      { title: '26 tweaks, one Boost button', detail: 'network, Windows, games and power, with a live checklist' },
      { title: 'Match mode, automatic', detail: 'high priority, fastest cores and a 0.5 ms timer while you play' },
      { title: 'One-click undo', detail: 'every change is recorded first and can be put back' },
    ],
  },
  {
    id: 'easyres',
    folder: 'Easyres',
    tab: 'Easyres',
    title: 'Native display controls, in one small Windows app.',
    tagline: 'Resolution and refresh rate, one small window.',
    window: 'github.com/mohibk0004-del/easyres',
    summary: 'A Windows utility that puts resolution, refresh rate and display settings in one place, talking to the Win32 API directly.',
    href: 'https://github.com/mohibk0004-del/easyres/',
    cta: 'View source',
    images: [{ src: easyresImg, alt: 'Easyres desktop utility and its display controls' }],
    stack: ['Python', 'PyQt6', 'ctypes', 'Win32 API'],
    notes: [
      { title: 'One window for every display', detail: 'resolution, refresh rate and custom modes' },
      { title: 'Straight to Win32', detail: 'ctypes calls, no extra drivers' },
      { title: 'Open source', detail: 'Python and PyQt6, on GitHub' },
    ],
  },
  {
    id: 'platformer',
    folder: '3D Platformer',
    tab: 'Games',
    title: 'A platformer built around 3D movement and physics.',
    tagline: 'A Unity platformer built around movement and physics.',
    window: 'github.com/mohibk0004-del/unity-game',
    summary: 'A Unity game where the fun is in the movement: jumps, momentum and physics, with the levels modelled in Blender.',
    href: 'https://github.com/mohibk0004-del/unity-game',
    cta: 'View source',
    images: [{ src: platformerImg, alt: 'Three-dimensional platformer game environment' }],
    stack: ['Unity', 'C#', 'Blender', 'ShaderLab'],
    notes: [
      { title: 'Movement first', detail: 'jumps and momentum tuned before the levels' },
      { title: 'Modelled in Blender', detail: 'environments and props made by hand' },
      { title: 'Custom shaders', detail: 'written in ShaderLab' },
    ],
  },
]

export const achievements = [
  { title: 'Shipped Sideline', detail: 'Built for Amazon’s Bundesliga league', icon: 'amazon', href: 'https://github.com/amna0x/sideline' },
  { title: 'Launched Zero-in', detail: 'AI study workspace, live at mohib.wiki', image: zeroInMark, href: 'https://mohib.wiki' },
]

export const certificates = [
  {
    title: 'The Web Developer Bootcamp 2026',
    issuer: 'Udemy',
    instructor: 'Colt Steele',
    date: 'Oct 2026',
    length: '74 hours',
    image: webDevCert,
    href: 'https://www.udemy.com/certificate/UC-368a2ce5-c1e0-47d9-910e-73233863af5e/',
  },
]

export const otherProjects = [
  { name: 'Ghostranger', detail: 'Our AWS university hackathon project.' },
  { name: 'Ours', detail: 'A productivity app for partners: connect with a code and see each other’s day, from habits to calories.' },
  { name: 'Spotify Album Finder', detail: 'Search any artist and browse their albums through the Spotify API.' },
  { name: 'Terminal portfolio', detail: 'An earlier portfolio, built as an ASCII terminal you type into.', image: asciiImg },
]

export const about = {
  then: 'Learning to code by building whatever I needed next: web pages first, then Windows tools in Python and games in Unity and C#.',
  now: 'Computer science student with an interest in machine learning and AI. Shipping Zero-in and Sideline, and taking photographs in between.',
  future: 'Ship something people open every single day, and finally finish the hamster game.',
}

// From the photography portfolio (clicksbymohib).
export const photographs = [
  { src: badshahiPhoto, caption: 'Badshahi Masjid, Lahore' },
  { src: concertPhoto, caption: 'Hassan Raheem Concert' },
  { src: fieldPhoto, caption: 'Chasing light, daily' },
  { src: universePhoto, caption: 'Alone at the edge of the universe' },
  { src: dubaiPhoto, caption: 'Dubai' },
]
