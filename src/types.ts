export interface BeadColor {
  id: string;
  name: string;
  hex: string;
  rgb: [number, number, number];
}

export interface BeadBrand {
  key: string;
  name: string;
  colors: BeadColor[];
}