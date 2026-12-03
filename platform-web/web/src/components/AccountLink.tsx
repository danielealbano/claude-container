import { createLink, type LinkComponent } from '@tanstack/react-router'

import { AccountAnchor } from '@/components/AccountAnchor'

const CreatedAccountLink = createLink(AccountAnchor)

export const AccountLink: LinkComponent<typeof AccountAnchor> = (props) => (
  <CreatedAccountLink {...props} />
)
