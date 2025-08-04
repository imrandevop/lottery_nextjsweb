'use client';

import jsPDF from "jspdf";
import "jspdf-autotable";
import { formatCurrency, sanitizeText } from "./utils";

class LotteryPdfService {
  constructor() {
    this.pageWidth = 210;
    this.pageHeight = 297;
    this.margin = 7;
    this.contentWidth = this.pageWidth - this.margin * 2;
    this.contentHeight = this.pageHeight - this.margin * 2;
  }

  async generateAndDownloadLotteryResult(result) {
    try {
      const pdf = await this._generateLotteryResultPdf(result);
      const fileName = `lottery_result_${sanitizeText(
        result.lottery_code || "result"
      )}_${result.draw_number}.pdf`;
      pdf.save(fileName);
      return pdf;
    } catch (error) {
      throw new Error(`Failed to generate PDF: ${error.message}`);
    }
  }

  async generateLotteryResultPdfBytes(result) {
    try {
      const pdf = await this._generateLotteryResultPdf(result);
      return pdf.output("blob");
    } catch (error) {
      throw new Error(`Failed to generate PDF bytes: ${error.message}`);
    }
  }

  async shareResultPdf(result) {
    if (!navigator.share) {
      throw new Error("Web Share API not supported in this browser");
    }

    try {
      const pdfBlob = await this.generateLotteryResultPdfBytes(result);
      const file = new File(
        [pdfBlob],
        `lottery_result_${result.draw_number}.pdf`,
        {
          type: "application/pdf",
        }
      );

      await navigator.share({
        title: `Kerala Lottery Result: ${result.lottery_name} - Draw ${result.draw_number}`,
        text: `Kerala Lottery Result: ${result.lottery_name} - Draw ${result.draw_number}`,
        files: [file],
      });
    } catch (error) {
      await this.generateAndDownloadLotteryResult(result);
    }
  }

  async _generateLotteryResultPdf(result) {
    const pdf = new jsPDF("portrait", "mm", "a4");
    pdf.setFont("helvetica");

    let currentY = this.margin + 2;

    this._addPageBorderAndWatermark(pdf);
    currentY = this._addHeader(pdf, result, currentY);

    const { highTierPrizes, consolationPrize, lowerTierPrizes } =
      this._categorizePrizes(result.prizes);

    const firstPrize = highTierPrizes.find(
      (p) => p.prize_type.toLowerCase() === "1st"
    );
    if (firstPrize) {
      currentY = this._addHighTierPrize(pdf, firstPrize, currentY, true);
    }

    if (consolationPrize) {
      currentY = this._addConsolationPrize(pdf, consolationPrize, currentY);
    }

    const secondPrize = highTierPrizes.find(
      (p) => p.prize_type.toLowerCase() === "2nd"
    );
    const thirdPrize = highTierPrizes.find(
      (p) => p.prize_type.toLowerCase() === "3rd"
    );

    if (secondPrize || thirdPrize) {
      currentY = this._addSecondThirdPrizes(
        pdf,
        secondPrize,
        thirdPrize,
        currentY
      );
    }

    const reservedFooterSpace = 35;
    for (let i = 0; i < lowerTierPrizes.length; i++) {
      if (currentY > this.pageHeight - reservedFooterSpace) {
        break;
      }
      currentY = this._addLowerTierPrize(pdf, lowerTierPrizes[i], currentY);
    }

    return pdf;
  }

  _addPageBorderAndWatermark(pdf) {
    pdf.setDrawColor(0, 0, 0);
    pdf.setLineWidth(1.0);
    pdf.rect(
      this.margin - 5,
      this.margin - 5,
      this.contentWidth + 10,
      this.contentHeight + 10
    );

    pdf.setTextColor(240, 240, 240);
    pdf.setFontSize(80);
    pdf.setFont("helvetica", "bold");

    const watermarkText = "LOTTO";
    const textWidth = pdf.getTextWidth(watermarkText);
    const x = (this.pageWidth - textWidth) / 2;
    const y = this.pageHeight / 2 + 20;

    pdf.text(watermarkText, x, y);
    pdf.setTextColor(0, 0, 0);
  }

