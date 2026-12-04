import Markdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { DataState } from '@/components/DataState'
import { MarkdownAnchor } from '@/components/MarkdownAnchor'
import { MarkdownImage } from '@/components/MarkdownImage'
import { MarkdownPre } from '@/components/MarkdownPre'
import { useBlobText } from '@/hooks/useBlobText'
import { reachableAddress } from '@/lib/markdown'
import { cn } from '@/lib/utils'

const plugins = [remarkGfm]
const components: Components = {
  a: MarkdownAnchor,
  img: MarkdownImage,
  pre: MarkdownPre,
}

const prose = cn(
  'flex min-w-0 flex-col gap-3 text-body break-words text-ink',
  '[&_h1]:text-title [&_h1]:font-semibold [&_h1]:text-balance',
  '[&_h2]:mt-2 [&_h2]:border-b [&_h2]:border-line [&_h2]:pb-1 [&_h2]:text-heading [&_h2]:font-semibold',
  '[&_h3]:mt-1 [&_h3]:font-semibold [&_h4]:font-medium [&_h5]:font-medium [&_h6]:font-medium',
  '[&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:my-1',
  '[&_.contains-task-list]:list-none [&_.contains-task-list]:pl-0 [&_li>input]:mr-2',
  '[&_blockquote]:border-l-2 [&_blockquote]:border-line-strong [&_blockquote]:pl-3 [&_blockquote]:text-ink-2',
  '[&_code]:rounded-edge [&_code]:bg-raised [&_code]:px-1',
  '[&_pre]:overflow-x-auto [&_pre]:rounded-edge [&_pre]:border [&_pre]:border-line [&_pre]:bg-field [&_pre]:p-3 [&_pre]:text-small',
  '[&_pre_code]:bg-transparent [&_pre_code]:p-0',
  '[&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:text-small',
  '[&_th]:border [&_th]:border-line [&_th]:bg-raised [&_th]:px-2 [&_th]:py-1 [&_th]:text-left [&_th]:font-medium',
  '[&_td]:border [&_td]:border-line [&_td]:px-2 [&_td]:py-1 [&_td]:align-top',
  '[&_hr]:border-line',
)

interface MarkdownViewProps {
  file: Blob
}

export function MarkdownView({ file }: MarkdownViewProps) {
  const text = useBlobText(file)
  return (
    <DataState
      loading={text.status === 'loading'}
      error={text.status === 'failed'}
    >
      {text.status === 'ready' && (
        <div className={prose}>
          <Markdown
            skipHtml
            remarkPlugins={plugins}
            components={components}
            urlTransform={reachableAddress}
          >
            {text.value}
          </Markdown>
        </div>
      )}
    </DataState>
  )
}
