import type { Tent } from '../types/tent';

const d = (daysAgo: number) => new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

export const mockTents: Tent[] = [
  {
    id: 1,
    phase: 'vegetative',
    temperature: {
      current: 24.5,
      history: [23.1, 24.0, 24.8, 23.5, 24.2, 24.9, 24.5],
    },
    humidity: {
      current: 65,
      history: [62, 64, 67, 65, 63, 66, 65],
    },
    vpd: {
      current: 1.2,
      history: [1.1, 1.15, 1.18, 1.22, 1.19, 1.21, 1.2],
    },
    plants: [
      { id: 'p1', name: 'Blue Dream', addedAt: d(45) },
      { id: 'p2', name: 'Northern Lights', addedAt: d(45) },
      { id: 'p3', name: 'OG Kush', addedAt: d(45) },
    ],
    lighting: { watts: 600, photoperiod: '18/6' },
    irrigation: {
      lastIrrigatedAt: d(2),
      reservoirLiters: 20,
      availableLiters: 14,
    },
  },
  {
    id: 2,
    phase: 'flowering',
    temperature: {
      current: 22.8,
      history: [21.5, 22.0, 22.5, 23.0, 22.8, 22.3, 22.8],
    },
    humidity: {
      current: 55,
      history: [53, 54, 56, 57, 55, 54, 55],
    },
    vpd: {
      current: 1.45,
      history: [1.3, 1.35, 1.4, 1.42, 1.44, 1.43, 1.45],
    },
    plants: [
      { id: 'p4', name: 'Girl Scout Cookies', addedAt: d(63) },
      { id: 'p5', name: 'White Widow', addedAt: d(63) },
    ],
    lighting: { watts: 1000, photoperiod: '12/12' },
    irrigation: {
      lastIrrigatedAt: d(1),
      reservoirLiters: 30,
      availableLiters: 22,
    },
  },
];
