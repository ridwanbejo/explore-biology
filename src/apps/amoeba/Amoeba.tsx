import type { ThreeElements } from '@react-three/fiber'
import { Selectable } from '../../engine/Selectable'
import { Ectoplasm, Endoplasm, Membrane, PseudopodSkin } from './parts/Body'
import { ContractileVacuole, FoodVacuoles, Nucleus } from './parts/Inner'

/**
 * The amoeba cell, laid out after the labelled diagram.
 * Each of the 7 labelled structures is wrapped in <Selectable> with the id used in data/parts.ts.
 * The outer skin is split in two so both "Cell membrane" (body) and "Pseudopod" (lobes) can be
 * picked from outside; selecting the membrane lights up the lobes' skin too.
 */
export function Amoeba(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <Selectable id="endoplasm">
        <Endoplasm />
      </Selectable>
      <Selectable id="ectoplasm">
        <Ectoplasm />
      </Selectable>
      <Selectable id="membrane">
        <Membrane />
      </Selectable>
      <Selectable id="pseudopod" groups={['membrane']}>
        <PseudopodSkin />
      </Selectable>

      <Selectable id="nucleus">
        <Nucleus />
      </Selectable>
      <Selectable id="contractileVacuole">
        <ContractileVacuole />
      </Selectable>
      <Selectable id="foodVacuole">
        <FoodVacuoles />
      </Selectable>
    </group>
  )
}
