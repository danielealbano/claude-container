import type { FormEventHandler, ReactNode } from 'react'

interface FormProps {
  id?: string
  onSubmit: FormEventHandler<HTMLFormElement>
  children: ReactNode
}

export function Form({ id, onSubmit, children }: FormProps) {
  return (
    <form
      id={id}
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-5"
    >
      {children}
    </form>
  )
}
