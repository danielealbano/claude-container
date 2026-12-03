import { createLink, type LinkComponent } from '@tanstack/react-router'

import { TabAnchor } from '@/components/TabAnchor'

const CreatedTabLink = createLink(TabAnchor)

export const TabLink: LinkComponent<typeof TabAnchor> = (props) => (
  <CreatedTabLink
    activeOptions={{ exact: true, includeSearch: false }}
    {...props}
  />
)
