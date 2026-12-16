import type { ThreeElements } from '@react-three/fiber'
import { Selectable } from '../../engine/Selectable'
import { Golgi, Mitochondria, Neurofilaments, NisslBodies } from './organelles'
import { Axon, AxonHillock, AxonTerminals, DendriticSpines, Dendrites, MyelinSheaths, NodesOfRanvier, Nucleolus, Nucleus, Soma, SynapticVesicles } from './parts'

/** A multipolar neuron: dendrites on the left, cell body in the middle, myelinated axon running right. */
export function Neuron(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <Selectable id="soma">
        <Soma />
      </Selectable>
      <Selectable id="nucleus">
        <Nucleus />
      </Selectable>
      <Selectable id="nucleolus">
        <Nucleolus />
      </Selectable>
      <Selectable id="nissl">
        <NisslBodies />
      </Selectable>
      <Selectable id="mitochondrion">
        <Mitochondria />
      </Selectable>
      <Selectable id="golgi">
        <Golgi />
      </Selectable>
      <Selectable id="neurofilament">
        <Neurofilaments />
      </Selectable>

      <Selectable id="dendrite">
        <Dendrites />
      </Selectable>
      <Selectable id="dendriticSpine">
        <DendriticSpines />
      </Selectable>

      <Selectable id="axonHillock">
        <AxonHillock />
      </Selectable>
      <Selectable id="axon">
        <Axon />
      </Selectable>
      <Selectable id="myelin">
        <MyelinSheaths />
      </Selectable>
      <Selectable id="nodeOfRanvier">
        <NodesOfRanvier />
      </Selectable>
      <Selectable id="axonTerminal">
        <AxonTerminals />
      </Selectable>
      <Selectable id="synapticVesicle">
        <SynapticVesicles />
      </Selectable>
    </group>
  )
}
