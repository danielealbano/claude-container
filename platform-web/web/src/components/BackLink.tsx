import { createLink, type LinkComponent } from '@tanstack/react-router'

import { BackAnchor } from '@/components/BackAnchor'

const CreatedBackLink = createLink(BackAnchor)

export const BackLink: LinkComponent<typeof BackAnchor> = (props) => (
  <CreatedBackLink {...props} />
)
