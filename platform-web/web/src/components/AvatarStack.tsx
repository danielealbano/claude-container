interface AvatarStackProps {
  label: string
  names: string[]
}

export function AvatarStack({ label, names }: AvatarStackProps) {
  return (
    <ul aria-label={label} className="flex gap-1">
      {names.map((name) => (
        <li
          key={name}
          title={name}
          className="grid size-8 place-items-center rounded-edge bg-ink text-small font-medium text-ground uppercase"
        >
          <span aria-hidden="true">{name.slice(0, 1)}</span>
          <span className="sr-only">{name}</span>
        </li>
      ))}
    </ul>
  )
}
