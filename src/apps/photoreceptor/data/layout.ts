import { Vector3, type Vector3Tuple } from 'three'

/**
 * Layout copied from the reference retina figure. Every number below is a pixel measurement
 * from that picture (strip centre = x 552, y 420), converted at 32 px per world unit.
 * Light comes from the bottom, the pigment epithelium is on top. +Z points at the viewer.
 */
export const X = (px: number) => (px - 552) / 32
export const Y = (py: number) => (420 - py) / 32
export const PX = 1 / 32
const v = (p: [number, number]) => new Vector3(X(p[0]), Y(p[1]), 0)
export const toPath = (pts: [number, number][]) => pts.map(v)

/** A radius profile: [distance below the cell top in px, radius in px]. */
export type Profile = [number, number][]

export interface Cell {
  /** px x of the long axis */
  x: number
  /** px y of the tip of the outer segment */
  top: number
}

export const RODS: Cell[] = [
  { x: 355, top: 150 },
  { x: 395, top: 145 },
  { x: 435, top: 140 },
  { x: 565, top: 148 },
  { x: 605, top: 150 },
  { x: 643, top: 182 },
  { x: 755, top: 142 },
]
export const CONES: Cell[] = [
  { x: 500, top: 170 },
  { x: 690, top: 175 },
]

export const ROD_P = {
  outer: [[0, 3], [3, 6.5], [7, 8], [60, 8], [112, 8]] as Profile,
  cilium: [[112, 5], [127, 5]] as Profile,
  inner: [[127, 5], [131, 11], [136, 16], [142, 18]] as Profile,
  soma: [[142, 18], [160, 18.5], [185, 16], [205, 10], [220, 6], [227, 5]] as Profile,
  foot: [[227, 5], [232, 8], [238, 12], [244, 16], [247, 16]] as Profile,
  nucleusRel: 160,
  nucleus: [9, 13] as [number, number],
  footEnd: 247,
}
export const CONE_P = {
  outer: [[0, 3], [4, 5], [30, 11], [70, 18], [100, 24], [108, 26]] as Profile,
  cilium: [[108, 9], [118, 9]] as Profile,
  inner: [[118, 9], [123, 16], [130, 22], [140, 23]] as Profile,
  soma: [[140, 23], [150, 24], [170, 20], [190, 12], [202, 7]] as Profile,
  foot: [[202, 7], [208, 12], [214, 19], [221, 25], [224, 25]] as Profile,
  nucleusRel: 148,
  nucleus: [10, 13] as [number, number],
  footEnd: 224,
}

/** Radius (px) of a profile at a given distance below the cell top. */
export function radiusAt(profile: Profile, rel: number): number {
  for (let i = 1; i < profile.length; i++) {
    const [r0, a] = profile[i - 1]
    const [r1, b] = profile[i]
    if (rel <= r1) return a + ((b - a) * (rel - r0)) / (r1 - r0 || 1)
  }
  return profile[profile.length - 1][1]
}

/* ------------------------------ bipolar cells ------------------------------ */
export const BIPOLAR_PROFILE: Profile = [[0, 3], [20, 8], [45, 15], [70, 17], [100, 15], [130, 9], [160, 4], [166, 3]]
export const BIPOLARS: { x: number; top: number }[] = [
  { x: 405, top: 432 },
  { x: 500, top: 432 },
  { x: 585, top: 445 },
  { x: 690, top: 430 },
  { x: 768, top: 435 },
]
export const BIPOLAR_NUCLEUS = { rel: 72, rx: 8.5, ry: 11 }

