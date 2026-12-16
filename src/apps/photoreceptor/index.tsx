import { Explorer } from '../../engine/Explorer'
import { photoreceptorConfig } from './config'
import { Photoreceptor } from './Photoreceptor'

/** Sub-app entry: loaded lazily from the gallery when the user opens it. */
export default function PhotoreceptorApp() {
  return (
    <Explorer config={photoreceptorConfig}>
      <Photoreceptor />
    </Explorer>
  )
}
