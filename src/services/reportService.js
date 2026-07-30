/** Report generation service. Keeps PDF logic out of UI components. */

const MARGIN = 48;

export async function downloadReportPdf(report) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const width = doc.internal.pageSize.getWidth();
  let y = MARGIN;

  const line = (text, { size = 10, bold = false, gap = 14, color = [36, 36, 41] } = {}) => {
    doc.setFontSize(size);
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setTextColor(...color);
    const wrapped = doc.splitTextToSize(text, width - MARGIN * 2);
    wrapped.forEach((row) => {
      if (y > doc.internal.pageSize.getHeight() - MARGIN) {
        doc.addPage();
        y = MARGIN;
      }
      doc.text(row, MARGIN, y);
      y += gap;
    });
  };

  doc.setFillColor(255, 74, 26);
  doc.rect(0, 0, width, 8, "F");
  y += 12;
  line("NimaStruct", { size: 20, bold: true, gap: 22, color: [255, 74, 26] });
  line("Structural Inspection & Audit Report", { size: 14, bold: true, gap: 24 });

  line("1. Building Details", { size: 12, bold: true, gap: 18 });
  line(`Building: ${report.building}`);
  line(`Location: ${report.location}`);
  line(`Type: ${report.buildingType}   |   Age: ${report.buildingAge}`);
  line(`Owner / Authority: ${report.owner}`, { gap: 20 });

  line("2. Inspection & Inspector Details", { size: 12, bold: true, gap: 18 });
  line(`Report ID: ${report.id}   |   Inspection ID: ${report.inspectionId}`);
  line(`Inspection type: ${report.inspectionType}`);
  line(`Inspection date: ${report.inspectionDate}`);
  line(`Engineer: ${report.inspector} (Licence ${report.licence})`, { gap: 20 });

  line("3. Inspection Summary", { size: 12, bold: true, gap: 18 });
  line(report.summary, { gap: 20 });

  line("4. Findings", { size: 12, bold: true, gap: 18 });
  report.findings.forEach((f, i) => {
    line(`${i + 1}. ${f.component}`, { bold: true });
    line(`AI preliminary observation (${f.confidence} confidence): ${f.aiObservation}`);
    line(`Engineer-verified finding: ${f.verifiedObservation}`);
    line(`Defect category: ${f.category}   |   Final severity: ${f.finalSeverity}`);
    line(`Recommendation: ${f.recommendation}`);
    line(`Engineer remarks: ${f.remarks}`, { gap: 20 });
  });

  line("5. Final Report Summary", { size: 12, bold: true, gap: 18 });
  line(report.conclusion, { gap: 20 });

  line(
    "AI-generated observations are preliminary and require verification by a qualified engineer. NimaStruct does not replace professional structural assessment.",
    { size: 8, color: [107, 107, 115], gap: 12 },
  );
  line(`Report generated on ${report.generatedAt}`, { size: 8, color: [107, 107, 115] });

  doc.save(`${report.id}-${report.building.replace(/\s+/g, "-")}.pdf`);
}
