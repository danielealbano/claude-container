import { Toast } from '@base-ui/react/toast'

export function useNotify() {
  const manager = Toast.useToastManager()
  return (message: string) => {
    manager.add({ title: message })
  }
}
