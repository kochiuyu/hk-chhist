import chinaBaseMap from '../data/simulations/china-base-map.json';
import qinUnificationWar from '../data/s1/simulations/qin-unification-war.json';
import chuHanContention from '../data/s1/simulations/chu-han-contention.json';
import threeKingdomsJin from '../data/s1/simulations/three-kingdoms-jin.json';
import anLushanRebellion from '../data/s1/simulations/an-lushan-rebellion.json';
import type { SimulationBaseMap, WarSimulationData } from './types';

export const simulationMaps: Record<string, SimulationBaseMap> = {
  [chinaBaseMap.id]: chinaBaseMap as unknown as SimulationBaseMap,
};

export const warSimulations: WarSimulationData[] = [
  qinUnificationWar as unknown as WarSimulationData,
  chuHanContention as unknown as WarSimulationData,
  threeKingdomsJin as unknown as WarSimulationData,
  anLushanRebellion as unknown as WarSimulationData,
];

export const simulationsById = new Map(warSimulations.map((item) => [item.id, item]));
export const simulationsByTopic = new Map<string, WarSimulationData[]>();
for (const simulation of warSimulations) {
  const list = simulationsByTopic.get(simulation.topicId) ?? [];
  list.push(simulation);
  simulationsByTopic.set(simulation.topicId, list);
}

export function getSimulationMap(id: string): SimulationBaseMap {
  const map = simulationMaps[id];
  if (!map) throw new Error(`Unknown simulation map: ${id}`);
  return map;
}

export function getWarSimulation(id: string): WarSimulationData {
  const simulation = simulationsById.get(id);
  if (!simulation) throw new Error(`Unknown simulation: ${id}`);
  return simulation;
}
