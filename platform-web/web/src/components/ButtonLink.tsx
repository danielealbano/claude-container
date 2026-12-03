import { createLink, type LinkComponent } from '@tanstack/react-router'

import { AnchorButton } from '@/components/AnchorButton'

const CreatedButtonLink = createLink(AnchorButton)

export const ButtonLink: LinkComponent<typeof AnchorButton> = (props) => (
  <CreatedButtonLink {...props} />
)
