import { person, about, roles, certs, teaching, teachingDates, stack, education, ui, type Lang, type Text } from './cv';

/* Versión en texto plano del CV, generada desde los mismos datos que la página. */
export function cvMarkdown(lang: Lang): string {
  const t = (x: Text) => x[lang];
  const out = [
    `# ${person.first} ${person.last}`,
    `${person.role}, ${t(person.place)}`,
    `${person.email} · ${person.linkedin}`,
    t(about),
    `## ${t(ui.experience)}`,
  ];
  for (const r of roles) {
    out.push(`### ${r.title}, ${r.company}`, `${r.team} · ${t(r.dates)}`);
    for (const it of r.items) {
      out.push(`#### ${t(it.title)}`, `${t(it.figure)} ${t(it.label)}`, it.points.map((p) => `- ${t(p)}`).join('\n'));
      if (it.link) out.push(`[${t(it.link.t)}](${it.link.href})`);
    }
  }
  out.push(`## ${t(ui.certs)}`);
  for (const g of certs) {
    out.push(`### ${t(g.level)}`, g.items.map((c) => {
      const when = c.years ? ` (${c.expired ? `${t(ui.expired)}, ` : ''}${c.years})` : '';
      return `- ${c.url ? `[${c.name}](${c.url})` : c.name}${when}`;
    }).join('\n'));
  }
  out.push(`${t(teaching)} (${t(teachingDates)})`);
  out.push(`## ${t(ui.stack)}`, stack.map((s) => `- ${t(s.name)}: ${s.items.join(', ')}`).join('\n'));
  out.push(`## ${t(ui.education)}`, education.map((e) => `- ${t(e.title)}, ${e.school} (${t(e.dates)})`).join('\n'));
  return out.join('\n\n') + '\n';
}

export const markdownResponse = (lang: Lang) =>
  new Response(cvMarkdown(lang), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
