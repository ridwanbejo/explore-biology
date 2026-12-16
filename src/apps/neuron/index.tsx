import { Explorer } from '../../engine/Explorer'
import { neuronConfig } from './config'
import { Neuron } from './Neuron'

/** Sub-app entry: loaded lazily from the gallery when the user opens it. */
export default function NeuronApp() {
  return (
    <Explorer config={neuronConfig}>
      <Neuron />
    </Explorer>
  )
}
