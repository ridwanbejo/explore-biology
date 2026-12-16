import { Explorer } from '../../engine/Explorer'
import { parameciumConfig } from './config'
import { Paramecium } from './Paramecium'

/** Sub-app entry: loaded lazily from the gallery when the user opens it. */
export default function ParameciumApp() {
  return (
    <Explorer config={parameciumConfig}>
      <Paramecium />
    </Explorer>
  )
}
