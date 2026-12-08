import {jsPDF} from 'jspdf';
import {CLIENT_SITES, DEV_PROJECTS} from '../data/devPortfolioData';
import {
  CASE_STUDIES,
  EDUCATION_RECORD,
  EXPERIENCE_ENTRIES,
  SITE_INFO,
  SKILL_GROUPS,
  WRITING_SAMPLES,
} from '../data/portfolioData';

export type PdfResumeMode = 'writing' | 'developer';

function ensureSpace(doc: jsPDF, y: number, neededHeight: number): number {
  const pageHeight = doc.internal.pageSize.getHeight();
  if (y + neededHeight > pageHeight - 18) {
    doc.addPage();
    return 20;
  }
  return y;
}

export function downloadResumePdf(mode: PdfResumeMode) {
  const isWriting = mode === 'writing';
  const doc = new jsPDF({unit: 'mm', format: 'a4'});
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const maxWidth = pageWidth - margin * 2;
  let y = 20;

  const headline = isWriting
    ? 'Technical Writer  |  Research Writer  |  Content Writer'
    : 'Junior Full-Stack Developer  |  Python & FastAPI  |  React & TypeScript';

  const summary = isWriting
    ? 'Computer Science graduate and technical writer producing API references, setup guides, Master’s research and proposal documentation, business explainers, and long-form editorial articles.'
    : 'Computer Science graduate (AFIT Kaduna, 2025) building backend services, REST APIs, database-enforced ledgers, and full-stack web applications with Python, FastAPI, PostgreSQL, React, TypeScript, and Node.js.';

  const relevantExperience = EXPERIENCE_ENTRIES.filter((exp) =>
    isWriting
      ? exp.focus === 'both' || exp.focus === 'writing'
      : exp.focus === 'both' || exp.focus === 'developer'
  );

  const relevantSkills = isWriting
    ? SKILL_GROUPS.filter((g) =>
        [
          'tech-docs',
          'academic-research',
          'proposals-business',
          'ux-writing',
          'editorial-copy',
          'editing-qa',
        ].includes(g.id)
      )
    : SKILL_GROUPS.filter((g) =>
        ['software-dev', 'tech-docs', 'research-data', 'it-systems'].includes(g.id)
      );

  const relevantProjects = isWriting
    ? CASE_STUDIES.map((c) => ({title: c.title, role: c.role, oneLiner: c.oneLiner}))
    : [
        ...DEV_PROJECTS.slice(0, 5).map((p) => ({
          title: p.title,
          role: `${p.role}, ${p.metricBadge}`,
          oneLiner: p.oneLiner,
        })),
        ...CLIENT_SITES.map((s) => ({
          title: `${s.name} (${s.hostLabel})`,
          role: s.role,
          oneLiner: s.summary,
        })),
      ];

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  doc.text(SITE_INFO.fullName, margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 118, 110); // Deep Jade Teal
  doc.text(headline, margin, y);
  y += 5.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  const contactHeaderLine = isWriting
    ? `${SITE_INFO.email}  ·  ${SITE_INFO.location}  ·  Substack: substack.com/@abdulrahmansuleiman`
    : `${SITE_INFO.devEmail}  ·  ${SITE_INFO.location}  ·  GitHub: github.com/abduladama001`;
  doc.text(contactHeaderLine, margin, y);
  y += 4;

  doc.setDrawColor(219, 227, 239);
  doc.setLineWidth(0.4);
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;

  // Summary
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  const summaryLines = doc.splitTextToSize(summary, maxWidth);
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 4.8 + 6;

  // Experience
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 118, 110);
  doc.text('EXPERIENCE', margin, y);
  y += 5.5;

  for (const exp of relevantExperience) {
    y = ensureSpace(doc, y, 22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`${exp.role}  ·  ${exp.organisation}`, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(`${exp.period} (${exp.location})`, pageWidth - margin, y, {align: 'right'});
    y += 5;

    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    for (const h of exp.highlights) {
      const wrapped = doc.splitTextToSize(`•  ${h}`, maxWidth - 2);
      y = ensureSpace(doc, y, wrapped.length * 4.5 + 2);
      doc.text(wrapped, margin + 2, y);
      y += wrapped.length * 4.4 + 1.5;
    }
    y += 3;
  }

  // Skills
  y = ensureSpace(doc, y, 24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 118, 110);
  doc.text('CORE SKILLS', margin, y);
  y += 5.5;

  for (const group of relevantSkills) {
    const lineText = `${group.title}: ${group.items.join(', ')}`;
    const wrapped = doc.splitTextToSize(lineText, maxWidth);
    y = ensureSpace(doc, y, wrapped.length * 4.4 + 2);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(15, 23, 42);
    const titlePrefix = `${group.title}: `;
    const titleWidth = doc.getTextWidth(titlePrefix);
    doc.text(titlePrefix, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    if (wrapped.length === 1) {
      doc.text(group.items.join(', '), margin + titleWidth, y);
      y += 5;
    } else {
      y += 4.4;
      const itemsWrapped = doc.splitTextToSize(group.items.join(', '), maxWidth - 2);
      doc.text(itemsWrapped, margin + 2, y);
      y += itemsWrapped.length * 4.3 + 2;
    }
  }
  y += 3;

  // Selected Projects
  y = ensureSpace(doc, y, 24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 118, 110);
  doc.text('SELECTED PROJECTS', margin, y);
  y += 5.5;

  for (const proj of relevantProjects) {
    const line = `${proj.title} (${proj.role}): ${proj.oneLiner}`;
    const wrapped = doc.splitTextToSize(line, maxWidth);
    y = ensureSpace(doc, y, wrapped.length * 4.4 + 2);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.3);
    doc.setTextColor(30, 41, 59);
    doc.text(wrapped, margin, y);
    y += wrapped.length * 4.4 + 2;
  }
  y += 3;

  // Education
  y = ensureSpace(doc, y, 18);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 118, 110);
  doc.text('EDUCATION & LANGUAGES', margin, y);
  y += 5.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(`${EDUCATION_RECORD.degree} (${EDUCATION_RECORD.honours})`, margin, y);
  y += 4.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.3);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `${EDUCATION_RECORD.institution} · ${EDUCATION_RECORD.period}  |  Languages: ${EDUCATION_RECORD.languages.join(', ')}`,
    margin,
    y
  );

  doc.save(
    isWriting
      ? 'Abdulrahman_Adama_Writing_Resume.pdf'
      : 'Abdulrahman_Adama_Developer_Resume.pdf'
  );
}

