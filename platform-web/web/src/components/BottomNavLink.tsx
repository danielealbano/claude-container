import { createLink, type LinkComponent } from '@tanstack/react-router'

import { BottomNavAnchor } from '@/components/BottomNavAnchor'

const CreatedBottomNavLink = createLink(BottomNavAnchor)

export const BottomNavLink: LinkComponent<typeof BottomNavAnchor> = (props) => (
  <CreatedBottomNavLink {...props} />
)
