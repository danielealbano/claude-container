interface AvatarProps {
  name: string
}

export function Avatar({ name }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className="grid size-9 shrink-0 place-items-center rounded-edge bg-ink text-small font-medium text-ground uppercase"
    >
      {name.slice(0, 1)}
    </span>
  )
}