  _addHeader(pdf, result, startY) {
    pdf.setFontSize(14);
    pdf.setFont("helvetica", "bold");

    let y = startY;

    const leftText = "KERALA LOTTERIES";
    let lotteryName = "";
    if (result.lottery_name) {
      lotteryName = sanitizeText(result.lottery_name.toUpperCase());
    } else if (result.lottery_code) {
      lotteryName = sanitizeText(result.lottery_code.toUpperCase());
    } else {
      lotteryName = "LOTTERY";
    }
    const centerText = `${lotteryName} NO: ${sanitizeText(
      result.draw_number
    )}`;
    const rightText = `Date: ${sanitizeText(
      result.date || result.formatted_date || ""
    )}`;

    const leftTextWidth = pdf.getTextWidth(leftText);
    const centerTextWidth = pdf.getTextWidth(centerText);
    const rightTextWidth = pdf.getTextWidth(rightText);

    const totalWidth = leftTextWidth + centerTextWidth + rightTextWidth + 40;
    const startX = (this.pageWidth - totalWidth) / 2;
    const leftX = startX;
    const centerX = leftX + leftTextWidth + 20;
    const rightX = centerX + centerTextWidth + 20;

    pdf.text(leftText, leftX, y);
    pdf.text(centerText, centerX, y);
    pdf.text(rightText, rightX, y);

    y += 4;

    pdf.setDrawColor(0, 0, 0);
    pdf.setLineWidth(1.0);
    pdf.line(this.margin, y, this.pageWidth - this.margin, y);

    return y + 6;
  }

  _addHighTierPrize(pdf, prize, startY, isFirstPrize = false) {
    let y = startY;

    pdf.setFontSize(11);
    pdf.setFont("helvetica", "bold");

    const prizeText = `${this._getPrizeLabel(
      prize.prize_type
    )} Rs: ${formatCurrency(prize.prize_amount)}/-`;

    if (isFirstPrize) {
      const prizeTextWithColon = prizeText + ": ";
      const prizeTextWidth = pdf.getTextWidth(prizeTextWithColon);
      pdf.text(prizeTextWithColon, this.margin, y);

      const ticketX = this.margin + prizeTextWidth + 5;

      if (prize.tickets && prize.tickets.length > 0) {
        let currentX = ticketX;
        for (const ticket of prize.tickets) {
          const ticketText = `${ticket.ticket_number} (${ticket.location})`;
          const ticketWidth = pdf.getTextWidth(ticketText);

          if (currentX + ticketWidth > this.pageWidth - this.margin) {
            y += 6;
            currentX = ticketX;
          }

          pdf.text(ticketText, currentX, y);
          currentX += ticketWidth + 10;
        }
      }

      y += 6;
    } else {
      pdf.text(prizeText, this.margin, y);
      y += 6;
      y = this._addTicketGrid(
        pdf,
        prize.tickets || [],
        this.margin,
        y,
        this.contentWidth,
        1
      );
    }

    return y + 2;
  }

  _addConsolationPrize(pdf, prize, startY) {
    let y = startY;

    pdf.setFontSize(11);
    pdf.setFont("helvetica", "bold");

    const prizeText = `Consolation Prize Rs: ${formatCurrency(
      prize.prize_amount
    )}/- : `;
    
    let seriesList = [];
    if (prize.series_only && prize.series_only.length > 0) {
      seriesList = prize.series_only;
    } else if (prize.ticket_numbers) {
      const all = Array.isArray(prize.ticket_numbers)
        ? prize.ticket_numbers
        : prize.ticket_numbers.split(" ").filter((n) => n.trim());
      seriesList = all
        .map((s) => s.substring(0, 2))
        .filter((v, i, arr) => arr.indexOf(v) === i);
    }
    const seriesText = seriesList.join(" ");
    
    pdf.text(prizeText + seriesText, this.margin, y);
    return y + 8;
  }

