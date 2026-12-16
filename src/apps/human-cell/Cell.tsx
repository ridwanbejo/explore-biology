import type { ThreeElements } from '@react-three/fiber'
import { CENTROSOME_POSITION, GOLGI_POSITION, NUCLEOLUS_POSITION, NUCLEUS_CENTER, VACUOLE_POSITION } from './data/layout'
import {
  Centrosome,
  Chromatin,
  Cytoplasm,
  GolgiApparatus,
  GolgiVesicles,
  IntermediateFilaments,
  Lysosomes,
  Microfilaments,
  Microtubules,
  Mitochondria,
  Nucleolus,
  Nucleus,
  Peroxisomes,
  PlasmaMembrane,
  Ribosomes,
  RoughER,
  SecretoryVesicles,
  SmoothER,
  Vacuole,
} from './organelles'
import { Selectable } from '../../engine/Selectable'

/**
 * The complete human cell, assembled from the organelle assets and laid out after the
 * reference diagram. Each organelle type is wrapped in <Selectable> for hover, selection
 * and isolate. The root is named "cell-root" for GLB export.
 */
export function Cell(props: ThreeElements['group']) {
  return (
    <group name="cell-root" {...props}>
      <Selectable id="plasmaMembrane">
        <PlasmaMembrane />
      </Selectable>
      <Selectable id="cytoplasm">
        <Cytoplasm />
      </Selectable>

      <Selectable id="nucleus">
        <Nucleus position={NUCLEUS_CENTER} />
      </Selectable>
      <Selectable id="nucleolus">
        <Nucleolus position={NUCLEOLUS_POSITION} />
      </Selectable>
      <Selectable id="chromatin">
        <Chromatin position={NUCLEUS_CENTER} />
      </Selectable>

      <Selectable id="roughER">
        <RoughER />
      </Selectable>
      <Selectable id="ribosomes">
        <Ribosomes />
      </Selectable>
      <Selectable id="smoothER">
        <SmoothER />
      </Selectable>
      <Selectable id="golgi">
        <GolgiApparatus position={GOLGI_POSITION} rotation={[0.15, 0.25, 0]} />
      </Selectable>
      <Selectable id="golgiVesicle">
        <GolgiVesicles />
      </Selectable>
      <Selectable id="secretoryVesicle">
        <SecretoryVesicles />
      </Selectable>

      <Selectable id="mitochondria">
        <Mitochondria />
      </Selectable>
      <Selectable id="lysosome">
        <Lysosomes />
      </Selectable>
      <Selectable id="peroxisome">
        <Peroxisomes />
      </Selectable>
      <Selectable id="vacuole">
        <Vacuole position={VACUOLE_POSITION} />
      </Selectable>

      <Selectable id="centrosome">
        <Centrosome position={CENTROSOME_POSITION} />
      </Selectable>
      <Selectable id="microtubule">
        <Microtubules />
      </Selectable>
      <Selectable id="microfilament">
        <Microfilaments />
      </Selectable>
      <Selectable id="intermediateFilament">
        <IntermediateFilaments />
      </Selectable>
    </group>
  )
}
