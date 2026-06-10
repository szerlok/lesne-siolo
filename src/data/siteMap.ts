// Kształty pochodzą bezpośrednio z public/mapka.svg.
// Każdy element odpowiada jednemu domowi w identycznej pozycji jak na planie
// architekta — modyfikacja wyglądu wymaga podmiany source SVG, nie tego pliku.

export const SITE_MAP_VIEWBOX = { width: 1178.03, height: 1218.71 };

// Obrót całego planu o 90° zgodnie z ruchem wskazówek zegara.
// Geometria domów pozostaje bez zmian — obracamy wyłącznie warstwę renderowania,
// a viewBox dopasowujemy tak, by obrócony plan nigdzie się nie obciął.
export const SITE_MAP_ROTATION = 90;

export const SITE_MAP_CENTER = {
  x: SITE_MAP_VIEWBOX.width / 2,
  y: SITE_MAP_VIEWBOX.height / 2,
};

const ROT_RAD = (SITE_MAP_ROTATION * Math.PI) / 180;
const ROTATED_W =
  Math.abs(SITE_MAP_VIEWBOX.width * Math.cos(ROT_RAD)) +
  Math.abs(SITE_MAP_VIEWBOX.height * Math.sin(ROT_RAD));
const ROTATED_H =
  Math.abs(SITE_MAP_VIEWBOX.width * Math.sin(ROT_RAD)) +
  Math.abs(SITE_MAP_VIEWBOX.height * Math.cos(ROT_RAD));

export const SITE_MAP_ROTATED_VIEWBOX = {
  x: SITE_MAP_CENTER.x - ROTATED_W / 2,
  y: SITE_MAP_CENTER.y - ROTATED_H / 2,
  width: ROTATED_W,
  height: ROTATED_H,
};

// Łańcuch transform dla głównej grupy renderującej plan.
export const SITE_MAP_ROTATE_TRANSFORM = `rotate(${SITE_MAP_ROTATION} ${SITE_MAP_CENTER.x} ${SITE_MAP_CENTER.y})`;

// Kontr-obrót etykiety wokół zadanego punktu, aby tekst pozostał poziomy.
export function labelCounterRotate(pivotX: number, pivotY: number) {
  return `rotate(${-SITE_MAP_ROTATION} ${pivotX} ${pivotY})`;
}

export const SITE_MAP_BOUNDARY_PATH =
  "M519.96,1218.71l-1.49-2.07L0,496.78l2.25-2.1L530.54,0l391.6,293.02c15.56-9.31,45.57-23.02,84.12-20.44,47.66,3.21,79.69,29.66,91.25,40.88l.42.41,75.54,148.67.1.38c4.22,16.58,11.49,60-12.15,105-19.66,37.43-50.15,56.38-68.14,64.81l67.11,379.86-640.43,206.11ZM9.28,497.68l513.38,712.8,629.77-202.68-67-379.21,2.5-1.11c16.71-7.43,47.66-25.47,67.28-62.81,22.34-42.53,15.7-83.58,11.66-99.65l-74.66-146.94c-11.34-10.9-41.63-35.5-86.42-38.51-38.35-2.57-67.83,11.83-82,20.64l-2.03,1.26-1.92-1.43L531.05,9.12,9.28,497.68Z";

export type HouseShape = {
  houseId: string;
  shape:
    | { type: "polygon"; points: string }
    | { type: "path"; d: string };
  center: { x: number; y: number };
  bbox: { x: number; y: number; width: number; height: number };
};