/** Yellow processes joining each photoreceptor foot to its bipolar cell. */
export const BIPOLAR_UP: [number, number][][] = [
  [[355, 396], [362, 412], [398, 428]],
  [[395, 391], [397, 410], [403, 432]],
  [[435, 386], [426, 408], [409, 428]],
  [[492, 394], [497, 415], [500, 434]],
  [[510, 394], [504, 415], [500, 434]],
  [[565, 394], [572, 412], [585, 446]],
  [[605, 396], [598, 414], [587, 446]],
  [[643, 428], [626, 446], [600, 462], [589, 470]],
  [[684, 399], [688, 418], [690, 432]],
  [[698, 399], [693, 418], [690, 432]],
  [[755, 388], [765, 412], [768, 438]],
]
/** Where each bipolar cell ends (px y of the bouton). */
export const BIPOLAR_FOOT_REL = 168

/* ------------------------------ ganglion cells ------------------------------ */
export const GANGLIA = [
  { x: 392, y: 678, rx: 30, ry: 44, nx: 390, ny: 683 },
  { x: 512, y: 672, rx: 30, ry: 44, nx: 510, ny: 677 },
  // the third one is drawn as the melanopsin ganglion cell (ipRGC)
  { x: 657, y: 693, rx: 27, ry: 37, nx: 657, ny: 690 },
]
export const GANGLION_DENDRITES: [number, number][][][] = [
  [[[396, 640], [397, 622], [403, 607]]],
  [[[508, 634], [503, 618], [500, 605]]],
  [
    [[650, 662], [628, 642], [596, 634], [580, 620], [585, 606]],
    [[664, 664], [688, 650], [696, 628], [690, 607]],
  ],
]

/* ------------------------------ scenery ------------------------------ */
export const STRIP = { x0: 330, x1: 775, pigmentTop: 100, pigmentBottom: 190, bottom: 730 }
export const PIGMENT_NUCLEI: [number, number][] = [[400, 118], [520, 128], [615, 118], [715, 127]]
export const PIGMENT_BORDERS = [470, 590, 655]
export const GOLGI_SPOTS: [number, number][] = [[378, 128], [385, 150], [515, 155], [500, 128], [598, 138], [708, 150], [730, 132], [420, 135]]

export const LIGHT = { x: 565, tipY: 742 }
/** Schematic mosaic patch, placed left of the strip. */
export const MOSAIC = { x: -12.2, y: 3 }

/** Camera targets and label anchors for every selectable part. */
export const FOCUS: Record<string, { focus: Vector3Tuple; distance: number; label?: Vector3Tuple }> = {
  rodOuter: { focus: [X(395), Y(206), 0], distance: 9, label: [-8.3, Y(206), 0.4] },
  rodDisks: { focus: [X(395), Y(200), 0], distance: 6, label: [-8.3, Y(185), 0.4] },
  rodCilium: { focus: [X(395), Y(270), 0], distance: 4.5, label: [-8.3, Y(270), 0.4] },
  rodInner: { focus: [X(395), Y(283), 0], distance: 5, label: [-8.3, Y(290), 0.4] },
  rodSoma: { focus: [X(395), Y(330), 0], distance: 5.5, label: [-8.3, Y(335), 0.4] },
  rodTerminal: { focus: [X(395), Y(385), 0], distance: 5, label: [-8.3, Y(385), 0.4] },
  coneOuter: { focus: [X(500), Y(224), 0], distance: 7, label: [8.4, Y(224), 0.4] },
  coneDisks: { focus: [X(500), Y(224), 0], distance: 5, label: [8.4, Y(200), 0.4] },
  coneInner: { focus: [X(500), Y(298), 0], distance: 5, label: [8.4, Y(298), 0.4] },
  coneSoma: { focus: [X(500), Y(340), 0], distance: 5, label: [8.4, Y(340), 0.4] },
  coneTerminal: { focus: [X(500), Y(382), 0], distance: 5, label: [8.4, Y(385), 0.4] },
  iprgc: { focus: [X(657), Y(693), 0], distance: 7, label: [8.4, Y(693), 0.4] },
  retinalMosaic: { focus: [MOSAIC.x, MOSAIC.y, 0], distance: 12, label: [MOSAIC.x, MOSAIC.y + 3.4, 0.4] },
}
