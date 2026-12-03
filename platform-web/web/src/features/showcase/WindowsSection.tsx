import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Cluster } from '@/components/Cluster'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { Modal } from '@/components/Modal'
import { Panel } from '@/components/Panel'
import { SelectField } from '@/components/SelectField'
import { TextField } from '@/components/TextField'
import { Button } from '@/components/ui/button'
import {
  defaultAccount,
  sampleAccounts,
  sampleSessions,
} from '@/features/showcase/data'
import { useNotify } from '@/hooks/useNotify'

export function WindowsSection() {
  const { t } = useTranslation()
  const notify = useNotify()
  const [windowOpen, setWindowOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [account, setAccount] = useState(defaultAccount)
  return (
    <Panel
      title={t('showcase.windows.title')}
      description={t('showcase.windows.description')}
    >
      <Cluster>
        <Button variant="primary" onClick={() => setWindowOpen(true)}>
          {t('showcase.windows.open')}
        </Button>
        <Button variant="danger" onClick={() => setConfirmOpen(true)}>
          {t('showcase.windows.confirm')}
        </Button>
        <Button onClick={() => notify(t('showcase.windows.noticeText'))}>
          {t('showcase.windows.notice')}
        </Button>
      </Cluster>
      <Modal
        open={windowOpen}
        onOpenChange={setWindowOpen}
        title={t('showcase.windows.windowTitle')}
        description={t('showcase.windows.windowText')}
        footnote={t('showcase.windows.footnote')}
        footer={
          <>
            <Button variant="ghost" onClick={() => setWindowOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setWindowOpen(false)
                notify(t('showcase.windows.created'))
              }}
            >
              {t('showcase.windows.create')}
            </Button>
          </>
        }
      >
        <TextField
          id="showcase-window-name"
          label={t('showcase.forms.name')}
          placeholder={sampleSessions[0]?.name}
        />
        <SelectField
          id="showcase-window-account"
          label={t('showcase.forms.account')}
          options={sampleAccounts}
          value={account}
          onValueChange={setAccount}
        />
      </Modal>
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={t('showcase.windows.deleteTitle')}
        text={t('showcase.windows.deleteText')}
        confirm={t('showcase.windows.deleteConfirm')}
        onConfirm={() => notify(t('showcase.windows.deleted'))}
      />
    </Panel>
  )
}