// Mapowanie kształt → ID domu wg numeracji podanej przez dewelopera.
// Patrz: ascii mapa w komentarzach pod tablicą.
export const HOUSE_SHAPES: HouseShape[] = [
  {
    // Dom 4B
    houseId: "4b",
    shape: {
      type: "polygon",
      points:
        "401.06 411.64 407.21 423.23 338.33 468.93 268.64 378.65 376.75 300.98 437.45 385.7 401.06 411.64",
    },
    center: { x: 352, y: 384 },
    bbox: { x: 268, y: 300, width: 170, height: 169 },
  },
  {
    // Dom 5A
    houseId: "5a",
    shape: {
      type: "path",
      d: "M533.3,250.36l-42.47,30.1c-1.13.8-4.09,2.09-5.23,2.25-1.51.21-4.38-2.04-5.42-3.54l-55.35-80.5,120.89-86.15,65.27,99.55-66.04,49.13-11.66-10.85Z",
    },
    center: { x: 528, y: 197 },
    bbox: { x: 425, y: 113, width: 199, height: 170 },
  },
  {
    // Dom 5B
    houseId: "5b",
    shape: {
      type: "polygon",
      points:
        "770.76 301.14 777.17 315.26 708.66 362.95 640.88 267.39 750.5 188.97 807.88 273.78 770.76 301.14",
    },
    center: { x: 723, y: 275 },
    bbox: { x: 640, y: 188, width: 168, height: 175 },
  },
  {
    // Dom 2A (ten z dwuspadowym dachem)
    houseId: "2a",
    shape: {
      type: "polygon",
      points:
        "919.16 819.43 959.52 797.77 951.34 776.5 982.99 760.11 993.99 780.9 1049 754.17 1096.37 848.27 1042.23 875.68 1047.64 891 973.56 927.9 919.16 819.43",
    },
    center: { x: 1007, y: 840 },
    bbox: { x: 919, y: 754, width: 178, height: 174 },
  },
  {
    // Dom 4A
    houseId: "4a",
    shape: {
      type: "path",
      d: "M198.64,544.13l-55.23,35.23-61.06-82.99,128.56-82.23,70.02,93.36-71.97,47.65c-4.06-2.31-5.45-3.73-10.32-11.02Z",
    },
    center: { x: 175, y: 497 },
    bbox: { x: 82, y: 414, width: 188, height: 171 },
  },
  {
    // Dom 1B
    houseId: "1b",
    shape: {
      type: "polygon",
      points:
        "738.54 683.87 665.09 726.44 607.42 625.67 719.74 559.75 770.81 646.86 732.46 670.42 738.54 683.87",
    },
    center: { x: 688, y: 643 },
    bbox: { x: 607, y: 559, width: 164, height: 168 },
  },
  {
    // Dom 1A
    houseId: "1a",
    shape: {
      type: "polygon",
      points:
        "927.04 568.68 854.83 611.94 796.05 511.44 906.53 448.27 957.23 530.61 920.06 554.87 927.04 568.68",
    },
    center: { x: 876, y: 530 },
    bbox: { x: 796, y: 448, width: 162, height: 164 },
  },
  {
    // Dom 3B
    houseId: "3b",
    shape: {
      type: "polygon",
      points:
        "504.5 891.41 406.2 966.34 325.7 854.7 413.03 791.45 440.54 829.41 454.14 821.46 504.5 891.41",
    },
    center: { x: 414, y: 878 },
    bbox: { x: 325, y: 791, width: 180, height: 176 },
  },
  {
    // Dom 3A
    houseId: "3a",
    shape: {
      type: "path",
      d: "M583.88,1030.54l36.92,51.59-83.1,68.19-89.82-126.39,97.4-74.48,50.6,70.46c-3.37,4.09-5.32,5.65-12.01,10.63Z",
    },
    center: { x: 534, y: 1050 },
    bbox: { x: 447, y: 950, width: 174, height: 200 },
  },
  {
    // Dom 2B
    houseId: "2b",
    shape: {
      type: "polygon",
      points:
        "833.71 996.13 825.39 982.65 782.28 1002.41 737.51 907.43 780.43 885.66 771.18 864.88 804.88 848.76 814.95 869.41 857.65 848.98 911.38 959.14 833.71 996.13",
    },
    center: { x: 824, y: 925 },
    bbox: { x: 737, y: 848, width: 175, height: 155 },
  },
];

// Schematyczne rozmieszczenie domów na planie (top → bottom, left → right):
//
//                   5A
//        4B                 5B
//    4A
//                                   1A
//                  1B
//                                       2A
//             3B            2B
//        3A

export const SHAPE_BY_HOUSE_ID = new Map(
  HOUSE_SHAPES.map((s) => [s.houseId, s])
);
