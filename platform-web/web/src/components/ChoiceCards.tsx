import { type ReactNode, useId } from 'react'

import { Text } from '@/components/Text'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioMark } from '@/components/ui/radio'

export interface Choice<T extends string> {
  value: T
  label: string
  description?: string
  content?: ReactNode
}

interface ChoiceCardsProps<T extends string> {
  legend: string
  choices: Choice<T>[]
  value: T
  onValueChange: (value: T) => void
}

export function ChoiceCards<T extends string>({
  legend,
  choices,
  value,
  onValueChange,
}: ChoiceCardsProps<T>) {
  const legendId = useId()
  return (
    <div className="flex flex-col gap-2">
      <Label id={legendId}>{legend}</Label>
      <RadioGroup
        aria-labelledby={legendId}
        value={value}
        onValueChange={(next) => {
          const match = choices.find((choice) => choice.value === next)
          if (match) onValueChange(match.value)
        }}
        className="flex flex-col gap-2"
      >
        {choices.map((choice) => (
          <div
            key={choice.value}
            className="flex flex-col rounded-edge border border-ink-3 has-data-checked:border-line-strong has-data-checked:bg-raised"
          >
            <label className="flex cursor-pointer items-start gap-3 p-3">
              <RadioMark value={choice.value} />
              <span className="flex min-w-0 flex-col gap-0.5">
                <Text as="span" tone="default" weight="strong">
                  {choice.label}
                </Text>
                {choice.description && (
                  <Text as="span" size="small">
                    {choice.description}
                  </Text>
                )}
              </span>
            </label>
            {choice.value === value && choice.content && (
              <div className="flex flex-col gap-4 px-3 pb-3">
                {choice.content}
              </div>
            )}
          </div>
        ))}
      </RadioGroup>
    </div>
  )
}
