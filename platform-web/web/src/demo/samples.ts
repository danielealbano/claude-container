import { linesPdf } from '@/demo/samplePdf'
import composeSource from '@/demo/samples/compose.yaml.txt?raw'
import goModSource from '@/demo/samples/go.mod.txt?raw'
import invoiceSource from '@/demo/samples/invoice.go.txt?raw'
import invoicesPage from '@/demo/samples/invoices-per-month.html?raw'
import makefileSource from '@/demo/samples/Makefile.txt?raw'
import notes from '@/demo/samples/notes.md?raw'
import readme from '@/demo/samples/readme.md?raw'
import webPackageSource from '@/demo/samples/web-package.json.txt?raw'

export {
  composeSource,
  goModSource,
  invoiceSource,
  makefileSource,
  webPackageSource,
}

const exportPlans = ['starter', 'team', 'business']

export const exportSampleSource = [
  'invoice,customer,plan,seats,total_cents,issued_on',
  ...Array.from({ length: 240 }, (_, row) => {
    const seats = 3 + ((row * 7) % 40)
    return [
      `INV-2026-${String(row + 1).padStart(4, '0')}`,
      `customer-${String((row * 13) % 90).padStart(3, '0')}`,
      exportPlans[row % exportPlans.length],
      seats,
      7900 + Math.max(0, seats - 5) * 900,
      `2026-${String(1 + (row % 12)).padStart(2, '0')}-01`,
    ].join(',')
  }),
  '',
].join('\n')

const logLevels = ['INFO ', 'INFO ', 'DEBUG', 'INFO ', 'WARN ']

const logRoutes = ['GET /invoices', 'POST /invoices', 'GET /customers']

function twoDigits(value: number): string {
  return String(value).padStart(2, '0')
}

export const apiLogSource = Array.from({ length: 26000 }, (_, row) => {
  const stamp = `2026-12-03T${twoDigits(8 + Math.floor(row / 3600))}:${twoDigits(Math.floor(row / 60) % 60)}:${twoDigits(row % 60)}Z`
  const level = logLevels[row % logLevels.length] ?? 'INFO '
  const route = (logRoutes[row % logRoutes.length] ?? '').padEnd(14)
  const request = String(row + 1).padStart(6, '0')
  const took = String(3 + ((row * 17) % 240)).padStart(3, '0')
  return `${stamp} ${level} billing-api request=${request} ${route} status=200 took=${took}ms`
}).join('\n')

export const archiveSample = Uint8Array.from(
  { length: 2048 },
  (_, at) => (at * 37 + 31) % 256,
)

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
