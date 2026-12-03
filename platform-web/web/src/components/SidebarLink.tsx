import { createLink, type LinkComponent } from '@tanstack/react-router'

import { SidebarAnchor } from '@/components/SidebarAnchor'

const CreatedSidebarLink = createLink(SidebarAnchor)

export const SidebarLink: LinkComponent<typeof SidebarAnchor> = (props) => (
  <CreatedSidebarLink {...props} />
)
