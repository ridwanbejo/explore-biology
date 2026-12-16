import type { ThreeElements } from '@react-three/fiber'
import { Selectable } from '../../engine/Selectable'
import { GolgiApparatus } from '../human-cell/organelles/GolgiApparatus'
import { Mitochondrion } from '../human-cell/organelles/Mitochondrion'
import { Peroxisome } from '../human-cell/organelles/Peroxisome'
import { GOLGI, MITOCHONDRIA, PEROXISOMES } from './data/layout'
import { CellWall, Cytoplasm, PlasmaMembrane, Plasmodesmata } from './parts/Envelope'
import { Cytoskeleton } from './parts/Fibres'
import { NuclearEnvelope, NuclearPores, Nucleolus, Nucleoplasm } from './parts/Nucleus'
import { Chloroplasts, StarchGrains, Thylakoids } from './parts/Plastids'
import { GolgiVesicles, RoughER, Ribosomes, SmallVesicles, SmoothER } from './parts/Secretory'
import { Tonoplast, VacuoleSap } from './parts/Vacuole'

/**
 * The plant cell, assembled from its parts and laid out after the labelled diagram.
 * Each labelled structure is wrapped in <Selectable> with the id used in data/parts.ts.
 * Sub-structures use `groups` so that selecting the parent (chloroplast, vacuole, nucleus) lights them up too.
 */
export function PlantCell(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <Selectable id="cytoplasm">
        <Cytoplasm />
      </Selectable>
      <Selectable id="cellWall">
        <CellWall />
      </Selectable>
      <Selectable id="plasmaMembrane">
        <PlasmaMembrane />
      </Selectable>
      <Selectable id="plasmodesmata">
        <Plasmodesmata />
      </Selectable>

      <Selectable id="chloroplast">
        <Chloroplasts />
      </Selectable>
      <Selectable id="thylakoids" groups={['chloroplast']}>
        <Thylakoids />
      </Selectable>
      <Selectable id="starchGrain" groups={['chloroplast']}>
        <StarchGrains />
      </Selectable>
      <Selectable id="mitochondrion">
        <group>
          {MITOCHONDRIA.map((m, i) => (
            <Mitochondrion key={i} position={m.position} axisDeg={m.axisDeg} tiltDeg={m.tiltDeg} />
          ))}
        </group>
      </Selectable>

      <Selectable id="vacuole">
        <VacuoleSap />
      </Selectable>
      <Selectable id="tonoplast" groups={['vacuole']}>
        <Tonoplast />
      </Selectable>
      <Selectable id="peroxisome">
        <group>
          {PEROXISOMES.map((p, i) => (
            <Peroxisome key={i} position={p.position} radius={p.radius} />
          ))}
        </group>
      </Selectable>

      <Selectable id="nucleus">
        <Nucleoplasm />
      </Selectable>
      <Selectable id="nuclearEnvelope" groups={['nucleus']}>
        <NuclearEnvelope />
      </Selectable>
      <Selectable id="nuclearPore" groups={['nucleus']}>
        <NuclearPores />
      </Selectable>
      <Selectable id="nucleolus" groups={['nucleus']}>
        <Nucleolus />
      </Selectable>

      <Selectable id="roughER">
        <RoughER />
      </Selectable>
      <Selectable id="smoothER">
        <SmoothER />
      </Selectable>
      <Selectable id="ribosomes">
        <Ribosomes />
      </Selectable>
      <Selectable id="golgiBody">
        <GolgiApparatus position={GOLGI.position} scale={GOLGI.scale} />
      </Selectable>
      <Selectable id="golgiVesicles">
        <GolgiVesicles />
      </Selectable>
      <Selectable id="smallVesicles">
        <SmallVesicles />
      </Selectable>

      <Selectable id="cytoskeleton">
        <Cytoskeleton />
      </Selectable>
    </group>
  )
}
