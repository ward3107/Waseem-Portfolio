import { Project } from '@/types';

// Each project carries an optional `github` (external repo) and `screenshots`
// (extra gallery images — first item is used as the card image when `image`
// is missing). Add per-project screenshots under public/assets/projects/<slug>/.
export const getLocalizedProjects = (
  t: (key: string) => string
): Project[] => [
  ...getRequiredPortfolioProjects(t),
  {
    id: 'souvlaki',
    title: 'Authentic Greek Restaurant',
    category: 'Web',
    description: t('project_1_desc'),
    image: '/assets/souvlaki.webp',
    tech: ['Next.js', 'Tailwind CSS', 'Vercel'],
    link: 'https://www.greeksouflaki.com/',
    github: 'https://github.com/ward3107/Souvlaki',
  },
  {
    id: 'seatai',
    title: 'SeatAi',
    category: 'AI',
    description: t('project_2_desc'),
    image: '/assets/seatai.webp',
    tech: ['React', 'Three.js', 'Stripe'],
    link: 'https://seatai1-web.vercel.app/',
    github: 'https://github.com/ward3107/seatai1',
  },
  {
    id: 'law-office',
    title: 'Cohen & Co. — Law Office Demo',
    category: 'Web',
    description: t('project_3_desc'),
    image: '/assets/law-office.webp',
    tech: ['Next.js', 'Tailwind CSS', 'Firebase'],
    link: 'https://officelaw.vercel.app/',
    github: 'https://github.com/ward3107/officelaw',
  },
  {
    id: 'shokha',
    title: 'Fade & Co. — Barbershop Demo',
    category: 'Web',
    description: t('project_4_desc'),
    image: '/assets/barbershop.webp',
    tech: ['React', 'Vite', 'Supabase'],
    link: 'https://barbershop-website-indol.vercel.app/',
  },
  {
    id: 'vocaband',
    title: 'Vocaband',
    category: 'Web',
    description: t('project_5_desc'),
    image: '/assets/vocaband.webp',
    tech: ['TypeScript', 'React', 'Vite'],
    link: 'https://www.vocaband.com/',
    github: 'https://github.com/ward3107/Vocaband',
  },
];

/**
 * Portfolio entries that must remain visible even when Supabase is configured.
 * Curated projects stay available alongside the editable CMS portfolio.
 */
