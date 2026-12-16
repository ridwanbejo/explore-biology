import type { ThreeElements } from '@react-three/fiber'
import { Selectable } from '../../engine/Selectable'
import { LAYERS, Y } from './data/layout'
import { LayerChloroplasts, LayerCytoplasm, LayerNuclei, LayerVacuoles, LayerWalls } from './parts/Cells'
import { Bracket, Cuticle, GuardCells, StomaPore } from './parts/Structures'

const BRACKET_X = -7.6
const OUTER_BRACKET_X = -8.15

/**
 * The leaf block, assembled from its parts and laid out after the labelled cross-section.
 *
 * The cell structures (wall, cytoplasm, vacuole, nucleus, chloroplast) repeat across tissues, so they are
 * wrapped once per tissue with the same part id. `groups` lists the tissues each wrapper belongs to, so
 * selecting a tissue (for instance "Palisade mesophyll") lights up its cells. The coloured brackets on the
 * left edge, as in the diagram, are handles for selecting a whole tissue.
 */
export function LeafTissue(props: ThreeElements['group']) {
  const layers = LAYERS()
  return (
    <group {...props}>
      {layers.map((layer) => (
        <group key={layer.id}>
          <Selectable id="cellWall" groups={layer.groups}>
            <LayerWalls layer={layer} />
          </Selectable>
          <Selectable id="cytoplasm" groups={layer.groups}>
            <LayerCytoplasm layer={layer} />
          </Selectable>
          <Selectable id="vacuole" groups={layer.groups}>
            <LayerVacuoles layer={layer} />
          </Selectable>
          <Selectable id="nucleus" groups={layer.groups}>
            <LayerNuclei layer={layer} />
          </Selectable>
          {layer.chloroplasts.count > 0 && (
            <Selectable id="chloroplast" groups={layer.groups}>
              <LayerChloroplasts layer={layer} />
            </Selectable>
          )}
        </group>
      ))}

      <Selectable id="guardCell" groups={['lowerEpidermis', 'stoma']}>
        <GuardCells />
      </Selectable>
      <Selectable id="stoma" groups={['lowerEpidermis']}>
        <StomaPore />
      </Selectable>
      <Selectable id="cuticle">
        <Cuticle />
      </Selectable>

      <Selectable id="upperEpidermis">
        <Bracket range={Y.upperEpidermis} x={BRACKET_X} color="#7fb86a" />
      </Selectable>
      <Selectable id="palisade">
        <Bracket range={Y.palisade} x={BRACKET_X} color="#3f9a45" />
      </Selectable>
      <Selectable id="spongy">
        <Bracket range={Y.spongy} x={BRACKET_X} color="#a9c96a" />
      </Selectable>
      <Selectable id="mesophyll">
        <Bracket range={[Y.spongy[0], Y.palisade[1]]} x={OUTER_BRACKET_X} color="#2d6a4f" />
      </Selectable>
      <Selectable id="lowerEpidermis">
        <Bracket range={Y.lowerEpidermis} x={BRACKET_X} color="#6aa84f" />
      </Selectable>
    </group>
  )
}
