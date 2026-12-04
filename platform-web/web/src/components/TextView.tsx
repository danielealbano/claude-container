import { Scissors } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { CodeView } from '@/components/CodeView'
import { DataState } from '@/components/DataState'
import { Notice } from '@/components/Notice'
import { useTextHead } from '@/hooks/useTextHead'
import { formatBytes } from '@/lib/format'
import { textLimit } from '@/lib/textSniff'

interface TextViewProps {
  file: Blob
  name: string
}

export function TextView({ file, name }: TextViewProps) {
  const { t } = useTranslation()
  const text = useTextHead(file)
  return (
    <DataState
      loading={text.status === 'loading'}
      error={text.status === 'failed'}
    >
      {text.status === 'ready' && (
        <div className="flex flex-col gap-3">
          {file.size > textLimit && (
            <Notice icon={Scissors}>
              {t('fileView.cut', {
                shown: formatBytes(textLimit),
                size: formatBytes(file.size),
              })}
            </Notice>
          )}
          <CodeView text={text.value} name={name} />
        </div>
      )}
    </DataState>
  )
}
