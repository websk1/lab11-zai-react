import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export function downloadPartsPdf(setId, parts, totalValue) {
  const doc = new jsPDF();
  doc.setFontSize(14);
  doc.text(`Lista części — zestaw ${setId}`, 14, 16);

  autoTable(doc, {
    startY: 22,
    head: [['Nazwa', 'Numer', 'Ilość', 'Cena', 'Wartość']],
    body: parts.map((p) => [
      p.name,
      p.elementId,
      String(p.quantity),
      `${p.unitPrice.toFixed(2)} PLN`,
      `${p.value.toFixed(2)} PLN`,
    ]),
  });

  const finalY = doc.lastAutoTable.finalY || 30;
  doc.setFontSize(11);
  doc.text(`Suma: ${totalValue.toFixed(2)} PLN`, 14, finalY + 10);

  doc.save(`parts-${setId}.pdf`);
}
