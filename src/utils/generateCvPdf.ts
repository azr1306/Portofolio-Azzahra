import { jsPDF } from 'jspdf';
import { Language } from '../types/portfolio';
import { PERSONAL_INFO, PORTFOLIO_CONTENT } from '../data/portfolioData';

async function loadImageAsDataUrl(src: string): Promise<string | null> {
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Image load failed'));
      img.src = src;
    });

    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    return canvas.toDataURL('image/jpeg', 0.9);
  } catch {
    return null;
  }
}

export async function downloadCvPdf(language: Language): Promise<void> {
  const content = PORTFOLIO_CONTENT[language];
  const cv = content.cvModal;
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  let y = 16;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 16) {
      doc.addPage();
      y = 18;
    }
  };

  // Top Header Accent Bar
  doc.setFillColor(255, 85, 0);
  doc.rect(0, 0, pageWidth, 4, 'F');

  // Optional Photo Top-Right
  const photoDataUrl = await loadImageAsDataUrl(PERSONAL_INFO.portraitImage);
  const photoW = 24;
  const photoH = 31;
  const headerTextWidth = photoDataUrl ? contentWidth - photoW - 6 : contentWidth;

  if (photoDataUrl) {
    doc.setDrawColor(220, 224, 230);
    doc.setLineWidth(0.4);
    doc.addImage(photoDataUrl, 'JPEG', pageWidth - marginX - photoW, y, photoW, photoH);
    doc.rect(pageWidth - marginX - photoW, y, photoW, photoH);
  }

  // Name & Title
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text(PERSONAL_INFO.name, marginX, y + 6);

  doc.setTextColor(234, 88, 12);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text(cv.roleSubtitle, marginX, y + 12.5);

  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  const focusLines = doc.splitTextToSize(cv.focusLine, headerTextWidth);
  doc.text(focusLines, marginX, y + 17.5);

  const contactLine = `Email: ${PERSONAL_INFO.email}  |  GitHub: github.com/${PERSONAL_INFO.githubUsername}  |  ${PERSONAL_INFO.location}`;
  const contactLines = doc.splitTextToSize(contactLine, headerTextWidth);
  doc.setTextColor(51, 65, 85);
  doc.setFontSize(8.5);
  doc.text(contactLines, marginX, y + 23.5);

  y = Math.max(y + 34, y + photoH + 3);

  // Header divider line
  doc.setDrawColor(30, 41, 59);
  doc.setLineWidth(0.6);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 7;

  const drawSectionHeader = (title: string) => {
    ensureSpace(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(234, 88, 12);
    doc.text(title.toUpperCase(), marginX, y);
    y += 1.8;
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5;
  };

  // 1. Summary
  drawSectionHeader(cv.summaryTitle);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(51, 65, 85);
  const bioLines = doc.splitTextToSize(cv.bioLong, contentWidth);
  doc.text(bioLines, marginX, y);
  y += bioLines.length * 4.4 + 4;

  // 2. Education
  drawSectionHeader(cv.educationTitle);
  for (const edu of content.resume.education) {
    ensureSpace(24);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(edu.institution, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(100, 116, 139);
    doc.text(edu.period, pageWidth - marginX, y, { align: 'right' });
    y += 4.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(234, 88, 12);
    doc.text(`${edu.role} · ${edu.location}`, marginX, y);
    y += 4.8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(71, 85, 105);
    const eduDesc = doc.splitTextToSize(edu.description, contentWidth);
    doc.text(eduDesc, marginX, y);
    y += eduDesc.length * 4.2 + 2;

    for (const h of edu.highlights) {
      ensureSpace(6);
      const hLines = doc.splitTextToSize(`• ${h}`, contentWidth - 3);
      doc.text(hLines, marginX + 2, y);
      y += hLines.length * 4.1;
    }
    y += 3;
  }

  // 3. Field Experience (PKL)
  drawSectionHeader(cv.experienceTitle);
  ensureSpace(22);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(cv.pklSummaryTitle, marginX, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(100, 116, 139);
  doc.text(cv.pklSummaryPeriod, pageWidth - marginX, y, { align: 'right' });
  y += 4.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(234, 88, 12);
  doc.text(cv.pklSummaryPlace, marginX, y);
  y += 4.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(71, 85, 105);
  const pklLines = doc.splitTextToSize(cv.pklSummaryDesc, contentWidth);
  doc.text(pklLines, marginX, y);
  y += pklLines.length * 4.2 + 4;

  // 4. Competitions & Achievements
  drawSectionHeader(cv.competitionsTitle);
  for (const comp of cv.competitions) {
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(comp.title, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(100, 116, 139);
    doc.text(comp.period, pageWidth - marginX, y, { align: 'right' });
    y += 4.2;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(234, 88, 12);
    doc.text(comp.organizer, marginX, y);
    y += 4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    const compDesc = doc.splitTextToSize(comp.desc, contentWidth);
    doc.text(compDesc, marginX, y);
    y += compDesc.length * 4 + 2.5;
  }

  // 5. Projects
  drawSectionHeader(cv.projectsTitle);
  for (const proj of content.portfolio.items.filter(
    (item) => item.categoryKey !== 'pkl' && item.categoryKey !== 'competition'
  )) {
    ensureSpace(18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    const titleLines = doc.splitTextToSize(proj.title, contentWidth);
    doc.text(titleLines, marginX, y);
    y += titleLines.length * 4.2 + 0.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(71, 85, 105);
    const ovLines = doc.splitTextToSize(proj.overview, contentWidth);
    doc.text(ovLines, marginX, y);
    y += ovLines.length * 4 + 1;

    if (proj.externalUrl) {
      doc.setTextColor(37, 99, 235);
      doc.setFontSize(8.2);
      doc.text(`Portfolio Link: ${proj.externalUrl}`, marginX, y);
      y += 4.2;
    }

    doc.setTextColor(100, 116, 139);
    doc.setFontSize(8);
    doc.text(`${content.portfolio.modalToolsTitle}: ${proj.tools.join(', ')}`, marginX, y);
    y += 5;
  }

  // 5. Skills
  drawSectionHeader(cv.skillsTitle);
  const skillSections = [
    { label: content.about.skillGroups.business, items: content.skills.businessSystem },
    { label: content.about.skillGroups.uiUx, items: content.skills.uiUx },
    { label: content.about.skillGroups.tools, items: content.skills.technicalTools },
  ];

  for (const group of skillSections) {
    ensureSpace(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(15, 23, 42);
    doc.text(`${group.label}:`, marginX, y);
    y += 4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    const sLines = doc.splitTextToSize(group.items.join(' · '), contentWidth);
    doc.text(sLines, marginX, y);
    y += sLines.length * 4 + 2.5;
  }

  const filename =
    language === 'id' ? 'CV_Azzahra_Atika_ID.pdf' : 'CV_Azzahra_Atika_EN.pdf';
  doc.save(filename);
}
