import { z } from 'zod'

export const mcpServerSchema = z
  .object({
    name: z.string().trim().min(1),
    kind: z.enum(['remote', 'command']),
    auth: z.enum(['oauth', 'token']),
    address: z.string().trim(),
    command: z.string().trim(),
  })
  .superRefine((values, context) => {
    if (values.kind === 'remote' && !/^https?:\/\/\S+$/.test(values.address)) {
      context.addIssue({ code: 'custom', path: ['address'] })
    }
    if (values.kind === 'command' && !values.command) {
      context.addIssue({ code: 'custom', path: ['command'] })
    }
  })
