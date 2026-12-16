import { Explorer } from '../../engine/Explorer'
import { plantCellConfig } from './config'
import { PlantCell } from './PlantCell'

/** Sub-app entry: loaded lazily from the gallery when the user opens it. */
export default function PlantCellApp() {
  return (
    <Explorer config={plantCellConfig}>
      <PlantCell />
    </Explorer>
  )
}
