/// <reference types="vite/client" />

export type Resources = {
  energy: number;
  last_energy_update: string;
  focus: number;
  max_energy: number;
  max_focus: number;
  rolls: number;
  quest_slots: number;
};

export type Player = {
  id: string;
  stats: Stats;
  resources: Resources;
  xp: number;
  level: number;
};