  _addSecondThirdPrizes(pdf, secondPrize, thirdPrize, startY) {
    let y = startY;
    const halfWidth = this.contentWidth / 2 - 10;

    pdf.setFontSize(11);
    pdf.setFont("helvetica", "bold");

    let maxY = y;

    if (secondPrize) {
      const prizeText = `${this._getPrizeLabel(
        secondPrize.prize_type
      )} Rs: ${formatCurrency(secondPrize.prize_amount)}/-`;
      pdf.text(prizeText, this.margin, y);

      if (secondPrize.tickets && secondPrize.tickets.length > 0) {
        const ticketY = y + 6;
        const ticket = secondPrize.tickets[0];
        const ticketText = `${ticket.ticket_number} (${ticket.location})`;
        pdf.text(ticketText, this.margin, ticketY);
        maxY = Math.max(maxY, ticketY);
      }
    }

    if (thirdPrize) {
      const rightX = this.margin + halfWidth + 20;
      const prizeText = `${this._getPrizeLabel(
        thirdPrize.prize_type
      )} Rs: ${formatCurrency(thirdPrize.prize_amount)}/-`;
      pdf.text(prizeText, rightX, y);

      if (thirdPrize.tickets && thirdPrize.tickets.length > 0) {
        const ticketY = y + 6;
        const ticket = thirdPrize.tickets[0];
        const ticketText = `${ticket.ticket_number} (${ticket.location})`;
        pdf.text(ticketText, rightX, ticketY);
        maxY = Math.max(maxY, ticketY);
      }
    }

    return maxY + 8;
  }

  _addLowerTierPrize(pdf, prize, startY) {
    let y = startY;

    pdf.setFontSize(10);
    pdf.setFont("helvetica", "bold");

    const prizeText = `${this._getPrizeLabel(
      prize.prize_type
    )} – Rs: ${formatCurrency(prize.prize_amount)}/-`;
    pdf.text(prizeText, this.margin, y);

    y += 6;

    const allNumbers = this._getAllTicketNumbers(prize);

    let columns = 15;
    if (
      prize.prize_type &&
      (prize.prize_type.includes("4th") || prize.prize_type.includes("5th"))
    ) {
      columns = 12;
    }

    y = this._addTicketNumberTable(
      pdf,
      allNumbers,
      this.margin,
      y,
      this.contentWidth,
      columns
    );

    return y + 4;
  }

  _addTicketNumberTable(pdf, numbers, startX, startY, availableWidth, columns) {
    if (!numbers || numbers.length === 0) return startY;

    pdf.setFontSize(11);
    pdf.setFont("helvetica", "bold");

    const cellWidth = availableWidth / columns;
    const cellHeight = 5;
    let currentRow = 0;

    for (let i = 0; i < numbers.length; i++) {
      const col = i % columns;
      const row = Math.floor(i / columns);

      if (row > currentRow) {
        currentRow = row;
      }

      const x = startX + col * cellWidth;
      const y = startY + row * cellHeight;

      const text = sanitizeText(numbers[i]);
      const textWidth = pdf.getTextWidth(text);
      const textX = x + (cellWidth - textWidth) / 2;

      const fontSize = 11;
      const textHeight = fontSize * 0.35;
      const cellCenterY =
        y -
        cellHeight / 2 +
        cellHeight / 2 +
        textHeight / 2 -
        textHeight * 0.15;
      pdf.text(text, textX, cellCenterY);
    }

    const totalRows = Math.ceil(numbers.length / columns);
    const gridHeight = totalRows * cellHeight;

    pdf.setDrawColor(0, 0, 0);
    pdf.setLineWidth(0.5);
    pdf.rect(startX, startY - cellHeight + 2, availableWidth, gridHeight);

    pdf.setLineWidth(0.3);

    for (let i = 1; i < columns; i++) {
      const x = startX + i * cellWidth;
      pdf.line(
        x,
        startY - cellHeight + 2,
        x,
        startY - cellHeight + 2 + gridHeight
      );
    }

    for (let i = 1; i < totalRows; i++) {
      const y = startY - cellHeight + 2 + i * cellHeight;
      pdf.line(startX, y, startX + availableWidth, y);
    }

    return startY + totalRows * cellHeight;
  }

