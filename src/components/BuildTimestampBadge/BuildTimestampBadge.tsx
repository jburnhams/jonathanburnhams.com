import { getBuildTimestamp } from '../../utils/getBuildTimestamp'
import { formatTimestamp } from '../../utils/hydrateBuildTimestampBadges'

/**
 * When the site was last built, in the visitor's own time zone. Formatted here, in render: the
 * hydrateBuildTimestampBadges() call in main.tsx runs before React has put the badge in the page,
 * so on the live site the badge kept its "unavailable" fallback for good.
 */
function BuildTimestampBadge() {
  const timestamp = getBuildTimestamp()
  return (
    <p className="type-caption text-ink-muted md:text-end" data-build-timestamp={timestamp}>
      {formatTimestamp(timestamp) ?? 'Build timestamp unavailable'}
    </p>
  )
}

export default BuildTimestampBadge
