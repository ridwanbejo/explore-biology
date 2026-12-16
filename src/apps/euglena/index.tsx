import { Explorer } from '../../engine/Explorer'
import { euglenaConfig } from './config'
import { Euglena } from './Euglena'

/** Sub-app entry: loaded lazily from the gallery when the user opens it. */
export default function EuglenaApp() {
  return (
    <Explorer config={euglenaConfig}>
      <Euglena />
    </Explorer>
  )
}
