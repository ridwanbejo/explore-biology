import type { ThreeElements } from '@react-three/fiber'
import { Selectable } from '../../engine/Selectable'
import { ContractileVacuole, Eyespot, FeedingApparatus, FlagellarPocket, VentralRoot } from './parts/Anterior'
import { Cytoplasm, MuciferousBodies, Pellicle } from './parts/Body'
import { Axoneme, DorsalFlagellum, Mastigonemes, ParaflagellarRod, ParaxialSwelling, VentralFlagellum } from './parts/Flagella'
import { EndoplasmicReticulum, Golgi, Lysosome, Nucleolus, Nucleus, Phagosome } from './parts/Interior'
import { Mitochondrion, Paramylon, PlastidMembranes, Pyrenoid, Thylakoids } from './parts/Plastids'

/**
 * The euglenid cell, assembled from its parts and laid out after the general euglenid
 * body-plan diagram. Each labelled structure is wrapped in <Selectable> with the id used in
 * data/parts.ts. The cytoplasm is unlabelled in the diagram, so it is not selectable.
 */
export function Euglena(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <Cytoplasm />
      <Selectable id="pellicle">
        <Pellicle />
      </Selectable>
      <Selectable id="muciferousBodies">
        <MuciferousBodies />
      </Selectable>

      <Selectable id="dorsalFlagellum">
        <DorsalFlagellum />
      </Selectable>
      <Selectable id="axoneme">
        <Axoneme />
      </Selectable>
      <Selectable id="paraflagellarRod">
        <ParaflagellarRod />
      </Selectable>
      <Selectable id="mastigonemes">
        <Mastigonemes />
      </Selectable>
      <Selectable id="ventralFlagellum">
        <VentralFlagellum />
      </Selectable>
      <Selectable id="flagellarPocket">
        <FlagellarPocket />
      </Selectable>
      <Selectable id="ventralRoot">
        <VentralRoot />
      </Selectable>

      <Selectable id="paraxialSwelling">
        <ParaxialSwelling />
      </Selectable>
      <Selectable id="eyespot">
        <Eyespot />
      </Selectable>
      <Selectable id="contractileVacuole">
        <ContractileVacuole />
      </Selectable>

      <Selectable id="nucleus">
        <Nucleus />
      </Selectable>
      <Selectable id="nucleolus">
        <Nucleolus />
      </Selectable>

      <Selectable id="endoplasmicReticulum">
        <EndoplasmicReticulum />
      </Selectable>
      <Selectable id="golgi">
        <Golgi />
      </Selectable>
      <Selectable id="feedingApparatus">
        <FeedingApparatus />
      </Selectable>
      <Selectable id="phagosome">
        <Phagosome />
      </Selectable>
      <Selectable id="lysosome">
        <Lysosome />
      </Selectable>

      <Selectable id="plastidMembranes">
        <PlastidMembranes />
      </Selectable>
      <Selectable id="thylakoids">
        <Thylakoids />
      </Selectable>
      <Selectable id="pyrenoid">
        <Pyrenoid />
      </Selectable>
      <Selectable id="paramylon">
        <Paramylon />
      </Selectable>
      <Selectable id="mitochondrion">
        <Mitochondrion />
      </Selectable>
    </group>
  )
}
