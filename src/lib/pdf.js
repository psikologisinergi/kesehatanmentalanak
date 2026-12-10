import { SCALES, CAT_COLOR } from "./sdq";
import { REK, HEADLINE, CARD_MSG } from "./rekomendasi";
import { APP } from "../config";

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const tint = (h, k = 0.3) => rgb(h).map((c) => Math.round(255 - (255 - c) * k));

export async function downloadPdf({ nama, tanggal, results }) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210,
    M = 16,
    CW = W - 2 * M;
  let y = 0;
  const need = (h) => {
    if (y + h > 282) {
      doc.addPage();
      y = 20;
    }
  };
  const write = (t, o = {}) => {
    const {
      size = 10,
      bold = false,
      color = "#0f2a43",
      gap = 5,
      x = M,
      w = CW,
    } = o;
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(...rgb(color));
    const lines = doc.splitTextToSize(t, w);
    need(lines.length * gap);
    doc.text(lines, x, y);
    y += lines.length * gap;
  };

  doc.setFillColor(...rgb("#345d91"));
  doc.rect(0, 0, W, 34, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("Hasil Skrining Kesehatan Mental", M, 15);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(APP.name, M, 22);
  doc.text(
    `${nama} | ${new Date(tanggal).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })}`,
    M,
    28
  );
  y = 45;

  const tot = results.total.category;
  write(HEADLINE[tot].title, {
    size: 13,
    bold: true,
    color: CAT_COLOR[tot],
    gap: 6,
  });
  write(HEADLINE[tot].text);
  y += 5;

  SCALES.forEach((s) => {
    const r = results[s.key];
    need(38);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...rgb("#0f2a43"));
    doc.text(s.label, M, y);
    doc.setTextColor(...rgb(CAT_COLOR[r.category]));
    doc.text(`${r.category} (skor ${r.score}/${s.max})`, W - M, y, {
      align: "right",
    });
    y += 4;
    const cells = s.max + 1;
    let x = M;
    s.bands.forEach(([c, n]) => {
      const w = (CW * n) / cells;
      doc.setFillColor(...tint(CAT_COLOR[c]));
      doc.rect(x, y, w, 4, "F");
      x += w;
    });
    doc.setFillColor(...rgb("#0f2a43"));
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(0.6);
    doc.circle(M + (CW * (r.score + 0.5)) / cells, y + 2, 2.4, "FD");
    y += 9;
    write(CARD_MSG[r.category], {
      size: 9,
      bold: true,
      color: CAT_COLOR[r.category],
      gap: 4.2,
    });
    REK[s.key][r.category].forEach((t) =>
      write("- " + t, { size: 9, gap: 4.2, x: M + 2, w: CW - 4 })
    );
    y += 5;
  });

  need(42);
  write("Tindak lanjut", { bold: true, size: 11, gap: 6 });
  write(`WhatsApp: ${APP.phone}`, { size: 9, gap: 4.5 });
  write(`Instagram: @${APP.ig}`, { size: 9, gap: 4.5 });
  // write(`Email: ${APP.email}`, { size: 9, gap: 4.5 });
  write(`Alamat: ${APP.address}`, { size: 9, gap: 4.5 });
  y += 4;
  write(
    "Catatan: hasil skrining ini merupakan gambaran awal dan bukan diagnosis final. Konsultasikan dengan psikolog atau tenaga kesehatan untuk penilaian lebih lanjut.",
    { size: 8, color: "#5b8fcc", gap: 4 }
  );

  doc.save(`Hasil-Skrining-${String(nama).replace(/[^\w]+/g, "-")}.pdf`);
}
