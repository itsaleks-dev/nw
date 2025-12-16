import { ProductVolume } from "../model/volume.types";

export type VolumeUnit = "ml" | "g" | "pcs";

export function generateVolumeLabel(volume: ProductVolume, unit: VolumeUnit): string {
  return `${volume} ${unit}`;
}