  _addTicketGrid(
    pdf,
    tickets,
    startX,
    startY,
    availableWidth,
    columns,
    isNumbersOnly = false
  ) {
    if (!tickets || tickets.length === 0) return startY;

    pdf.setFontSize(10);
    pdf.setFont("helvetica", "bold");

    const cellWidth = availableWidth / columns;
    const cellHeight = 8;
    let currentRow = 0;

    const ticketData = isNumbersOnly
      ? tickets.map((t) => (typeof t === "string" ? t : t.toString()))
      : tickets.map((t) =>
          t.ticket_number
            ? `${t.ticket_number} (${t.location || "N/A"})`
            : t.toString()
        );

    for (let i = 0; i < ticketData.length; i++) {
      const col = i % columns;
      const row = Math.floor(i / columns);

      if (row > currentRow) {
        currentRow = row;
      }

      const x = startX + col * cellWidth;
      const y = startY + row * cellHeight;

      pdf.setDrawColor(100, 100, 100);
      pdf.setLineWidth(0.2);
      pdf.rect(x, y - cellHeight + 2, cellWidth, cellHeight);

      const text = sanitizeText(ticketData[i]);
      const textWidth = pdf.getTextWidth(text);
      const textX = x + (cellWidth - textWidth) / 2;
      const textY = y - 2;

      pdf.text(text, textX, textY);
    }

    return startY + (currentRow + 1) * cellHeight;
  }

  _categorizePrizes(prizes) {
    const highTierTypes = ["1st", "2nd", "3rd"];
    const highTierPrizes = prizes.filter((p) =>
      highTierTypes.includes(p.prize_type.toLowerCase())
    );

    const consolationPrize = prizes.find((p) =>
      p.prize_type.toLowerCase().includes("consolation")
    );

    const lowerTierPrizes = prizes.filter(
      (p) =>
        !highTierTypes.includes(p.prize_type.toLowerCase()) &&
        !p.prize_type.toLowerCase().includes("consolation")
    );

    const prizeOrder = [
      "1st",
      "2nd",
      "3rd",
      "4th",
      "5th",
      "6th",
      "7th",
      "8th",
      "9th",
      "10th",
    ];

    highTierPrizes.sort(
      (a, b) =>
        prizeOrder.indexOf(a.prize_type.toLowerCase()) -
        prizeOrder.indexOf(b.prize_type.toLowerCase())
    );

    lowerTierPrizes.sort(
      (a, b) =>
        prizeOrder.indexOf(a.prize_type.toLowerCase()) -
        prizeOrder.indexOf(b.prize_type.toLowerCase())
    );

    return { highTierPrizes, consolationPrize, lowerTierPrizes };
  }

  _getPrizeLabel(prizeType) {
    if (!prizeType) return "Prize";

    const type = prizeType.toLowerCase();
    if (type.includes("1st") || type === "1st") return "1st Prize";
    if (type.includes("2nd") || type === "2nd") return "2nd Prize";
    if (type.includes("3rd") || type === "3rd") return "3rd Prize";
    if (type.includes("consolation")) return "Consolation Prize";
    if (type.includes("4th")) return "4th Prize";
    if (type.includes("5th")) return "5th Prize";
    if (type.includes("6th")) return "6th Prize";
    if (type.includes("7th")) return "7th Prize";
    if (type.includes("8th")) return "8th Prize";

    return `${prizeType} Prize`;
  }

  _getAllTicketNumbers(prize) {
    if (prize.all_ticket_numbers) {
      return Array.isArray(prize.all_ticket_numbers)
        ? prize.all_ticket_numbers
        : prize.all_ticket_numbers.split(" ").filter((n) => n.trim());
    }

    if (prize.ticket_numbers) {
      return Array.isArray(prize.ticket_numbers)
        ? prize.ticket_numbers
        : prize.ticket_numbers.split(" ").filter((n) => n.trim());
    }

    if (prize.tickets) {
      return prize.tickets.map((t) => t.ticket_number || t.toString());
    }

    return [];
  }
}

export const useLotteryPdf = () => {
  const pdfService = new LotteryPdfService();

  const downloadPdf = async (resultData) => {
    try {
      await pdfService.generateAndDownloadLotteryResult(resultData);
    } catch (error) {
      console.error("Error generating PDF:", error);
      throw error;
    }
  };

  const sharePdf = async (resultData) => {
    try {
      await pdfService.shareResultPdf(resultData);
    } catch (error) {
      console.error("Error sharing PDF:", error);
      await downloadPdf(resultData);
    }
  };

  return { downloadPdf, sharePdf };
};

export default LotteryPdfService;