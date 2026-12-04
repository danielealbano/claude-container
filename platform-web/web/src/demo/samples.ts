import { linesPdf } from '@/demo/samplePdf'
import invoicesPage from '@/demo/samples/invoices-per-month.html?raw'
import notes from '@/demo/samples/notes.md?raw'
import readme from '@/demo/samples/readme.md?raw'

const published =
  'https://raw.githubusercontent.com/danielealbano/claude-container/main/platform-web/web/src/demo/samples'

export const pricingProposalAddress = `${published}/pricing-proposal-2027.docx`

export const invoicesBookAddress = `${published}/invoices-2026.xlsx`

export const billingReviewAddress = `${published}/billing-review.pptx`

export const readmeFile = new Blob([readme], { type: 'text/markdown' })

export const notesFile = new Blob([notes], { type: 'text/markdown' })

export const invoicesPageFile = new Blob([invoicesPage], { type: 'text/html' })

export const pricingReviewFile = linesPdf([
  [
    { cells: ['Pricing review 2027'], size: 22, bold: true, rule: true },
    { cells: ['billing-service, prepared for the finance team'] },
    { cells: [''] },
    { cells: ['Summary'], size: 14, bold: true },
    {
      cells: ['Three plans stay as they are. The Team plan moves from a flat'],
    },
    {
      cells: ['price to a price per seat, with the first five seats included.'],
    },
    { cells: [''] },
    { cells: ['Plans'], size: 14, bold: true },
    {
      cells: ['Plan', 'Price in 2026', 'Price in 2027'],
      bold: true,
      rule: true,
    },
    { cells: ['Starter', '19 per month', '19 per month'] },
    { cells: ['Team', '89 per month', '79 + 9 per seat'] },
    { cells: ['Business', '249 per month', '249 per month'] },
    { cells: ['Enterprise', 'on request', 'on request'], rule: true },
    { cells: [''] },
    { cells: ['Every figure in this document is made up.'] },
  ],
  [
    {
      cells: ['What changes for an invoice'],
      size: 14,
      bold: true,
      rule: true,
    },
    { cells: ['1. Seats are counted on the first day of the month.'] },
    { cells: ['2. A seat added later is charged from the next invoice.'] },
    { cells: ['3. The first five seats never appear as a line.'] },
    { cells: [''] },
    { cells: ['Open points'], size: 14, bold: true },
    { cells: ['- Rounding of a seat removed in the middle of a month.'] },
    { cells: ['- The wording of the line on the invoice.'] },
  ],
])
