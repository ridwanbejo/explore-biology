import { Explorer } from '../../engine/Explorer'
import { Amoeba } from './Amoeba'
import { amoebaConfig } from './config'

/** Sub-app entry: loaded lazily from the gallery when the user opens it. */
export default function AmoebaApp() {
  return (
    <Explorer config={amoebaConfig}>
      <Amoeba />
    </Explorer>
  )
}
