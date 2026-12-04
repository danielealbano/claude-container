import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Icon } from '@/components/Icon'
import { SearchField } from '@/components/SearchField'
import { SegmentedControl } from '@/components/SegmentedControl'
import { Text } from '@/components/Text'
import { ToggleGroup, ToggleTile } from '@/components/ui/toggle'
import {
  iconChoices,
  iconGroupOf,
  iconGroups,
  type IconId,
} from '@/lib/iconSet'
import { matchesTerms, searchTerms } from '@/lib/search'

interface IconPickerProps {
  value: IconId
  onValueChange: (value: IconId) => void
}

export function IconPicker({ value, onValueChange }: IconPickerProps) {
  const { t } = useTranslation()
  const searchId = useId()
  const [query, setQuery] = useState('')
  const [groupId, setGroupId] = useState(() => iconGroupOf(value))
  const terms = searchTerms(query)
  const searching = terms.length > 0
  const group = iconGroups.find((entry) => entry.id === groupId)
  const shown = searching
    ? iconChoices.filter((choice) =>
        matchesTerms(
          terms,
          `${t(`icons.names.${choice.id}`)} ${t(`icons.words.${choice.id}`)}`,
        ),
      )
    : (group?.icons ?? [])
  return (
    <div className="flex flex-col gap-3">
      <SearchField
        id={searchId}
        label={t('icons.search')}
        clearLabel={t('icons.clear')}
        value={query}
        onValueChange={setQuery}
        onEnter={() => {
          const first = shown[0]
          if (searching && first) onValueChange(first.id)
        }}
      />
      {!searching && (
        <SegmentedControl
          iconsOnly
          label={t('icons.group')}
          value={groupId}
          onValueChange={setGroupId}
          segments={iconGroups.map((entry) => ({
            value: entry.id,
            label: t(`icons.groups.${entry.id}`),
            icon: entry.icon,
          }))}
        />
      )}
      {shown.length > 0 ? (
        <ToggleGroup
          aria-label={t('icons.label')}
          value={[value]}
          onValueChange={(next) => onValueChange(next[0] ?? value)}
          className="grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-1"
        >
          {shown.map((choice) => (
            <ToggleTile
              key={choice.id}
              value={choice.id}
              aria-label={t(`icons.names.${choice.id}`)}
              title={t(`icons.names.${choice.id}`)}
            >
              <Icon icon={choice.icon} size="lg" />
            </ToggleTile>
          ))}
        </ToggleGroup>
      ) : (
        <Text>{t('icons.none')}</Text>
      )}
    </div>
  )
}
