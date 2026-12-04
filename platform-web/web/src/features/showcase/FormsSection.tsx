import { FolderUp, Upload as UploadIcon } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ChoiceCards } from '@/components/ChoiceCards'
import { Cluster } from '@/components/Cluster'
import { FileDrop } from '@/components/FileDrop'
import { IconField } from '@/components/IconField'
import { Panel } from '@/components/Panel'
import { SelectField } from '@/components/SelectField'
import { SwitchField } from '@/components/SwitchField'
import { TextAreaField } from '@/components/TextAreaField'
import { TextField } from '@/components/TextField'
import { UploadButton } from '@/components/UploadButton'
import {
  defaultAccount,
  sampleAccounts,
  sampleSessions,
} from '@/features/showcase/data'
import { useNotify } from '@/hooks/useNotify'
import { defaultIcon } from '@/lib/iconSet'
import { canPickFolders, type Upload } from '@/lib/uploads'

export function FormsSection() {
  const { t } = useTranslation()
  const notify = useNotify()
  const [address, setAddress] = useState('http://mcp.example.com')
  const [account, setAccount] = useState(defaultAccount)
  const [remind, setRemind] = useState(true)
  const [icon, setIcon] = useState(defaultIcon)
  const [kind, setKind] = useState<'remote' | 'local'>('remote')
  const uploaded = (uploads: Upload[]) =>
    notify(t('showcase.forms.uploaded', { count: uploads.length }))
  return (
    <Panel title={t('showcase.forms.title')}>
      <TextField
        id="showcase-name"
        label={t('showcase.forms.name')}
        placeholder={sampleSessions[0]?.name}
      />
      <TextField
        id="showcase-folder"
        label={t('showcase.forms.folder')}
        hint={t('showcase.forms.folderHint')}
        defaultValue={sampleSessions[0]?.folder}
        mono
      />
      <TextField
        id="showcase-address"
        label={t('showcase.forms.address')}
        value={address}
        onChange={(event) => setAddress(event.target.value)}
        error={
          address.startsWith('https://')
            ? undefined
            : t('showcase.forms.addressError')
        }
      />
      <SelectField
        id="showcase-account"
        label={t('showcase.forms.account')}
        options={sampleAccounts}
        value={account}
        onValueChange={setAccount}
      />
      <IconField
        id="showcase-icon"
        label={t('showcase.forms.icon')}
        value={icon}
        onValueChange={setIcon}
      />
      <TextAreaField
        id="showcase-instructions"
        label={t('showcase.forms.instructions')}
      />
      <SwitchField
        label={t('showcase.forms.remind')}
        description={t('showcase.forms.remindDescription')}
        checked={remind}
        onCheckedChange={setRemind}
      />
      <ChoiceCards
        legend={t('showcase.forms.kind')}
        value={kind}
        onValueChange={setKind}
        choices={[
          {
            value: 'remote',
            label: t('showcase.forms.remote'),
            description: t('showcase.forms.remoteDescription'),
          },
          {
            value: 'local',
            label: t('showcase.forms.local'),
            description: t('showcase.forms.localDescription'),
          },
        ]}
      />
      <FileDrop
        onUploads={uploaded}
        onError={() => notify(t('showcase.forms.uploadFailed'))}
      >
        <Cluster gap="sm">
          <UploadButton
            variant="primary"
            icon={UploadIcon}
            label={t('showcase.forms.upload')}
            onUploads={uploaded}
          />
          {canPickFolders && (
            <UploadButton
              icon={FolderUp}
              label={t('showcase.forms.uploadFolder')}
              folders
              compact
              onUploads={uploaded}
            />
          )}
        </Cluster>
      </FileDrop>
    </Panel>
  )
}
