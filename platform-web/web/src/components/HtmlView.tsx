import { DataState } from '@/components/DataState'
import { useBlobText } from '@/hooks/useBlobText'

interface HtmlViewProps {
  file: Blob
  title: string
}

export function HtmlView({ file, title }: HtmlViewProps) {
  const html = useBlobText(file)
  return (
    <DataState
      loading={html.status === 'loading'}
      error={html.status === 'failed'}
    >
      {html.status === 'ready' && (
        <iframe
          title={title}
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          srcDoc={html.value}
          className="h-[70svh] min-h-80 w-full rounded-edge border border-line"
        />
      )}
    </DataState>
  )
}
