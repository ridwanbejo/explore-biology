import { Explorer } from '../../engine/Explorer'
import { Cell } from './Cell'
import { humanCellConfig } from './config'

/** Sub-app entry: loaded lazily from the gallery when the user opens it. */
export default function HumanCellApp() {
  return (
    <Explorer config={humanCellConfig}>
      <Cell />
    </Explorer>
  )
}
