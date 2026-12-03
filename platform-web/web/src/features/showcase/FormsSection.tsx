import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ChoiceCards } from '@/components/ChoiceCards'
import { DropZone } from '@/components/DropZone'
import { Panel } from '@/components/Panel'
import { SelectField } from '@/components/SelectField'
import { SwitchField } from '@/components/SwitchField'
import { TextAreaField } from '@/components/TextAreaField'
import { TextField } from '@/components/TextField'
import {
  defaultAccount,
  sampleAccounts,
  sampleSessions,
} from '@/features/showcase/data'
import { useNotify } from '@/hooks/useNotify'

export function FormsSection() {
  const { t } = useTranslation()
  const notify = useNotify()
  const [address, setAddress] = useState('http://mcp.example.com')
  const [account, setAccount] = useState(defaultAccount)
  const [remind, setRemind] = useState(true)
  const [kind, setKind] = useState<'remote' | 'local'>('remote')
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
      <DropZone
        label={t('showcase.forms.drop')}
        onFiles={(files) =>
          notify(t('showcase.windows.uploaded', { count: files.length }))
        }
      />
    </Panel>
  )
}