export const getRequiredPortfolioProjects = (
  t: (key: string) => string
): Project[] => [
  {
    id: 'mova-motion-store',
    title: 'MOVA — Motion Store',
    category: 'WordPress',
    description: t('project_mova_desc'),
    image: '/assets/projects/mova/cover.jpg',
    tech: ['WordPress', 'WooCommerce', 'JavaScript', 'Three.js'],
    link: 'https://wordpress-woocommerce-mova.wasya92.workers.dev/',
    github: 'https://github.com/ward3107/WordPress-WooCommerce-MOVA',
  },
  {
    id: 'nacre-ocean-atelier',
    title: 'NACRE - Ocean Atelier Demo',
    category: 'Web',
    description: t('project_nacre_desc'),
    image: '/assets/projects/nacre/cover.webp',
    screenshots: ['/assets/projects/nacre/cover.webp', '/assets/projects/nacre/product.svg'],
    tech: ['Three.js', 'WebGL', 'JavaScript'],
    link: 'https://nacre-ocean-atelier.netlify.app/',
  },
  {
    id: 'frame-video-learning',
    title: 'FRAME - Video Learning Demo',
    category: 'Web',
    description: t('project_frame_desc'),
    image: '/assets/projects/netlify/frame.webp',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://lucky-licorice-86816e.netlify.app/',
  },
  {
    id: 'luma-video-library',
    title: 'LUMA - Video Library Demo',
    category: 'Web',
    description: t('project_luma_desc'),
    image: '/assets/projects/netlify/luma.webp',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://velvety-dango-eacc11.netlify.app/',
  },
  {
    id: 'mova-storefront-concept',
    title: 'MOVA - Storefront Demo',
    category: 'Web',
    description: t('project_mova_storefront_desc'),
    image: '/assets/projects/netlify/mova.webp',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://mova-motion-store.netlify.app/',
  },
  {
    id: 'flora-botanical-journey',
    title: 'FLŌRA - Botanical Journey Demo',
    category: 'Web',
    description: t('project_flora_desc'),
    image: '/assets/projects/netlify/flora.webp',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://flora-botanical-journey.netlify.app/',
  },
  {
    id: 'liman-hadha',
    title: 'Liman Hadha — Arabic Learning',
    category: 'Web',
    description: t('project_liman_desc'),
    image: '/assets/projects/vercel/liman.webp',
    tech: ['Web', 'Arabic', 'Education'],
    link: 'https://liman-hadha.wasya92.workers.dev/',
  },
  {
    id: 'land-of-jesus',
    title: 'Land of Jesus',
    category: 'Web',
    description: t('project_land_of_jesus_desc'),
    image: '/assets/projects/vercel/land-of-jesus.webp',
    tech: ['Web', 'Multilingual', 'Interactive'],
    link: 'https://land-of-jesus.vercel.app/',
  },
  {
    id: 'classflow-studio',
    title: 'ClassFlow Studio',
    category: 'Web',
    description: t('project_classflow_desc'),
    image: '/assets/projects/vercel/classflow.webp',
    tech: ['Next.js', 'Multilingual', 'Education'],
    // No public link until the Cloudflare deployment renders successfully.
  },
  {
    id: 'jalal-opticare',
    title: 'Jalal OptiCare',
    category: 'Web',
    description: t('project_opti_desc'),
    image: '/assets/projects/vercel/opti-jalal.webp',
    tech: ['Next.js', 'Multilingual', 'Web'],
    link: 'https://optijalal.wasya92.workers.dev/',
  },
  {
    id: 'bathline',
    title: 'BATHLINE',
    category: 'Web',
    description: t('project_bathline_desc'),
    image: '/assets/projects/vercel/bathline.webp',
    tech: ['Web', 'Multilingual', 'Calculator'],
    link: 'https://bathline.pages.dev/',
  },
  {
    id: 'ragad-kindergarten',
    title: 'Ragad Kindergarten',
    category: 'Web',
    description: t('project_ragad_desc'),
    image: '/assets/projects/vercel/ragad.webp',
    tech: ['Web', 'Multilingual'],
    link: 'https://ragadkindergarten.wasya92.workers.dev/',
  },
  {
    id: 'cybersecurity-course',
    title: 'Cybersecurity Course — Work in Progress',
    category: 'Web',
    description: t('project_cyber_course_desc'),
    image: '/assets/projects/vercel/cyber-course.webp',
    tech: ['Web', 'Arabic', 'Education'],
    link: 'https://sybersecurity-course.wasya92.workers.dev/',
  },
  {
    id: 'careerconnect',
    title: 'CareerConnect by Habeeb',
    category: 'Web',
    description: t('project_careerconnect_desc'),
    image: '/assets/projects/vercel/careerconnect.webp',
    tech: ['Next.js', 'Multilingual', 'Education'],
    link: 'https://habeeb1.vercel.app/',
  },
  {
    id: 'habeeb-farah',
    title: 'Habeeb Farah',
    category: 'Web',
    description: t('project_habeeb_farah_desc'),
    image: '/assets/projects/vercel/habeeb-farah.webp',
    tech: ['Next.js', 'Multilingual', 'Web'],
    link: 'https://habib.wasya92.workers.dev/',
  },
  {
    id: 'adan-center',
    title: 'Aden Center',
    category: 'Web',
    description: t('project_adan_desc'),
    image: '/assets/projects/vercel/adan.webp',
    tech: ['Web', 'Multilingual'],
    link: 'https://adan.wasya92.workers.dev/',
  },
  {
    id: 'softec-vision',
    title: 'Softec Vision',
    category: 'Web',
    description: t('project_softec_desc'),
    image: '/assets/projects/softec/cover.png',
    tech: ['Next.js', 'TypeScript', 'Supabase'],
    link: 'https://www.softec.co.il/',
    github: 'https://github.com/ward3107/softec-vision',
  },
  {
    id: 'biznix',
    title: 'BizNix',
    category: 'Web',
    description: t('project_biznix_desc'),
    image: '/assets/projects/biznix/cover.svg',
    tech: ['React', 'TypeScript', 'Supabase'],
    link: 'https://biznix.app/',
  },
  {
    id: 'kiwi',
    title: 'Kiwi — Talking Robot',
    category: 'AI',
    description: t('project_kiwi_desc'),
    image: '/assets/projects/kiwi/cover.svg',
    tech: ['React', 'Three.js', 'OpenAI Realtime'],
    link: 'https://kidfin-three.vercel.app/#demo',
    github: 'https://github.com/ward3107/KIDFIN',
  },
  {
    id: 'shayish-kfar-yassif',
    title: 'Shayish Kfar Yassif',
    category: 'Web',
    description: t('project_shayish_desc'),
    image: '/assets/projects/shayish/cover.jpg',
    tech: ['React', 'TypeScript', 'Three.js'],
    link: 'https://shayish-kfar-yassif.vercel.app/',
    github: 'https://github.com/ward3107/Shayish-Kfar-Yassif',
  },
  {
    id: 'ninnyo-flowers',
    title: 'NINNYO Flowers',
    category: 'Web',
    description: t('project_ninnyo_desc'),
    image: '/assets/projects/ninnyo/cover.jpg',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://ninnyo.vercel.app/',
    github: 'https://github.com/ward3107/NINNYO-FLOWERS',
  },
  {
    id: 'vocabagrut',
    title: 'VocaBagrut',
    category: 'AI',
    description: t('project_vocabagrut_desc'),
    image: '/assets/projects/vocabagrut/cover.svg',
    tech: ['React', 'TypeScript', 'Supabase'],
    link: 'https://voca-bagrut.vercel.app/',
  },
];

