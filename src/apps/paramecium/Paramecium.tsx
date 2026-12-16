import type { ThreeElements } from '@react-three/fiber'
import { Selectable } from '../../engine/Selectable'
import { Macronucleus, Micronucleus, ContractileVacuoles, RadiatingCanals } from './parts/Inner'
import { AnalPore, BuccalOverture, Cytostome, FoodVacuoles, OralGroove } from './parts/Oral'
import { Cilia, Cytoplasm, Pellicle } from './parts/Surface'

/**
 * The Paramecium cell, assembled from its parts and laid out after the labelled diagram.
 * Each of the 12 labelled structures is wrapped in <Selectable> with the id used in data/parts.ts.
 */
export function Paramecium(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <Selectable id="cytoplasm">
        <Cytoplasm />
      </Selectable>
      <Selectable id="pellicle">
        <Pellicle />
      </Selectable>
      <Selectable id="cilia">
        <Cilia />
      </Selectable>

      <Selectable id="oralGroove">
        <OralGroove />
      </Selectable>
      <Selectable id="buccalOverture">
        <BuccalOverture />
      </Selectable>
      <Selectable id="cytostome">
        <Cytostome />
      </Selectable>
      <Selectable id="foodVacuoles">
        <FoodVacuoles />
      </Selectable>
      <Selectable id="analPore">
        <AnalPore />
      </Selectable>

      <Selectable id="contractileVacuole">
        <ContractileVacuoles />
      </Selectable>
      <Selectable id="radiatingCanals">
        <RadiatingCanals />
      </Selectable>

      <Selectable id="macronucleus">
        <Macronucleus />
      </Selectable>
      <Selectable id="micronucleus">
        <Micronucleus />
      </Selectable>
    </group>
  )
}
