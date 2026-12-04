import {
  apiLogSource,
  archiveSample,
  billingReviewAddress,
  composeSource,
  exportSampleSource,
  goModSource,
  invoicesBookAddress,
  invoiceSource,
  invoicesPageFile,
  makefileSource,
  notesFile,
  pricingProposalAddress,
  pricingReviewFile,
  readmeFile,
  webPackageSource,
} from '@/demo/samples'
import { minutesAgo } from '@/demo/time'
import type { DemoState, FileEntry, Session } from '@/demo/types'
import { formatBytes } from '@/lib/format'
import { looksLikeText, sniffLength } from '@/lib/textSniff'

const hour = 60
const day = 24 * hour

const ada = 'ada@example.com'
const marco = 'marco@example.com'
const lin = 'lin@example.com'
const sam = 'sam@example.com'
const noor = 'noor@example.com'

function sampleFile(
  id: string,
  name: string,
  blob: Blob,
  minutes: number,
): FileEntry {
  return {
    id,
    name,
    size: formatBytes(blob.size),
    changedAt: minutesAgo(minutes),
    blob,
  }
}

function sniffedFile(
  id: string,
  name: string,
  content: string | Uint8Array<ArrayBuffer>,
  minutes: number,
): FileEntry {
  const bytes =
    typeof content === 'string' ? new TextEncoder().encode(content) : content
  return {
    ...sampleFile(id, name, new Blob([bytes]), minutes),
    text: looksLikeText(
      bytes.subarray(0, sniffLength),
      bytes.length > sniffLength,
    ),
  }
}

function publishedFile(
  id: string,
  name: string,
  size: string,
  address: string,
  minutes: number,
): FileEntry {
  return { id, name, size, changedAt: minutesAgo(minutes), address }
}

function quiet(
  id: string,
  projectId: string,
  folder: string,
  accountId: string,
  minutes: number,
  state: Session['state'] = 'stopped',
  context: number | null = null,
): Session {
  return {
    id,
    projectId,
    name: id,
    folder,
    accountId,
    state,
    context,
    changedAt: minutesAgo(minutes),
    container:
      state === 'stopped'
        ? null
        : { cpuUsed: 0.1, cpuCap: 2, memoryUsedGb: 0.6, memoryCapGb: 4 },
    processes: [],
    transcript: [
      { id: 'a', tone: 'dim', text: `~/projects/${projectId}/${folder}` },
    ],
    shell: [
      { id: 'a', tone: 'dim', text: `~/projects/${projectId}/${folder}` },
    ],
  }
}

