import { CodeView } from '@/components/CodeView'
import { DataState } from '@/components/DataState'
import { useBlobText } from '@/hooks/useBlobText'

interface TextViewProps {
  file: Blob
  name: string
}

export function TextView({ file, name }: TextViewProps) {
  const text = useBlobText(file)
  return (
    <DataState
      loading={text.status === 'loading'}
      error={text.status === 'failed'}
    >
      {text.status === 'ready' && <CodeView text={text.value} name={name} />}
    </DataState>
  )
}