function splitBoldLeadIn(text: string): {heading?: string; body: string} {
  const match = text.match(/^\*\*([^*]+?)\*\*\s*([\s\S]*)$/);
  if (match) {
    return {
      heading: match[1].replace(/[.:]+$/, '').toUpperCase(),
      body: match[2].replace(/\*\*([^*]+)\*\*/g, '$1').trim(),
    };
  }
  return {body: text.replace(/\*\*([^*]+)\*\*/g, '$1')};
}

export function downloadProposalSamplePdf() {
  const proposal = WRITING_SAMPLES.find((s) => s.id === 'sample-cs-research-proposal');
  const litReview = WRITING_SAMPLES.find((s) => s.id === 'sample-literature-review');
  if (!proposal) return;

  const doc = new jsPDF({unit: 'mm', format: 'a4'});
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const maxWidth = pageWidth - margin * 2;
  let y = 20;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 118, 110);
  doc.text('PORTFOLIO WRITING SAMPLE  ·  MASTER’S RESEARCH & PROPOSAL WRITING', margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(proposal.title, maxWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Prepared by ${SITE_INFO.fullName}  |  ${SITE_INFO.email}`, margin, y);
  y += 5;

  doc.setDrawColor(219, 227, 239);
  doc.line(margin, y, pageWidth - margin, y);
  y += 7;

  const addBlock = (heading: string, body: string) => {
    y = ensureSpace(doc, y, 18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 118, 110);
    doc.text(heading, margin, y);
    y += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);
    const lines = doc.splitTextToSize(body, maxWidth);
    y = ensureSpace(doc, y, lines.length * 5);
    doc.text(lines, margin, y);
    y += lines.length * 4.9 + 5;
  };

  addBlock('AUDIENCE & WRITING OBJECTIVE', `${proposal.intendedAudience}. ${proposal.writingObjective}`);
  proposal.excerpt.forEach((p, idx) => {
    const parsed = splitBoldLeadIn(p);
    addBlock(parsed.heading ?? `SECTION ${idx + 1}`, parsed.body);
  });

  if (proposal.codeBlock) {
    addBlock(proposal.codeBlock.label.toUpperCase(), proposal.codeBlock.code);
  }

  if (proposal.citations?.length) {
    addBlock('KEY REFERENCES', proposal.citations.join('\n'));
  }

  if (litReview) {
    y += 2;
    doc.setDrawColor(219, 227, 239);
    doc.line(margin, y, pageWidth - margin, y);
    y += 8;
    addBlock('COMPANION EXCERPT: LITERATURE SYNTHESIS STRUCTURE', litReview.title);
    litReview.excerpt.forEach((p) => {
      const parsed = splitBoldLeadIn(p);
      if (parsed.heading) {
        addBlock(parsed.heading, parsed.body);
      } else {
        const lines = doc.splitTextToSize(parsed.body, maxWidth);
        y = ensureSpace(doc, y, lines.length * 5);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(30, 41, 59);
        doc.text(lines, margin, y);
        y += lines.length * 4.9 + 4;
      }
    });
    if (litReview.codeBlock) {
      addBlock(litReview.codeBlock.label.toUpperCase(), litReview.codeBlock.code);
    }
    if (litReview.citations?.length) {
      addBlock('SYNTHESIS REFERENCES', litReview.citations.join('\n'));
    }
  }

  doc.save('Abdulrahman_Adama_Masters_Proposal_Sample.pdf');
}