// Suppress retired demos even if older CMS rows use a different slug.
const retiredProjectIds = new Set(['wordpress-studio-demo', 'wordpress-shop-demo']);
const retiredProjectHosts = new Set([
  'waseemstudiodemo.wordpress.com',
  'waseemshopdemo.wordpress.com',
]);

function isRetiredProject(project: Project): boolean {
  if (retiredProjectIds.has(project.id)) return true;
  try {
    return retiredProjectHosts.has(new URL(project.link ?? '').hostname);
  } catch {
    return false;
  }
}

// Match older CMS rows even when they use a different slug and a retired host.
const formerPortfolioHosts = new Map([
  ['wordpress-woocommerce-mova.vercel.app', 'mova-motion-store'],
  ['liman-hadha.vercel.app', 'liman-hadha'],
  ['opti-jalal.vercel.app', 'jalal-opticare'],
  ['bathline.vercel.app', 'bathline'],
  ['ragadkindergarten.vercel.app', 'ragad-kindergarten'],
  ['sybersecurity-course.vercel.app', 'cybersecurity-course'],
  ['habeebfarah.vercel.app', 'habeeb-farah'],
  ['adan-eight.vercel.app', 'adan-center'],
  ['classflow-studio.vercel.app', 'classflow-studio'],
]);

function projectIdentityKeys(project: Project): string[] {
  const keys = [`id:${project.id}`];
  for (const href of [project.link, project.github]) {
    if (!href) continue;
    try {
      const url = new URL(href);
      const hostname = url.hostname.toLowerCase().replace(/^www\./, '');
      const formerProjectId = formerPortfolioHosts.get(hostname);
      if (formerProjectId) keys.push(`id:${formerProjectId}`);
      const pathname = url.pathname.replace(/\/$/, '').replace(/\.git$/, '');
      keys.push(`url:${hostname}${pathname}`);
    } catch { /* Missing or invalid URLs must not hide an unrelated draft. */ }
  }
  return keys;
}

export const mergeRequiredPortfolioProjects = (
  remoteProjects: Project[],
  requiredProjects: Project[]
): Project[] => {
  const seen = new Set(requiredProjects.flatMap(projectIdentityKeys));
  return [
    ...requiredProjects,
    ...remoteProjects.map((project) => {
      if (project.id === 'souvlaki') return { ...project, link: 'https://www.greeksouflaki.com/' };
      // Both old Netlify hosts are gone. The already-published CMS uses these
      // verified Vercel demos; keep those links available to every visitor.
      if (project.id === 'law-office' ||
          project.link?.includes('lawofice.netlify.app') ||
          project.link?.includes('officelaw.vercel.app')) {
        return {
          ...project,
          title: 'Cohen & Co. — Law Office Demo',
          link: 'https://officelaw.vercel.app/',
          github: 'https://github.com/ward3107/officelaw',
          tech: ['Next.js', 'Tailwind CSS', 'Firebase'],
        };
      }
      if (project.id === 'shokha' ||
          project.link?.includes('shokha1.netlify.app') ||
          project.link?.includes('barbershop-website-indol.vercel.app')) {
        return {
          ...project,
          title: 'Fade & Co. — Barbershop Demo',
          link: 'https://barbershop-website-indol.vercel.app/',
          tech: ['React', 'Vite', 'Supabase'],
        };
      }
      return project;
    }).filter((project) => {
      const keys = projectIdentityKeys(project);
      if (isRetiredProject(project) || keys.some((key) => seen.has(key))) return false;
      keys.forEach((key) => seen.add(key));
      return true;
    }),
  ];
};
