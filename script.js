const projects = [
  {
    title: 'HK Bus Live — Real-Time Bus ETA',
    summary: 'Responsive Hong Kong bus arrival web app focused on fast stop search, live ETA checks, favorites, search history, and a consistent bilingual experience across desktop and mobile.',
    image: 'HKBusLive.png',
    tags: ['Real-Time ETA', 'Hong Kong Transit', 'Bilingual UI', 'Responsive Web'],
    details: [
      'Designed a stop-first workflow that keeps the home screen clean until the user searches for a bus stop',
      'Added favorite-stop shortcuts with edit and removal controls for frequently used stops',
      'Built searchable history management with individual selection, select-all, and clear actions',
      'Created English and Traditional Chinese layouts that preserve consistent component sizing and dynamically adjust long stop names',
      'Refined desktop and mobile layouts with an Apple-inspired visual system and responsive interaction patterns'
    ],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/HKBusLive', icon:'fa-brands fa-github'}, {label:'Live Site', url:'https://hk-bus-live.vercel.app/', icon:'fa-solid fa-arrow-up-right-from-square'}]
  },
  {
    title: 'MarkItDown — Python 3.14 Edition',
    summary: 'Python 3.14-compatible modification of Microsoft MarkItDown with streamlined macOS and Windows installers, updated dependencies, and a globally available CLI.',
    image: 'MarkItDown.svg',
    tags: ['Python', 'Packaging', 'GitHub Actions', 'Docker', 'macOS/Windows'],
    details: ['Added explicit Python 3.14 support across package metadata and the test matrix', 'Updated Magika and YouTube transcript dependencies for Python 3.14 compatibility', 'Built automatic macOS and Windows installers that create managed environments and expose a global markitdown command without manual virtual-environment activation', 'Updated Docker and CI workflows for the patched local package', 'Independent modification of Microsoft MarkItDown with the upstream MIT license and attribution preserved'],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/markitdown-revise', icon:'fa-brands fa-github'}]
  },
  {
    title: 'Java Practice Library',
    summary: 'Searchable Java study website that organizes practice questions, textbook exercises, and matched solutions with filtering, syntax highlighting, dark mode, and PDF export.',
    image: 'Java Practice Library.png',
    fallbackIcon: 'fa-brands fa-java',
    tags: ['Java', 'JavaScript', 'Tailwind CSS', 'Python'],
    details: ['Built searchable chapter and topic browsing for Java questions and exercises', 'Matched textbook exercises to solutions with Python data-import tooling', 'Added syntax highlighting, one-click solution copying, persistent light/dark themes, and print-friendly PDF exports', 'Generated a static Vercel-ready site with Node.js build scripts'],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/Java-Practice-it', icon:'fa-brands fa-github'}, {label:'Live Site', url:'https://java-practice-it.vercel.app', icon:'fa-solid fa-arrow-up-right-from-square'}]
  },
  {
    title: 'CodeLearningLibrary — LeetCode Study Library',
    summary: 'Searchable LeetCode study web app for browsing questions and multi-language solutions in C++, Java, and Python with navigation, dark mode, and PDF export.',
    image: 'CodeLearningLibrary.png',
    fallbackIcon: 'fa-solid fa-code',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    details: ['Browse and search imported LeetCode problems by number or title', 'Switch between C++, Java, and Python solutions with support for multiple solution variants', 'Handles missing or Premium question statements while preserving available solution archives', 'Uses a static JSON import pipeline, Vercel deployment, and in-browser PDF export'],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/CodeLearningLibrary', icon:'fa-brands fa-github'}, {label:'Live Site', url:'https://code-learning-library.vercel.app', icon:'fa-solid fa-arrow-up-right-from-square'}]
  },
  {
    title: 'PixelVault — AI-Powered Media Gallery',
    summary: 'AI-enhanced media management platform with cloud galleries, drag-and-drop album management, photo retouching, and responsive UI design.',
    image: 'pixelvault.png',
    tags: ['React', 'Vite', 'Firebase', 'Cloudinary', 'AI'],
    details: ['AI-powered photo retouching and image transformation', 'Drag-and-drop album rearrangement', 'Firebase Authentication and Firestore integration', 'Cloudinary media storage infrastructure'],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/CMPE280Hackathon', icon:'fa-brands fa-github'}, {label:'Demo', url:'https://www.youtube.com/watch?v=FnxwcjPU384', icon:'fa-solid fa-play'}]
  },
  {
    title: 'Lumina — Distributed Split Inference',
    summary: 'Distributed LLM inference system that splits transformer layers across multiple machines based on available VRAM.',
    image: 'Lumina.png',
    tags: ['Python', 'FastAPI', 'Docker', 'React', 'AWS'],
    details: ['Distributed LLM inference across three machines', 'Dynamic VRAM-based layer splitting', 'Tracker service with heartbeat monitoring and request tracing'],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/CMPE273-Project', icon:'fa-brands fa-github'}, {label:'Demo', url:'https://youtu.be/7Ucet6pAAik', icon:'fa-solid fa-play'}]
  },
{
  title: 'SplitMate',
  summary: 'Modern iOS expense-splitting app built with SwiftUI and SwiftData for tracking shared expenses and simplified settlements.',
  image: 'SplitMate.jpg',
  tags: ['Swift', 'SwiftUI', 'SwiftData'],
  details: [
    'Built with Swift 6, SwiftUI, SwiftData, Xcode 16, and iOS 18+',
    'Created group, member, expense, balance, and settings features',
    'Implemented automatic balance calculation and simplified “Who Owes Whom” settlements'
  ],
  links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/SplitMate', icon:'fa-brands fa-github'}]
},
  
  {
    title: 'Phishing Detection System',
    summary: 'Python GUI application for phishing email analysis using heuristic checks, anomaly detection, and LLM-supported review.',
    image: 'FDS.jpg',
    tags: ['Python', 'LLM', 'Security'],
    details: ['Phishing email analysis with heuristic, anomaly, and LLM workflows', 'Dataset training and evaluation', 'Desktop GUI application'],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/CMPE279Project.git', icon:'fa-brands fa-github'}, {label:'Demo', url:'https://youtu.be/Dff0YanQcLU', icon:'fa-solid fa-play'}]
  },
  {
    title: 'Dollar Store Vulnerability Finder',
    summary: 'LLM-based vulnerability detection and safe-code rewriting workflow focused on privacy-preserving code analysis.',
    image: 'LLM.png',
    tags: ['Python', 'Qt', 'DeepSeek'],
    details: ['Evaluate LLM-based vulnerability detection', 'Privacy-preserving code analysis', 'User-friendly adoption for security review'],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/CMPE209Project/tree/main', icon:'fa-brands fa-github'}, {label:'Demo', url:'https://youtu.be/SrGBVvb-YE8', icon:'fa-solid fa-play'}]
  },
  {
    title: 'Dinner Invitation & RSVP Tracker',
    summary: 'PHP and MySQL application for public dinner invitation submission and guest-level RSVP status management.',
    image: 'inviteTracker.png',
    tags: ['PHP', 'MySQL', 'HTML/CSS'],
    details: ['Public invitation submission without login', 'Guest RSVP status tracking', 'Responsive public management page'],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/DinnerInvitationTracker.git', icon:'fa-brands fa-github'}]
  },
  {
    title: 'Android Voice Assistant',
    summary: 'Senior project optimizing voice navigation commands for Android using Java and efficient command parsing.',
    image: 'SeniorProject.jpg',
    tags: ['Java', 'Android', 'AI'],
    details: ['Implemented voice commands for scroll, swipe, home, and video playback', 'Optimized command parsing with hash maps', 'Coordinated technical delivery and expo presentation'],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/BS-Senior-Project', icon:'fa-brands fa-github'}, {label:'Demo', url:'https://youtube.com/shorts/pTrI8CmQhfU', icon:'fa-solid fa-play'}]
  },
  {
    title: 'StreetEats iOS App',
    summary: 'Mobile app project covering customer and vendor interfaces with biometric authentication features.',
    image: 'StreetEats.jpg',
    tags: ['Flutter', 'iOS', 'Mobile'],
    details: ['Customer and vendor mobile interfaces', 'UI design for both user flows', 'Touch ID and Face ID biometric authentication'],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/CMPE137', icon:'fa-brands fa-github'}, {label:'Demo', url:'https://youtu.be/1_ZM4L6EkdE', icon:'fa-solid fa-play'}]
  },
  {
    title: 'Restaurant Finder',
    summary: 'Booking management system with customer, admin, and restaurant owner workflows.',
    image: 'RestaurantFinder.jpg',
    tags: ['JavaScript', 'Node.js', 'MongoDB'],
    details: ['Login, registration, admin, and customer UI design', 'Restaurant owner page features', 'Booking management workflows'],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/cmpe202project', icon:'fa-brands fa-github'}, {label:'Demo', url:'https://youtu.be/iQRpQ5lE5jo', icon:'fa-solid fa-play'}]
  },
  {
    title: 'MyChinaExperience',
    summary: 'Marketplace project with database-backed login, reviews, product ranking, and browser history features.',
    image: 'MyChina.jpg',
    tags: ['Node.js', 'MySQL', 'JavaScript'],
    details: ['Database and marketplace feature implementation', 'User login and review features', 'Top-five product display and browser history'],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/CMPE272TeamProject', icon:'fa-brands fa-github'}, {label:'Demo', url:'https://youtu.be/K0GdGPxo6rg', icon:'fa-solid fa-play'}]
  },
  {
    title: 'Face Fighter — Interactive Boxing Game',
    summary: 'Responsive React boxing mini-game with custom opponent face uploads, touch-friendly face alignment, animated counter-punches, progressive facial damage effects, and separate classic and timed endurance modes.',
    image: 'FaceFight.png',
    tags: ['React', 'Tailwind CSS', 'Vite', 'Responsive Game UI', 'Touch Gestures'],
    details: [
      'Built a first-person boxing interface with keyboard, mouse, and mobile touch controls across desktop, laptop, tablet, and phone layouts',
      'Created a browser-local opponent photo workflow with draggable face alignment, sliders, and two-finger pinch-to-zoom on mobile',
      'Implemented progressive randomized bruise placement, eye swelling, nose bleeding, impact feedback, and animated opponent counter-punches',
      'Added Classic Mode with health and KO rules plus a Time Limit endurance mode with custom round duration and continuous hit tracking',
      'Designed a professional boxing-ring presentation with arena lighting, ropes, corner posts, crowd depth, live-style HUD elements, and light/dark appearance support'
    ],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/FaceFighter', icon:'fa-brands fa-github'}, {label:'Live Site', url:'https://face-fighter.vercel.app/', icon:'fa-solid fa-arrow-up-right-from-square'}]
  },
  {
    title: 'Car Rental System',
    summary: 'PHP and MySQL web system for rental workflows, built with XAMPP and team-based delivery.',
    image: '',
    fallbackIcon: 'fa-solid fa-car',
    tags: ['PHP', 'MySQL', 'HTML'],
    details: ['Built using HTML, PHP, MySQL, and XAMPP', 'Managed issues through consistent team communication'],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/cmpe138car-rental', icon:'fa-brands fa-github'}]
  },
  {
    title: 'MasterHeiAI — Personal AI Assistant',
    summary: 'A privacy-focused personal AI workspace with local model inference, conversational tools, and organized chat history and projects.',
    image: 'MasterHeiAI.webp',
    tags: ['AI', 'LLMs', 'LM Studio', 'Local Inference'],
    details: [
      'Conversational interface powered by locally hosted AI models through LM Studio',
      'Model selection, conversation search, folders, and project organization',
      'Cantonese interface with file and image attachment controls and light/dark appearance support'
    ],
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/MasterHeiAI', icon:'fa-brands fa-github'}]
  },
  {
    title: 'AeroStay — Vacation Rental Platform',
    summary: 'End-to-end vacation rental booking and management platform with customer, host, and administrator workflows, REST APIs, and AWS deployment.',
    image: 'AeroStay.webp',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS'],
    details: [
      'Vacation rental discovery, availability search, and booking workflows for customers',
      'Property listing and reservation management for hosts, with administrative oversight',
      'React frontend, Python/FastAPI JSON APIs, PostgreSQL database, and AWS cloud deployment'
    ],
    showAllLinks: true,
    links: [{label:'Code', url:'https://github.com/JarvisLam-LemonCEO/AeroStay', icon:'fa-brands fa-github'}, {label:'Demo', url:'https://youtu.be/GTxbyn1LOCo', icon:'fa-solid fa-play'}]
  }
];
const featuredConfig=[{index:14,theme:'dark',label:'Interactive game · React'},{index:0,theme:'cool',label:'Real-time transit · Hong Kong'},{index:1,theme:'dark',label:'Developer tooling · Python 3.14'},{index:4,theme:'cool',label:'AI media platform'},{index:5,theme:'dark',label:'Distributed AI infrastructure'},{index:6,theme:'warm',label:'Native iOS app'}];
const featuredIndexes=new Set(featuredConfig.map(x=>x.index));
const featuredContainer=document.getElementById('featuredProjects'),projectGrid=document.getElementById('projectGrid'),modal=document.getElementById('projectModal'),modalClose=document.getElementById('modalClose'),modalMedia=document.getElementById('modalMedia');
function renderFeatured(){featuredConfig.forEach(({index,theme,label})=>{const p=projects[index],primary=p.links[p.links.length-1]||p.links[0],el=document.createElement('article');el.className=`feature-project ${theme}`;el.innerHTML=`<div class="feature-copy reveal"><p class="kicker">${label}</p><h3>${p.title}</h3><p class="summary">${p.summary}</p><p class="feature-tags">${p.tags.join(' · ')}</p><div class="feature-actions"><button class="text-link" type="button" data-project="${index}">Learn more ›</button>${primary?`<a class="text-link" href="${primary.url}" target="_blank" rel="noopener">${primary.label} ↗</a>`:''}</div></div><div class="feature-media reveal">${p.image?`<img src="${p.image}" alt="${p.title} project interface" loading="lazy">`:`<div class="project-fallback">${p.title[0]}</div>`}</div>`;featuredContainer.appendChild(el)})}
// Keep the featured order unchanged and show the newest projects first in the grid.
const initialProjectCount = 4;
const projectGridToggle = document.getElementById('projectGridToggle');
let projectsExpanded = false;

