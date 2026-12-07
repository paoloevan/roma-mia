import type { APIRoute } from 'astro';
import { SITE, COLLECTIONS } from '../config/site';
import itinerariesIt from '../data/itineraries.json';
import itinerariesEn from '../data/itineraries.en.json';

export const GET: APIRoute = () => {
  const lines: string[] = [
    `# ${SITE.name} (IT / EN)`,
    '',
    `> Italian: ${SITE.it.description}`,
    `> English: ${SITE.en.description}`,
    '',
    `Website (IT): ${SITE.url}/`,
    `Website (EN): ${SITE.url}/en/`,
    '',
    '## Guide Utili / Reference Guides',
    `- [Musei sempre gratuiti a Roma, Chiese d'arte e Prime Domeniche](${SITE.url}/guide/musei-gratis/)`,
    `- [Permanently Free Museums in Rome & First Sundays](${SITE.url}/en/guides/free-museums/)`,
    '',
    '---',
    '',
    '# I Quattro Volumi (Italiano)',
    '',
  ];

  for (const col of COLLECTIONS) {
    const items = itinerariesIt.filter((t) => t.collection === col.id);
    lines.push(`## ${col.roman}. ${col.it.name} (${items.length})`);
    for (const t of items) {
      lines.push(
        `- [${t.title}](${SITE.url}/itinerari/${t.slug}/) — Zona: ${t.zone} | Accesso: ${t.budget} | Durata: ${t.duration}.`
      );
    }
    lines.push('');
  }

  lines.push('---', '', '# The Four Volumes (English)', '');

  for (const col of COLLECTIONS) {
    const items = itinerariesEn.filter((t) => t.collection === col.id);
    lines.push(`## ${col.roman}. ${col.en.name} (${items.length})`);
    for (const t of items) {
      lines.push(
        `- [${t.title}](${SITE.url}/en/itineraries/${t.slug}/) — District: ${t.zone} | Admission: ${t.budget} | Duration: ${t.duration}.`
      );
    }
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
