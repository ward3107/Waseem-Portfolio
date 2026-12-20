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
    <div class="haifa-brand-panel">
      <img src="/brand/vasia-logo-light.svg" alt="Vasia.dev" width="1400" height="400">
    </div>`;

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

export const regionalPortfolioAr = `
    <section class="wrap haifa-work" id="featured-work" aria-labelledby="featured-title">
      <div class="haifa-work-heading">
        <p class="haifa-kicker">من أعمالنا</p>
        <h2 id="featured-title">ثلاثة مواقع بتصاميم مختلفة</h2>
        <p>تصميم تفاعلي، متجر إلكتروني وموقع تعريفي. افتحوا أي مشروع لتشوفوا كيف يشتغل.</p>
      </div>
      <div class="haifa-work-grid">
        ${projects.map((p, i) => `
          <article class="haifa-project">
            <img src="${media}/${p.slug}-card.webp" width="720" height="450" loading="lazy" decoding="async" alt="">
            <div class="haifa-project-copy">
              <div class="haifa-project-meta"><span>${['نموذج تصميم تفاعلي','متجر إلكتروني','موقع تعريفي'][i]}</span><span aria-hidden="true">0${i + 1}</span></div>
              <h3><bdi>${p.name}</bdi></h3>
              <p>${['تصميم مستوحى من المحيط، بحركة تفاعلية وتأثير ثلاثي الأبعاد.','متجر مبني على WooCommerce بكتالوج واضح وتصميم متحرّك.','موقع متعدد اللغات لروضة أطفال، بتصميم دافئ ومعلومات واضحة للأهالي.'][i]}</p>
              <a href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="شاهدوا الموقع ${p.name}">شاهدوا الموقع <span aria-hidden="true">↗</span></a>
            </div>
          </article>`).join('')}
      </div>
    </section>`;

export const haifaCss = `
    .haifa-hero { display: grid; grid-template-columns: minmax(0, .83fr) minmax(0, 1.17fr); gap: clamp(24px, 4vw, 52px); align-items: center; text-align: start; padding: 40px 20px 30px; }
    .haifa-hero .lead { margin-inline: 0; margin-bottom: 24px; }
    .haifa-hero .cta-row { justify-content: start; }
    .haifa-hero .btn { border-radius: 10px; }
    .haifa-brand-panel {
      min-width: 0; display: grid; place-items: center; min-height: clamp(156px, 22vw, 290px);
      padding: clamp(24px, 5vw, 64px); border: 1px solid #36305d; border-radius: 20px;
      background: radial-gradient(ellipse at 14% 12%, #372561 0%, transparent 60%),
                  radial-gradient(ellipse at 92% 88%, #123a50 0%, transparent 60%), #101326;
      box-shadow: 0 18px 44px rgba(18, 16, 42, .22);
    }
    .haifa-brand-panel img { display: block; width: 100%; max-width: 460px; height: auto; }
    .haifa-project-copy a { font-weight:800; color:var(--text); text-decoration:underline; text-underline-offset:4px; }
    .haifa-hero a:focus-visible, .haifa-work a:focus-visible { outline:3px solid var(--purple-2); outline-offset:4px; }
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