function renderGrid() {
  const priority = ['MasterHeiAI — Personal AI Assistant', 'AeroStay — Vacation Rental Platform'];
  const gridProjects = projects.map((p, index) => ({p, index}))
    .filter(({index}) => !featuredIndexes.has(index));
  const rank = p => {
    const position = priority.indexOf(p.title);
    return position === -1 ? priority.length : position;
  };
  gridProjects.sort((a, b) => rank(a.p) - rank(b.p) || a.index - b.index);
  gridProjects.forEach(({p, index}) => {
    const links = p.showAllLinks ? p.links : p.links.slice(0, 1);
    const el = document.createElement('article');
    el.className = 'project-card reveal';
    el.innerHTML = `<div class="project-card-copy"><p class="kicker">${p.tags[0] || 'Project'}</p><h3>${p.title}</h3><p>${p.summary}</p><div class="mini-tags">${p.tags.join(' · ')}</div><div class="card-actions"><button type="button" data-project="${index}">Details ›</button>${links.map(link => `<a href="${link.url}" target="_blank" rel="noopener">${link.label} ↗</a>`).join('')}</div></div><div class="project-card-media">${p.image ? `<img src="${p.image}" alt="${p.title} project preview" loading="lazy">` : `<div class="project-fallback">${p.title[0]}</div>`}</div>`;
    projectGrid.appendChild(el);
  });
  updateProjectGrid();
}

