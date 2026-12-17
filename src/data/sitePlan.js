/**
 * Geometry for the drawn site plan on the home page.
 *
 * Traced from the cadastral "Plan de amplasament și delimitare a imobilului"
 * for nr. cad. 158427 (scale 1:500, September 2026), rendered at 4x. One unit
 * here is one pixel of that render, which puts 10 m at about 227 units.
 * North is straight up, as on the original.
 *
 * Only the outlines are kept: the lot, the green space, the building and the
 * division between apartments. The small stair and porch boxes along the
 * courtyard walls are left out, as is the neighbouring parcel grid, since
 * both made the original hard to read for anyone who is not a surveyor.
 */

export const VIEWBOX = { width: 760, height: 1000 }

/** Ten metres at the plan's scale, for the scale bar. */
export const TEN_METRES = 227

/** The street's angle against horizontal, in degrees, from the lot's south edge. */
export const STREET_ANGLE = 17

/** Points 1 to 19 of the survey, the lot boundary (fenced all round). */
export const lot = [
  [55, 45], [150, 45], [235, 55], [583, 118], [695, 135], [672, 340], [650, 460],
  [635, 570], [607, 760], [582, 890], [398, 825], [335, 808], [108, 745], [100, 600],
  [100, 470], [100, 455], [95, 420], [82, 315], [62, 130],
]

export const greenSpace = [
  [55, 45], [150, 45], [250, 57], [272, 418], [95, 420], [82, 315], [62, 130],
]

/** Outer wall of construction C1, the gang included. */
export const building = [
  [108, 745], [100, 465], [322, 465], [315, 680], [418, 690], [432, 605], [474, 607],
  [485, 510], [530, 510], [583, 118], [695, 135], [672, 340], [650, 460], [635, 570],
  [607, 760], [582, 890], [398, 825], [335, 808],
]

/** The covered passage from the street into the courtyard. */
export const gang = [[350, 680], [418, 690], [398, 825], [335, 808]]

/** Runs up the gang's centre line, from the street into the courtyard. */
export const entrance = { from: [356, 892], to: [379, 718] }

/** Each apartment's footprint and where its number sits, keyed by unit slug. */
export const apartments = {
  'ap-1': {
    shape: [[472, 637], [627, 627], [607, 760], [582, 890], [398, 825], [418, 690], [432, 605], [474, 607]],
    label: [520, 765],
  },
  'ap-2': {
    shape: [[105, 605], [315, 612], [315, 680], [350, 680], [335, 808], [108, 745]],
    label: [215, 695],
  },
  'ap-3': {
    shape: [[100, 465], [322, 465], [315, 612], [105, 605]],
    label: [210, 538],
  },
  'ap-5': {
    shape: [[583, 118], [695, 135], [677, 293], [561, 278]],
    label: [628, 208],
  },
  'ap-6': {
    shape: [[561, 278], [677, 293], [672, 340], [652, 448], [540, 435]],
    label: [607, 366],
  },
  'ap-7': {
    shape: [[540, 435], [652, 448], [650, 460], [635, 570], [627, 627], [472, 637], [474, 607], [485, 510], [530, 510]],
    label: [572, 545],
  },
}

/** Where the open-ground labels sit. */
export const labels = {
  courtyard: [418, 300],
  green: [168, 235],
  street: [205, 828],
  entrance: [448, 898],
  north: [722, 30],
  scale: [330, 40],
}

/** "x,y x,y ..." for an SVG points attribute. */
export const toPoints = (shape) => shape.map((point) => point.join(',')).join(' ')
