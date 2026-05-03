export interface Plant {
  id: string;
  name: string;
  addedAt: Date;
}

export interface SensorHistory {
  current: number;
  history: number[]; // last 7 days, index 0 = oldest
}

export interface LightingInfo {
  watts: number;
  photoperiod: string; // e.g. "18/6" or "12/12"
}

export interface IrrigationInfo {
  lastIrrigatedAt: Date;
  reservoirLiters: number;
  availableLiters: number;
}

export interface Tent {
  id: number;
  phase: 'vegetative' | 'flowering';
  temperature: SensorHistory;
  humidity: SensorHistory;
  vpd: SensorHistory;
  plants: Plant[];
  lighting: LightingInfo;
  irrigation: IrrigationInfo;
}