function updateProjectGrid() {
  const cards = Array.from(projectGrid.children);
  cards.forEach((card, index) => {
    card.hidden = !projectsExpanded && index >= initialProjectCount;
  });
  const remaining = Math.max(0, cards.length - initialProjectCount);
  projectGridToggle.hidden = remaining === 0;
  projectGridToggle.setAttribute('aria-expanded', String(projectsExpanded));
  projectGridToggle.textContent = projectsExpanded ? 'Show less projects ↑' : `Show more projects (${remaining}) ↓`;
}

projectGridToggle.addEventListener('click', () => {
  projectsExpanded = !projectsExpanded;
  updateProjectGrid();
  if (!projectsExpanded) projectGridToggle.scrollIntoView({block: 'nearest', behavior: 'instant'});
});

function openProject(index){const p=projects[index];document.getElementById('modalTitle').textContent=p.title;document.getElementById('modalSummary').textContent=p.summary;document.getElementById('modalTags').textContent=p.tags.join(' · ');document.getElementById('modalDetails').innerHTML=p.details.map(x=>`<li>${x}</li>`).join('');document.getElementById('modalLinks').innerHTML=p.links.map(x=>`<a href="${x.url}" target="_blank" rel="noopener">${x.label} ↗</a>`).join('');modalMedia.innerHTML=p.image?`<img src="${p.image}" alt="${p.title} project preview">`:'';modal.showModal();document.body.classList.add('modal-open')}
renderFeatured();renderGrid();document.addEventListener('click',e=>{const t=e.target.closest('[data-project]');if(t)openProject(Number(t.dataset.project))});modalClose.addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});modal.addEventListener('close',()=>document.body.classList.remove('modal-open'));document.getElementById('year').textContent=new Date().getFullYear();
const navToggle=document.getElementById('navToggle'),navLinks=document.getElementById('navLinks');function closeNav(){navLinks.classList.remove('open');navToggle.classList.remove('active');navToggle.setAttribute('aria-expanded','false');navToggle.setAttribute('aria-label','Open navigation')}navToggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');navToggle.classList.toggle('active',open);navToggle.setAttribute('aria-expanded',String(open));navToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});window.addEventListener('resize',()=>{if(window.innerWidth>720)closeNav()});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.11,rootMargin:'0px 0px -35px 0px'});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));


// Appearance mode: use a saved choice when available, otherwise follow the device preference.
const themeToggle = document.getElementById('themeToggle');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

function applyTheme(theme, persist = false) {
  const nextTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = nextTheme;
  if (themeColorMeta) themeColorMeta.setAttribute('content', nextTheme === 'dark' ? '#161617' : '#f5f5f7');
  if (themeToggle) {
    const dark = nextTheme === 'dark';
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.setAttribute('aria-pressed', String(dark));
  }
  if (persist) localStorage.setItem('portfolio-theme', nextTheme);
}

applyTheme(document.documentElement.dataset.theme || (systemTheme.matches ? 'dark' : 'light'));

themeToggle?.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme, true);
});

systemTheme.addEventListener?.('change', event => {
  if (!localStorage.getItem('portfolio-theme')) applyTheme(event.matches ? 'dark' : 'light');
});
