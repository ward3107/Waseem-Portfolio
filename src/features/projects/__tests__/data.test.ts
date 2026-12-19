import { describe, expect, it } from 'vitest';
import {
  getLocalizedProjects,
  getRequiredPortfolioProjects,
  mergeRequiredPortfolioProjects,
} from '@/features/projects/data';
import { translations } from '@/translations';
import type { Project } from '@/types';

const t = (key: string) => key;
const curatedIds = [
  'mova-motion-store', 'nacre-ocean-atelier', 'frame-video-learning',
  'luma-video-library', 'mova-storefront-concept', 'flora-botanical-journey',
  'liman-hadha', 'land-of-jesus', 'classflow-studio', 'jalal-opticare',
  'bathline', 'ragad-kindergarten', 'cybersecurity-course', 'careerconnect',
  'habeeb-farah', 'adan-center',
  'softec-vision', 'biznix', 'kiwi',
  'shayish-kfar-yassif', 'ninnyo-flowers', 'vocabagrut',
];
const remoteProject: Project = {
  id: 'remote-project', title: 'Remote project', category: 'Web',
  description: 'Remote', image: '/remote.webp', tech: ['React'],
};

describe('curated portfolio projects', () => {
  it('includes the approved projects while preserving the original portfolio', () => {
    const projects = getRequiredPortfolioProjects(t);
    expect(projects.map((project) => project.id)).toEqual(curatedIds);
    expect(projects[0].link).toBe('https://wordpress-woocommerce-mova.wasya92.workers.dev/');
    expect(projects[0].github).toBe('https://github.com/ward3107/WordPress-WooCommerce-MOVA');
    expect(getLocalizedProjects(t).map((project) => project.id)).toEqual([
      ...curatedIds, 'souvlaki', 'seatai', 'law-office', 'shokha', 'vocaband',
    ]);
    expect(projects.find((project) => project.id === 'biznix')?.github).toBeUndefined();
    expect(projects.find((project) => project.id === 'vocabagrut')?.github).toBeUndefined();
  });

  it('pins approved entries while preserving unrelated CMS projects', () => {
    const required = getRequiredPortfolioProjects(t);
    const merged = mergeRequiredPortfolioProjects([
      { ...required[0], title: 'Stale remote title' }, remoteProject,
    ], required);
    expect(merged.map((project) => project.id)).toEqual([...curatedIds, 'remote-project']);
    expect(merged[0].title).toBe('MOVA — Motion Store');
  });

  it('lists verified public Netlify demos without replacing the separate WordPress project', () => {
    const projects = getRequiredPortfolioProjects(t);
    expect(projects[0].link).toBe('https://wordpress-woocommerce-mova.wasya92.workers.dev/');
    for (const [id, host] of [
      ['nacre-ocean-atelier', 'nacre-ocean-atelier'],
      ['frame-video-learning', 'lucky-licorice-86816e'],
      ['luma-video-library', 'velvety-dango-eacc11'],
      ['mova-storefront-concept', 'mova-motion-store'],
      ['flora-botanical-journey', 'flora-botanical-journey'],
    ]) {
      const project = projects.find((entry) => entry.id === id);
      expect(project?.link).toBe(`https://${host}.netlify.app/`);
      expect(project?.title).toContain('Demo');
    }
    expect(projects.some((project) => project.link?.includes('drwebsit.netlify.app'))).toBe(false);
    expect(projects.some((project) => project.link?.includes('nothing22.netlify.app'))).toBe(false);
    expect(projects.some((project) => project.link?.includes('dancer-motion-preview-waseem.netlify.app'))).toBe(false);
  });

  it('merges existing CMS entries by live URL or repository even if the slug differs', () => {
    const required = getRequiredPortfolioProjects(t);
    const merged = mergeRequiredPortfolioProjects([
      { ...remoteProject, id: 'old-vocabagrut', link: 'https://voca-bagrut.vercel.app/?lang=he' },
      { ...remoteProject, id: 'old-softec', github: 'https://github.com/ward3107/softec-vision.git' },
      { ...remoteProject, id: 'old-kiwi', link: 'https://kidfin-three.vercel.app/' },
      remoteProject,
    ], required);
    expect(merged.map((project) => project.id)).toEqual([...curatedIds, 'remote-project']);
  });

  it('uses verified Cloudflare destinations and filters stale CMS aliases', () => {
    const required = getRequiredPortfolioProjects(t);
    const migrations = [
      ['mova-motion-store', 'wordpress-woocommerce-mova.vercel.app', 'https://wordpress-woocommerce-mova.wasya92.workers.dev/'],
      ['liman-hadha', 'liman-hadha.vercel.app', 'https://liman-hadha.wasya92.workers.dev/'],
      ['jalal-opticare', 'opti-jalal.vercel.app', 'https://optijalal.wasya92.workers.dev/'],
      ['bathline', 'bathline.vercel.app', 'https://bathline.pages.dev/'],
      ['ragad-kindergarten', 'ragadkindergarten.vercel.app', 'https://ragadkindergarten.wasya92.workers.dev/'],
      ['cybersecurity-course', 'sybersecurity-course.vercel.app', 'https://sybersecurity-course.wasya92.workers.dev/'],
      ['habeeb-farah', 'habeebfarah.vercel.app', 'https://habib.wasya92.workers.dev/'],
      ['adan-center', 'adan-eight.vercel.app', 'https://adan.wasya92.workers.dev/'],
      ['classflow-studio', 'classflow-studio.vercel.app', undefined],
    ] as const;
    const oldRows = migrations.map(([id, host]) => ({
      ...remoteProject, id: `old-${id}`, link: `https://${host}/?lang=he`,
    }));
    const merged = mergeRequiredPortfolioProjects([...oldRows, remoteProject], required);
    expect(merged.map((project) => project.id)).toEqual([...curatedIds, 'remote-project']);
    for (const [id, , link] of migrations) {
      expect(merged.find((project) => project.id === id)?.link).toBe(link);
    }
    expect(merged.find((project) => project.id === 'careerconnect')?.link)
      .toBe('https://habeeb1.vercel.app/');
  });

  it('uses the verified live Greek Souvlaki site for an older CMS row', () => {
    const merged = mergeRequiredPortfolioProjects([
      { ...remoteProject, id: 'souvlaki', link: 'https://souvlaki-kfaryasif.vercel.app/' },
    ], getRequiredPortfolioProjects(t));
    expect(merged.find((project) => project.id === 'souvlaki')?.link)
      .toBe('https://www.greeksouflaki.com/');
  });

  it('keeps former Netlify projects visible through verified live demos', () => {
    const fallback = getLocalizedProjects(t);
    expect(fallback.find((project) => project.id === 'law-office')?.link)
      .toBe('https://officelaw.vercel.app/');
    expect(fallback.find((project) => project.id === 'shokha')?.link)
      .toBe('https://barbershop-website-indol.vercel.app/');

    const merged = mergeRequiredPortfolioProjects([
      { ...remoteProject, id: 'law-office', link: 'https://lawofice.netlify.app/' },
      { ...remoteProject, id: 'shokha', link: 'https://shokha1.netlify.app/' },
    ], getRequiredPortfolioProjects(t));
    expect(merged.find((project) => project.id === 'law-office')?.link)
      .toBe('https://officelaw.vercel.app/');
    expect(merged.find((project) => project.id === 'law-office')?.github)
      .toBe('https://github.com/ward3107/officelaw');
    expect(merged.find((project) => project.id === 'shokha')?.link)
      .toBe('https://barbershop-website-indol.vercel.app/');
    expect(merged.find((project) => project.id === 'shokha')?.title).toContain('Demo');

    const currentRows = mergeRequiredPortfolioProjects([
      { ...remoteProject, id: 'law-office', link: 'https://officelaw.vercel.app/' },
      { ...remoteProject, id: 'shokha', link: 'https://barbershop-website-indol.vercel.app/' },
    ], getRequiredPortfolioProjects(t));
    expect(currentRows.find((project) => project.id === 'law-office')?.link)
      .toBe('https://officelaw.vercel.app/');
    expect(currentRows.find((project) => project.id === 'shokha')?.link)
      .toBe('https://barbershop-website-indol.vercel.app/');
  });

  it('keeps retired demos hidden without hiding unrelated WordPress work or drafts', () => {
    const required = getRequiredPortfolioProjects(t);
    const merged = mergeRequiredPortfolioProjects([
      { ...remoteProject, id: 'wordpress-studio-demo' },
      { ...remoteProject, id: 'wordpress-shop-demo' },
      { ...remoteProject, id: 'cms-studio', link: 'https://waseemstudiodemo.wordpress.com/?preview=1' },
      { ...remoteProject, id: 'cms-shop', link: 'https://waseemshopdemo.wordpress.com/store/' },
      { ...remoteProject, id: 'unrelated-wordpress', link: 'https://example.wordpress.com/' },
      { ...remoteProject, id: 'draft' },
    ], required);
    expect(merged.map((project) => project.id)).toEqual([
      ...curatedIds, 'unrelated-wordpress', 'draft',
    ]);
  });

  it.each(Object.entries(translations))('provides project descriptions in %s', (_, copy) => {
    const projects = getRequiredPortfolioProjects((key) => copy[key] ?? key);
    expect(projects.every((project) => project.description && !project.description.startsWith('project_'))).toBe(true);
  });
});
