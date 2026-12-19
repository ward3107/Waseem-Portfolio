// Haifa landing page only. URLs match the live portfolio project entries.
const projects = [
  { name: 'NACRE — Ocean Atelier', slug: 'nacre', tag: 'דמו עיצוב אינטראקטיבי',
    description: 'קונספט בהשראת האוקיינוס, עם עומק תלת־ממדי ותנועה שמגיבה לגולש.',
    url: 'https://nacre-ocean-atelier.netlify.app/' },
  { name: 'MOVA — Motion Store', slug: 'mova', tag: 'חנות אונליין',
    description: 'חנות WooCommerce שמשלבת תנועה בעיצוב עם קטלוג ברור ונוח לגלילה.',
    url: 'https://wordpress-woocommerce-mova.wasya92.workers.dev/' },
  { name: 'Ragad Kindergarten', slug: 'ragad', tag: 'אתר תדמית',
    description: 'אתר רב־לשוני לגן ילדים, עם עיצוב חם ומידע נגיש להורים.',
    url: 'https://ragadkindergarten.wasya92.workers.dev/' },
];

const media = '/assets/haifa-portfolio';

export const haifaHero = `
    <figure class="haifa-reel">
      <div class="haifa-screen">
        <div class="haifa-screen-top" aria-hidden="true"><i></i><i></i><i></i><span>NACRE / OCEAN ATELIER</span></div>
        <video muted playsinline preload="none" poster="${media}/nacre-poster.webp" width="960" height="582" aria-label="סרטון ללא קול: הצצה לפתיחה של NACRE">
          <source src="${media}/nacre-opening.mp4" type="video/mp4">
          <a href="${media}/nacre-opening.mp4">לצפייה בסרטון</a>
        </video>
        <button class="haifa-play" type="button" aria-label="נגן את סרטון הפתיחה של NACRE" hidden><span aria-hidden="true">▶</span> לצפייה</button>
        <noscript><a class="haifa-direct-media" href="${media}/nacre-opening.mp4">לצפייה בסרטון</a></noscript>
      </div>
      <figcaption><span><bdi>NACRE — Ocean Atelier</bdi> · דמו עיצוב אינטראקטיבי</span><a href="${projects[0].url}" target="_blank" rel="noopener noreferrer">לדמו המלא <span aria-hidden="true">↗</span></a></figcaption>
    </figure>`;

export const haifaScript = `<script src="${media}/play-reel.js" defer></script>`;

export const haifaProjects = `
    <section class="wrap haifa-work" id="featured-work" aria-labelledby="featured-title">
      <div class="haifa-work-heading">
        <p class="haifa-kicker">מתיק העבודות</p>
        <h2 id="featured-title">שלושה אתרים, שלושה סגנונות</h2>
        <p>מדמו אינטראקטיבי ועד חנות ואתר תדמית. אפשר לפתוח כל פרויקט ולראות איך הוא עובד.</p>
      </div>
      <div class="haifa-work-grid">
        ${projects.map((p, i) => `
          <article class="haifa-project">
            <img src="${media}/${p.slug}-card.webp" width="720" height="450" loading="lazy" decoding="async" alt="">
            <div class="haifa-project-copy">
              <div class="haifa-project-meta"><span>${p.tag}</span><span aria-hidden="true">0${i + 1}</span></div>
              <h3><bdi>${p.name}</bdi></h3>
              <p>${p.description}</p>
              <a href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="לצפייה באתר ${p.name}">לצפייה באתר <span aria-hidden="true">↗</span></a>
            </div>
          </article>`).join('')}
      </div>
    </section>`;

export const haifaCss = `
    .haifa-hero { display: grid; grid-template-columns: minmax(0, .83fr) minmax(0, 1.17fr); gap: clamp(24px, 4vw, 52px); align-items: center; text-align: start; padding: 40px 20px 30px; }
    .haifa-hero .lead { margin-inline: 0; margin-bottom: 24px; }
    .haifa-hero .cta-row { justify-content: start; }
    .haifa-hero .btn { border-radius: 10px; }
    .haifa-reel { min-width: 0; }
    .haifa-screen { position:relative; direction: ltr; border: 1px solid #365665; border-radius: 20px; overflow: hidden; background: #09151b; box-shadow: 0 22px 56px rgba(8, 32, 54, .24); }
    .haifa-screen-top { display:flex; align-items:center; gap:5px; padding:10px 12px; color:#cde9ef; background:#0d2832; font:700 10px/1.2 system-ui; letter-spacing:.1em; }
    .haifa-screen-top i { width:6px; height:6px; border-radius:50%; background:#639ba9; }
    .haifa-screen-top span { margin-inline-start:7px; }
    .haifa-screen video { display:block; width:100%; height:auto; aspect-ratio:960/582; background:#06121a; }
    .haifa-play { position:absolute; inset:auto auto 0 0; margin:12px; border:1px solid #b5dce6; border-radius:999px; color:white; background:#102e3a; box-shadow:0 4px 20px #061419A0; font:700 14px/1 system-ui; cursor:pointer; display:inline-flex; gap:8px; align-items:center; padding:12px 15px; }
    .haifa-play[hidden] { display:none; }
    .haifa-play:focus-visible, .haifa-direct-media:focus-visible { outline:3px solid white; outline-offset:3px; }
    .haifa-direct-media { display:block; padding:10px; color:white; text-align:center; text-decoration:underline; }
    .haifa-reel figcaption { display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:5px 12px; margin-top:12px; color:var(--muted); font-size:13px; }
    .haifa-reel figcaption a, .haifa-project-copy a { font-weight:800; color:var(--text); text-decoration:underline; text-underline-offset:4px; }
    .haifa-hero a:focus-visible, .haifa-reel video:focus-visible, .haifa-work a:focus-visible { outline:3px solid var(--purple-2); outline-offset:4px; }
    .haifa-work { padding: 36px 20px 48px; }
    .haifa-work-heading { margin-bottom:22px; }
    .haifa-work-heading h2 { margin-bottom:4px; }
    .haifa-work-heading p:last-child, .haifa-project-copy p { color:var(--muted); }
    .haifa-kicker { font-size:13px; font-weight:800; color:var(--text); }
    .haifa-work-grid { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:16px; }
    .haifa-project { display:flex; flex-direction:column; min-width:0; background:var(--card); border:1px solid var(--border); border-radius:16px; overflow:hidden; }
    .haifa-project img { width:100%; height:auto; aspect-ratio:8/5; object-fit:cover; display:block; background:#11252e; }
    .haifa-project-copy { padding:16px; display:flex; flex:1; flex-direction:column; gap:7px; }
    .haifa-project-meta { display:flex; justify-content:space-between; gap:8px; font-size:12px; font-weight:800; color:var(--muted); }
    .haifa-project-copy a { margin-top:auto; align-self:start; padding-block:8px 4px; }
    @media (max-width:760px) {
      .haifa-hero { grid-template-columns:minmax(0,1fr); padding-top:26px; }
      .haifa-work-grid { grid-template-columns: minmax(0, 1fr); }
    }
    @media (prefers-reduced-motion: reduce) { html { scroll-behavior:auto; } .haifa-hero .btn { transition:none; } .haifa-hero .btn:hover { transform:none; } }
`;