export const startingState: DemoState = {
  signedIn: true,
  refused: false,
  user: ada,
  quickProjectId: 'billing-service',
  remind: true,
  accounts: [
    {
      id: 'team',
      email: ada,
      plan: 'team',
      weekUsage: 0.41,
      fableUsage: 0.18,
      loggedIn: true,
    },
    {
      id: 'ultra',
      email: 'ada.p@example.com',
      plan: 'ultra',
      weekUsage: 0.67,
      fableUsage: null,
      loggedIn: true,
    },
  ],
  projects: [
    {
      id: 'billing-service',
      name: 'billing-service',
      icon: 'receipt',
      members: [
        { email: ada, owner: true },
        { email: marco, owner: false },
        { email: lin, owner: false },
      ],
      usedGb: 12.4,
      capGb: 20,
      folders: ['api/', 'web/', 'quicksession-20261203101544/'],
      spaceRequested: false,
    },
    {
      id: 'data-pipeline',
      name: 'data-pipeline',
      icon: 'workflow',
      members: [{ email: ada, owner: true }],
      usedGb: null,
      capGb: null,
      folders: ['loaders/'],
      spaceRequested: false,
    },
    {
      id: 'website-redesign',
      name: 'website-redesign',
      icon: 'palette',
      members: [
        { email: marco, owner: true },
        { email: ada, owner: false },
        { email: lin, owner: false },
        { email: sam, owner: false },
        { email: noor, owner: false },
      ],
      usedGb: 31,
      capGb: 40,
      folders: ['web/'],
      spaceRequested: false,
    },
    {
      id: 'mobile-app',
      name: 'mobile-app',
      icon: 'smartphone',
      members: [
        { email: lin, owner: true },
        { email: ada, owner: false },
        { email: marco, owner: false },
        { email: sam, owner: false },
      ],
      usedGb: 18.9,
      capGb: 20,
      folders: ['app/'],
      spaceRequested: false,
    },
  ],
  sessions: [
    {
      id: 'invoice-export-retries',
      projectId: 'billing-service',
      name: 'invoice-export-retries',
      folder: 'api/',
      accountId: 'team',
      state: 'working',
      context: 0.42,
      changedAt: minutesAgo(0),
      container: {
        cpuUsed: 0.6,
        cpuCap: 2,
        memoryUsedGb: 1.9,
        memoryCapGb: 4,
      },
      processes: [
        {
          pid: 412,
          command: 'make test',
          minutes: 2,
          cpu: 38,
          memoryMb: 310,
          task: true,
          children: [
            {
              pid: 431,
              command: 'go test ./...',
              minutes: 2,
              cpu: 36,
              memoryMb: 290,
              task: false,
              children: [],
            },
          ],
        },
        {
          pid: 207,
          command: 'npm run dev',
          minutes: 41,
          cpu: 1,
          memoryMb: 180,
          task: true,
          children: [],
        },
        {
          pid: 388,
          command: 'bash',
          minutes: 12,
          cpu: 0,
          memoryMb: 6,
          task: false,
          children: [],
        },
      ],
      shell: [
        { id: 'a', tone: 'dim', text: '~/projects/billing-service/api' },
        { id: 'b', tone: 'prompt', text: 'git status --short' },
        { id: 'c', tone: 'ink', text: ' M internal/export/invoice.go' },
        { id: 'd', tone: 'prompt', text: 'go build ./...' },
        { id: 'e', tone: 'dim', text: '' },
      ],
      transcript: [
        { id: 'a', tone: 'dim', text: '~/projects/billing-service/api' },
        {
          id: 'b',
          tone: 'prompt',
          text: 'add retries to the invoice export and run the tests',
        },
        { id: 'c', tone: 'dim', text: '' },
        { id: 'd', tone: 'dim', text: '  read   internal/export/invoice.go' },
        {
          id: 'e',
          tone: 'dim',
          text: '  edit   internal/export/invoice.go   +38 -6',
        },
        {
          id: 'f',
          tone: 'live',
          text: '  run    make test   in the background, 2 min',
        },
        { id: 'g', tone: 'dim', text: '' },
        {
          id: 'h',
          tone: 'ink',
          text: '  The export now retries three times, with a growing pause between tries.',
        },
        {
          id: 'i',
          tone: 'ink',
          text: '  The tests are still running. I will report when they finish.',
        },
        { id: 'j', tone: 'dim', text: '' },
        {
          id: 'k',
          tone: 'attention',
          text: '  PostHog needs you to sign in before I can read the export errors.',
        },
        { id: 'l', tone: 'dim', text: '' },
      ],
    },
    {
      id: 'login-form-validation',
      projectId: 'billing-service',
      name: 'login-form-validation',
      folder: 'web/',
      accountId: 'team',
      state: 'needsYou',
      context: 0.71,
      changedAt: minutesAgo(12),
      container: {
        cpuUsed: 0.1,
        cpuCap: 2,
        memoryUsedGb: 0.7,
        memoryCapGb: 4,
      },
      processes: [],
      shell: [{ id: 'a', tone: 'dim', text: '~/projects/billing-service/web' }],
      transcript: [
        { id: 'a', tone: 'dim', text: '~/projects/billing-service/web' },
        {
          id: 'b',
          tone: 'prompt',
          text: 'validate the login form before it is sent',
        },
        { id: 'c', tone: 'dim', text: '' },
        {
          id: 'd',
          tone: 'dim',
          text: '  read   src/features/login/LoginForm.tsx',
        },
        { id: 'e', tone: 'dim', text: '' },
        {
          id: 'f',
          tone: 'attention',
          text: '  Should an empty password show its message while typing, or only on send?',
        },
        { id: 'g', tone: 'dim', text: '' },
      ],
    },
    {
      id: 'quicksession-20261203101544',
      projectId: 'billing-service',
      name: 'quicksession-20261203101544',
      folder: 'quicksession-20261203101544/',
      accountId: 'ultra',
      state: 'idle',
      context: 0.08,
      changedAt: minutesAgo(2 * hour),
      container: {
        cpuUsed: 0,
        cpuCap: 2,
        memoryUsedGb: 0.3,
        memoryCapGb: 4,
      },
      processes: [
        {
          pid: 98,
          command: 'python3 -m http.server 8000',
          minutes: 120,
          cpu: 0,
          memoryMb: 22,
          task: true,
          children: [],
        },
      ],
      shell: [
        {
          id: 'a',
          tone: 'dim',
          text: '~/projects/billing-service/quicksession-20261203101544',
        },
      ],
      transcript: [
        {
          id: 'a',
          tone: 'dim',
          text: '~/projects/billing-service/quicksession-20261203101544',
        },
        { id: 'b', tone: 'prompt', text: 'serve this folder on port 8000' },
        { id: 'c', tone: 'dim', text: '' },
        {
          id: 'd',
          tone: 'live',
          text: '  run    python3 -m http.server 8000   in the background',
        },
        { id: 'e', tone: 'dim', text: '' },
      ],
    },
    quiet('schema-migration-plan', 'billing-service', 'api/', 'team', 12 * day),
    quiet('pdf-layout-fix', 'billing-service', 'api/', 'team', 21 * day),
    quiet('currency-rounding', 'billing-service', 'api/', 'team', 34 * day),
    quiet(
      'quicksession-20261028143012',
      'billing-service',
      'quicksession-20261028143012/',
      'ultra',
      36 * day,
    ),
    quiet('onboarding-emails', 'billing-service', 'web/', 'team', 52 * day),
    quiet(
      'nightly-load-check',
      'data-pipeline',
      'loaders/',
      'team',
      3 * hour,
      'idle',
      0.23,
    ),
    quiet(
      'hero-copy-variants',
      'website-redesign',
      'web/',
      'team',
      26 * hour,
      'idle',
      0.31,
    ),
    quiet(
      'nav-accessibility-pass',
      'website-redesign',
      'web/',
      'team',
      4 * day,
      'idle',
      0.12,
    ),
  ],
  mcpServers: [
    {
      id: 'billing-posthog',
      projectId: 'billing-service',
      name: 'posthog',
      kind: 'remote',
      target: 'https://mcp.posthog.example.com/mcp',
      auth: 'oauth',
      needsSignIn: true,
      signedIn: false,
      failed: false,
    },
    {
      id: 'billing-figma',
      projectId: 'billing-service',
      name: 'figma',
      kind: 'remote',
      target: 'https://mcp.figma.example.com/mcp',
      auth: 'oauth',
      needsSignIn: true,
      signedIn: true,
      failed: false,
    },
    {
      id: 'billing-iubenda',
      projectId: 'billing-service',
      name: 'iubenda',
      kind: 'command',
      target: 'iubenda-mcp --stdio',
      auth: 'oauth',
      needsSignIn: false,
      signedIn: false,
      failed: false,
    },
    {
      id: 'billing-ledger',
      projectId: 'billing-service',
      name: 'ledger',
      kind: 'remote',
      target: 'https://ledger.example.com/mcp',
      auth: 'token',
      needsSignIn: true,
      signedIn: false,
      failed: false,
    },
    {
      id: 'billing-docs',
      projectId: 'billing-service',
      name: 'docs',
      kind: 'remote',
      target: 'https://docs.example.com/mcp',
      auth: 'oauth',
      needsSignIn: true,
      signedIn: true,
      failed: true,
    },
    {
      id: 'website-figma',
      projectId: 'website-redesign',
      name: 'figma',
      kind: 'remote',
      target: 'https://mcp.figma.example.com/mcp',
      auth: 'oauth',
      needsSignIn: true,
      signedIn: false,
      failed: false,
    },
  ],
  plugins: [
    {
      id: 'team-conventions',
      projectId: 'billing-service',
      name: 'team-conventions',
      repository: 'https://github.com/example/team-conventions.git',
      addedBy: marco,
    },
    {
      id: 'release-checklist',
      projectId: 'billing-service',
      name: 'release-checklist',
      repository: 'https://github.com/example/release-checklist.git',
      addedBy: ada,
    },
  ],
  skills: [
    {
      id: 'write-release-notes',
      projectId: 'billing-service',
      name: 'write-release-notes',
      description: 'When a release is being prepared',
      instructions:
        'Read the commits since the last tag and write the release notes in plain words, grouped by what changed for the user.',
      addedBy: lin,
    },
    {
      id: 'review-sql-migration',
      projectId: 'billing-service',
      name: 'review-sql-migration',
      description: 'When a migration file is added or changed',
      instructions:
        'Check that the migration can be rolled back, that it locks no large table and that it has a test.',
      addedBy: ada,
    },
  ],
  linkRequests: [
    {
      id: 'posthog-sign-in',
      sessionId: 'invoice-export-retries',
      serverId: 'billing-posthog',
    },
  ],
  tools: [
    { id: 'gitGithub', signedIn: true },
    { id: 'gitAzure', signedIn: false },
    { id: 'gh', signedIn: true },
    { id: 'az', signedIn: false },
    { id: 'gcloud', signedIn: false },
  ],
  projectFiles: {
    'billing-service': [
      {
        id: 'api',
        name: 'api',
        size: null,
        changedAt: minutesAgo(0),
        children: [
          {
            id: 'api-internal',
            name: 'internal',
            size: null,
            changedAt: minutesAgo(0),
            children: [
              sniffedFile('api-invoice', 'invoice.go', invoiceSource, 0),
            ],
          },
          sniffedFile('api-makefile', 'Makefile', makefileSource, 6 * day),
          sniffedFile('api-gomod', 'go.mod', goModSource, 9 * day),
        ],
      },
      {
        id: 'web',
        name: 'web',
        size: null,
        changedAt: minutesAgo(12),
        children: [
          sniffedFile('web-package', 'package.json', webPackageSource, 2 * day),
        ],
      },
      {
        id: 'quick',
        name: 'quicksession-20261203101544',
        size: null,
        changedAt: minutesAgo(2 * hour),
        children: [],
      },
      sampleFile('readme', 'README.md', readmeFile, 3 * day),
      sampleFile(
        'pricing-review',
        'pricing-review-2027.pdf',
        pricingReviewFile,
        4 * hour,
      ),
      sampleFile(
        'invoices-page',
        'invoices-per-month.html',
        invoicesPageFile,
        26 * hour,
      ),
      publishedFile(
        'pricing-proposal',
        'pricing-proposal-2027.docx',
        '36 KB',
        pricingProposalAddress,
        3 * hour,
      ),
      publishedFile(
        'invoices-book',
        'invoices-2026.xlsx',
        '7.5 KB',
        invoicesBookAddress,
        6 * hour,
      ),
      publishedFile(
        'billing-review',
        'billing-review.pptx',
        '30 KB',
        billingReviewAddress,
        2 * day,
      ),
      sniffedFile('compose', 'compose.yaml', composeSource, 5 * day),
      sniffedFile('api-log', 'api.log', apiLogSource, 5),
      sniffedFile('sample', 'export-sample.csv', exportSampleSource, day),
      sniffedFile('archive', 'invoices-2025.tar.gz', archiveSample, 30 * day),
    ],
  },
  homeFiles: [
    {
      id: 'config',
      name: '.config',
      size: null,
      changedAt: minutesAgo(2 * day),
      children: [
        {
          id: 'config-gh',
          name: 'gh',
          size: null,
          changedAt: minutesAgo(2 * day),
          children: [],
        },
      ],
    },
    sampleFile('notes', 'notes.md', notesFile, 5 * hour),
  ],
}
