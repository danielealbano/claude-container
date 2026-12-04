export interface PdfLine {
  cells: string[]
  size?: number
  bold?: boolean
  rule?: boolean
}

const pageWidth = 595
const pageHeight = 842
const margin = 64
const columns = [margin, 270, 430]

function escaped(text: string): string {
  return text.replace(/[\\()]/g, (character) => `\\${character}`)
}

function drawn(lines: PdfLine[]): string {
  const parts: string[] = []
  let y = pageHeight - margin
  for (const line of lines) {
    const size = line.size ?? 11
    y -= size * 1.7
    line.cells.forEach((cell, index) => {
      parts.push(
        `BT /${line.bold ? 'F2' : 'F1'} ${size} Tf ${columns[index] ?? margin} ${y.toFixed(1)} Td (${escaped(cell)}) Tj ET`,
      )
    })
    if (line.rule) {
      y -= 8
      parts.push(
        `${margin} ${y.toFixed(1)} m ${pageWidth - margin} ${y.toFixed(1)} l S`,
      )
    }
  }
  return parts.join('\n')
}

export function linesPdf(pages: PdfLine[][]): Blob {
  const kids = pages.map((_, index) => `${5 + index * 2} 0 R`).join(' ')
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    `<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    ...pages.flatMap((lines, index) => {
      const content = drawn(lines)
      return [
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + index * 2} 0 R >>`,
        `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
      ]
    }),
  ]
  const head = '%PDF-1.7\n'
  const bodies = objects.map(
    (object, index) => `${index + 1} 0 obj\n${object}\nendobj\n`,
  )
  const offsets: number[] = []
  let end = head.length
  for (const body of bodies) {
    offsets.push(end)
    end += body.length
  }
  const table = [
    'xref',
    `0 ${objects.length + 1}`,
    '0000000000 65535 f ',
    ...offsets.map((offset) => `${String(offset).padStart(10, '0')} 00000 n `),
  ].join('\n')
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${end}\n%%EOF\n`
  return new Blob([head, ...bodies, table, '\n', trailer], {
    type: 'application/pdf',
  })
}
