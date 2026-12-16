import type { ThreeElements } from '@react-three/fiber'
import { Selectable } from '../../engine/Selectable'
import {
  Backdrop,
  BipolarCells,
  ConeDisks,
  ConeInnerSegment,
  ConeOuterSegment,
  ConeSoma,
  ConeTerminal,
  GanglionCells,
  IpRgc,
  LightArrow,
  Mitochondria,
  PigmentEpithelium,
  RetinalMosaic,
  RodCilium,
  RodDisks,
  RodInnerSegment,
  RodOuterSegment,
  RodSoma,
  RodTerminal,
} from './parts'

/**
 * A strip of retina after the textbook cross-section: light comes from below, the pigment
 * epithelium sits on top, and rods and cones stand in a row. Bipolar and ganglion cells sit below.
 */
export function Photoreceptor(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <Backdrop />
      <PigmentEpithelium />
      <Mitochondria />
      <BipolarCells />
      <GanglionCells />
      <LightArrow />

      <Selectable id="rodOuter">
        <RodOuterSegment />
      </Selectable>
      <Selectable id="rodDisks">
        <RodDisks />
      </Selectable>
      <Selectable id="rodCilium">
        <RodCilium />
      </Selectable>
      <Selectable id="rodInner">
        <RodInnerSegment />
      </Selectable>
      <Selectable id="rodSoma">
        <RodSoma />
      </Selectable>
      <Selectable id="rodTerminal">
        <RodTerminal />
      </Selectable>

      <Selectable id="coneOuter">
        <ConeOuterSegment />
      </Selectable>
      <Selectable id="coneDisks">
        <ConeDisks />
      </Selectable>
      <Selectable id="coneInner">
        <ConeInnerSegment />
      </Selectable>
      <Selectable id="coneSoma">
        <ConeSoma />
      </Selectable>
      <Selectable id="coneTerminal">
        <ConeTerminal />
      </Selectable>

      <Selectable id="iprgc">
        <IpRgc />
      </Selectable>
      <Selectable id="retinalMosaic">
        <RetinalMosaic />
      </Selectable>
    </group>
  )
}
