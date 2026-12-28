import { jsPDF } from 'jspdf';

// Rasterize the in-page SVG crest so it can be embedded in the PDF
function getCrestDataUrl() {
  return new Promise((resolve) => {
    const svg = document.getElementById('schoolCrest');
    if (!svg) return resolve(null);
    try {
      const clone = svg.cloneNode(true);
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      clone.setAttribute('width', '520');
      clone.setAttribute('height', '360');
      const markup = new XMLSerializer().serializeToString(clone);
      const url = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml;charset=utf-8' }));
      const img = new Image();

      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = 520;
          canvas.height = 360;
          canvas.getContext('2d').drawImage(img, 0, 0, 520, 360);
          resolve(canvas.toDataURL('image/png'));
        } catch (err) {
          resolve(null);
        }
        URL.revokeObjectURL(url);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    } catch (err) {
      resolve(null);
    }
  });
}

// Download a designed, single-page Admission Guide PDF
export async function downloadBrochure() {
  try {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const crest = await getCrestDataUrl();

    const C = {
      navy: [15, 41, 74],
      gold: [242, 183, 5],
      horizon: [184, 212, 232],
      horizonSoft: [238, 245, 250],
      goldSoft: [254, 247, 224],
      alabaster: [250, 249, 245],
      slate: [100, 116, 139],
      ink: [30, 41, 59],
      white: [255, 255, 255],
    };
    const W = 210;
    const M = 14;

    const fill = (rgb) => doc.setFillColor(rgb[0], rgb[1], rgb[2]);
    const setText = (rgb) => doc.setTextColor(rgb[0], rgb[1], rgb[2]);
    const font = (family, style, size, rgb) => {
      doc.setFont(family, style);
      doc.setFontSize(size);
      if (rgb) setText(rgb);
    };
    const wrap = (text, width) => doc.splitTextToSize(text, width);
    const sectionTitle = (title, y) => {
      fill(C.gold);
      doc.rect(M, y - 4.4, 1.4, 5.4, 'F');
      font('times', 'bold', 12, C.navy);
      doc.text(title, M + 4, y);
    };

    // Branded header band
    fill(C.navy);
    doc.rect(0, 0, W, 46, 'F');
    fill(C.gold);
    doc.rect(0, 46, W, 1.6, 'F');

    if (crest) {
      doc.addImage(crest, 'PNG', 90, 4.5, 30, 20.8);
    } else {
      font('times', 'bold', 16, C.gold);
      doc.text('TTICA', W / 2, 17, { align: 'center' });
    }
    font('times', 'bold', 15, C.white);
    doc.text('Things To Come', W / 2, 31, { align: 'center' });
    font('helvetica', 'bold', 8.5, C.horizon);
    doc.text('INTERNATIONAL ACADEMY', W / 2, 36.5, { align: 'center' });
    font('times', 'italic', 8.5, C.gold);
    doc.text('Primus inter pares  -  First Among Equals', W / 2, 41.5, { align: 'center' });

    // Guide title
    font('times', 'bold', 17, C.navy);
    doc.text('ADMISSION GUIDE', W / 2, 57, { align: 'center' });
    font('helvetica', 'normal', 9, C.slate);
    doc.text('2026 / 2027 Academic Session   |   Pre-Nursery to Secondary', W / 2, 63.5, { align: 'center' });
    fill(C.gold);
    doc.rect(M, 68, W - 2 * M, 0.6, 'F');

    // Three academic tiers
    sectionTitle('OUR THREE ACADEMIC TIERS', 78);
    const tiers = [
      {
        name: 'Pre-Nursery & Nursery',
        age: 'Ages 1 - 5  |  Creche, Playgroup, N1 & N2',
        body: 'Montessori-inspired early years with Jolly Phonics, creative arts and dedicated minders in a secure play area.',
        bg: C.horizonSoft,
        accent: C.horizon,
      },
      {
        name: 'Primary School',
        age: 'Ages 5 - 11  |  Basic 1 - Basic 6',
        body: 'Strong literacy, mathematics and science foundations with ICT, French, civic duty and entrance exam preparation.',
        bg: C.goldSoft,
        accent: C.gold,
      },
      {
        name: 'Secondary School',
        age: 'Ages 11 - 17  |  JSS 1 - SSS 3',
        body: 'Academic depth for BECE, WAEC, NECO and JAMB, with science, commercial and humanities streams plus leadership mentoring.',
        bg: C.horizonSoft,
        accent: C.navy,
      },
    ];
    tiers.forEach((tier, i) => {
      const x = M + i * 62;
      fill(tier.bg);
      doc.roundedRect(x, 82, 58, 42, 2, 2, 'F');
      fill(tier.accent);
      doc.rect(x, 82, 58, 1.6, 'F');

      font('times', 'bold', 9.5, C.navy);
      doc.text(tier.name, x + 3, 91);
      font('helvetica', 'normal', 6.5, C.slate);
      wrap(tier.age, 52).forEach((line, li) => doc.text(line, x + 3, 96 + li * 3));
      font('helvetica', 'normal', 7, C.ink);
      wrap(tier.body, 52).forEach((line, li) => doc.text(line, x + 3, 104 + li * 3.6));
    });

    // Four enrolment steps
    sectionTitle('HOW TO ENROL', 134);
    const steps = [
      ['Campus Visit & Enquiry', 'Book a tour or call at the admissions office, Monday - Friday, 8:00 AM - 3:30 PM.'],
      ['Obtain Admission Form', 'Collect a physical application pack from the bursary or download the printable guide.'],
      ['Placement Assessment', 'A friendly diagnostic test in English and Mathematics for Primary and Secondary applicants.'],
      ['Offer & Orientation', 'Receive your admission letter, fee schedule, uniform details and orientation date.'],
    ];
    steps.forEach((step, i) => {
      const x = M + (i % 2) * 93;
      const y = 138 + Math.floor(i / 2) * 28;
      fill(C.alabaster);
      doc.setDrawColor(224, 229, 234);
      doc.setLineWidth(0.3);
      doc.roundedRect(x, y, 89, 24, 2, 2, 'FD');

      fill(C.navy);
      doc.circle(x + 7, y + 7, 3.6, 'F');
      font('helvetica', 'bold', 8, C.white);
      doc.text(String(i + 1), x + 7, y + 9.6, { align: 'center' });
      font('times', 'bold', 10, C.navy);
      doc.text(step[0], x + 13, y + 8);
      font('helvetica', 'normal', 7, C.ink);
      wrap(step[1], 71).forEach((line, li) => doc.text(line, x + 13, y + 13 + li * 3.3));
    });

    // Required documents
    sectionTitle('DOCUMENTS REQUIRED AT REGISTRATION', 199);
    const documents = [
      "Child's Birth Certificate or NPC attestation",
      '4 recent passport photographs of the child',
      'Immunization record (Early Years)',
      'Last two report cards & transfer certificate',
    ];
    documents.forEach((item, i) => {
      const x = M + (i % 2) * 93;
      const y = 205 + Math.floor(i / 2) * 9;
      doc.setDrawColor(C.gold[0], C.gold[1], C.gold[2]);
      doc.setLineWidth(0.7);
      doc.line(x, y - 1.8, x + 1.3, y - 0.5);
      doc.line(x + 1.3, y - 0.5, x + 3.4, y - 3);
      font('helvetica', 'normal', 7.5, C.ink);
      doc.text(item, x + 5.5, y);
    });

    // Contact band
    fill(C.navy);
    doc.roundedRect(M, 240, W - 2 * M, 36, 3, 3, 'F');
    font('helvetica', 'bold', 9, C.gold);
    doc.text('VISIT & CONTACT', M + 6, 248);
    font('helvetica', 'bold', 8, C.horizon);
    doc.text('FIND US', 112, 248);
    font('helvetica', 'normal', 7.5, C.white);
    doc.text('Opposite Amac MARKET, Benny Rose Road, Lugbe Abuja', M + 6, 254);
    doc.text('Monday - Friday: 8:00 AM - 4:00 PM', M + 6, 260);
    doc.text('+234 800 123 4567  |  +234 809 876 5432', M + 6, 266);
    doc.text('admissions@thingstocomeacademy.edu.ng', M + 6, 272);
    font('helvetica', 'normal', 7, C.horizon);
    doc.text('maps.app.goo.gl/vphbDE4PZ3c5YCd89', 112, 254);
    doc.text('Admissions Desk, Mon - Fri', 112, 260);

    // Footer
    font('helvetica', 'normal', 7, C.slate);
    doc.text('Things To Come International Academy  |  Primus inter pares', W / 2, 283, { align: 'center' });
    doc.text('Admission Guide 2026 / 2027   -   1 page', W / 2, 288, { align: 'center' });

    doc.save('Things-To-Come-International-Academy-Admission-Guide.pdf');
    return true;
  } catch (err) {
    return false;
  }
}
