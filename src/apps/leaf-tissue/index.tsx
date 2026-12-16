import { Explorer } from '../../engine/Explorer'
import { leafTissueConfig } from './config'
import { LeafTissue } from './LeafTissue'

/** Sub-app entry: loaded lazily from the gallery when the user opens it. */
export default function LeafTissueApp() {
  return (
    <Explorer config={leafTissueConfig}>
      <LeafTissue />
    </Explorer>
  )
}
