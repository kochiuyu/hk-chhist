import chinaBaseMap from '../data/simulations/china-base-map.json';
import eurasiaSilkRoadBaseMap from '../data/simulations/eurasia-silk-road-base-map.json';
import silkRoadOverlandBaseMap from '../data/simulations/silk-road-overland-base-map.json';
import middleYangtzeHuaiBaseMap from '../data/simulations/middle-yangtze-huai-base-map.json';
import pearlRiverEstuaryBaseMap from '../data/simulations/pearl-river-estuary-base-map.json';
import neolithicXiaShangZhou from '../data/s1/simulations/neolithic-xia-shang-zhou.json';
import westernZhouSpringAutumn from '../data/s1/simulations/western-zhou-spring-autumn.json';
import warringStatesAnnexationShift from '../data/s1/simulations/warring-states-annexation-shift.json';
import qinUnificationWar from '../data/s1/simulations/qin-unification-war.json';
import qinExpansionCollapse from '../data/s1/simulations/qin-expansion-collapse.json';
import chuHanContention from '../data/s1/simulations/chu-han-contention.json';
import hanXiongnuSilkRoad from '../data/s1/simulations/han-xiongnu-silk-road.json';
import zhangqianBanchaoMissions from '../data/s1/simulations/zhangqian-banchao-missions.json';
import threeKingdomsJin from '../data/s1/simulations/three-kingdoms-jin.json';
import chibiFeishuiTactical from '../data/s1/simulations/chibi-feishui-tactical.json';
import yongjiaFeishui from '../data/s1/simulations/yongjia-feishui-southern-northern.json';
import northSouthMigrationJiangnan from '../data/s1/simulations/north-south-migration-jiangnan.json';
import weiJinGrottoTransmission from '../data/s1/simulations/wei-jin-grotto-transmission.json';
import suiFoundingConquestChen from '../data/s1/simulations/sui-founding-conquest-chen.json';
import suiGrandCanal from '../data/s1/simulations/sui-grand-canal.json';
import tangFoundingUnificationFrontier from '../data/s1/simulations/tang-founding-unification-frontier.json';
import tangEmpireMaritimeRoutes from '../data/s1/simulations/tang-empire-maritime-routes.json';
import tangCulturalDiplomacy from '../data/s1/simulations/tang-cultural-diplomacy-map.json';
import tangGuangzhouTuenMun from '../data/s1/simulations/tang-guangzhou-tuen-mun.json';
import anLushanRebellion from '../data/s1/simulations/an-lushan-rebellion.json';
import fiveDynastiesSongUnification from '../data/s2/simulations/five-dynasties-song-unification.json';
import songLiaoJinMongol from '../data/s2/simulations/song-liao-jin-mongol.json';
import mongolYuanEurasia from '../data/s2/simulations/mongol-yuan-eurasia.json';
import mingFoundingBeijing from '../data/s2/simulations/ming-founding-beijing.json';
import zhengHeMingFrontiers from '../data/s2/simulations/zheng-he-ming-frontiers.json';
import qingMultiethnicConsolidation from '../data/s2/simulations/qing-multiethnic-consolidation.json';
import opiumWarsHongKongTreaties from '../data/s2/simulations/opium-wars-hong-kong-treaties.json';
import lateQingReformsNetwork from '../data/s2/simulations/late-qing-reforms-network.json';
import xinhaiMayFourth from '../data/s3/simulations/xinhai-may-fourth.json';
import kmtCpcLongMarch from '../data/s3/simulations/kmt-cpc-long-march.json';
import antiJapaneseWarFront from '../data/s3/simulations/anti-japanese-war-front.json';
import civilWarCrossStrait from '../data/s3/simulations/civil-war-cross-strait.json';
import prcFoundingDiplomacyHk from '../data/s3/simulations/prc-founding-diplomacy-hk.json';
import reformOpeningPrdHk from '../data/s3/simulations/reform-opening-prd-hk.json';
import s4EnfeoffmentToCommanderies from '../data/s4/simulations/s4-enfeoffment-to-commanderies.json';
import s4WeiJinNorthSouthShift from '../data/s4/simulations/s4-wei-jin-north-south-shift.json';
import s4SuiTangProsperityRebellion from '../data/s4/simulations/s4-sui-tang-prosperity-rebellion.json';
import s4SongYuanMingQingCentralization from '../data/s4/simulations/s4-song-yuan-ming-qing-centralization.json';
import s5TreatyPortsReforms1911 from '../data/s5/simulations/s5-treaty-ports-reforms-1911.json';
import s5RepublicFrontiersWarTransition from '../data/s5/simulations/s5-republic-frontiers-war-transition.json';
import s5PrcEconomyHkDiplomacy from '../data/s5/simulations/s5-prc-economy-hk-diplomacy.json';
import s620cTraditionalCulture from '../data/s6/simulations/s6-20c-traditional-culture.json';
import s6ThreeRiverBasinsCapitals from '../data/s6/simulations/s6-three-river-basins-capitals.json';
import s6IntellectualsAndTimes from '../data/s6/simulations/s6-intellectuals-and-times.json';
import s6LandMilitaryExamSystems from '../data/s6/simulations/s6-land-military-exam-systems.json';
import s6ReligionsCulturalExchange from '../data/s6/simulations/s6-religions-cultural-exchange.json';
import s6WomensStatusChange from '../data/s6/simulations/s6-womens-status-change.json';
import type { SimulationBaseMap, WarSimulationData } from './types';

export const DEFAULT_SIMULATION_MAP_ID = 'china-warring-states';

export const simulationMaps: Record<string, SimulationBaseMap> = {
  [chinaBaseMap.id]: chinaBaseMap as unknown as SimulationBaseMap,
  [eurasiaSilkRoadBaseMap.id]: eurasiaSilkRoadBaseMap as unknown as SimulationBaseMap,
  [silkRoadOverlandBaseMap.id]: silkRoadOverlandBaseMap as unknown as SimulationBaseMap,
  [middleYangtzeHuaiBaseMap.id]: middleYangtzeHuaiBaseMap as unknown as SimulationBaseMap,
  [pearlRiverEstuaryBaseMap.id]: pearlRiverEstuaryBaseMap as unknown as SimulationBaseMap,
};

export const warSimulations: WarSimulationData[] = [
  neolithicXiaShangZhou as unknown as WarSimulationData,
  westernZhouSpringAutumn as unknown as WarSimulationData,
  warringStatesAnnexationShift as unknown as WarSimulationData,
  qinUnificationWar as unknown as WarSimulationData,
  qinExpansionCollapse as unknown as WarSimulationData,
  chuHanContention as unknown as WarSimulationData,
  hanXiongnuSilkRoad as unknown as WarSimulationData,
  zhangqianBanchaoMissions as unknown as WarSimulationData,
  threeKingdomsJin as unknown as WarSimulationData,
  chibiFeishuiTactical as unknown as WarSimulationData,
  yongjiaFeishui as unknown as WarSimulationData,
  northSouthMigrationJiangnan as unknown as WarSimulationData,
  weiJinGrottoTransmission as unknown as WarSimulationData,
  suiFoundingConquestChen as unknown as WarSimulationData,
  suiGrandCanal as unknown as WarSimulationData,
  tangFoundingUnificationFrontier as unknown as WarSimulationData,
  tangEmpireMaritimeRoutes as unknown as WarSimulationData,
  tangCulturalDiplomacy as unknown as WarSimulationData,
  tangGuangzhouTuenMun as unknown as WarSimulationData,
  anLushanRebellion as unknown as WarSimulationData,
  fiveDynastiesSongUnification as unknown as WarSimulationData,
  songLiaoJinMongol as unknown as WarSimulationData,
  mongolYuanEurasia as unknown as WarSimulationData,
  mingFoundingBeijing as unknown as WarSimulationData,
  zhengHeMingFrontiers as unknown as WarSimulationData,
  qingMultiethnicConsolidation as unknown as WarSimulationData,
  opiumWarsHongKongTreaties as unknown as WarSimulationData,
  lateQingReformsNetwork as unknown as WarSimulationData,
  xinhaiMayFourth as unknown as WarSimulationData,
  kmtCpcLongMarch as unknown as WarSimulationData,
  antiJapaneseWarFront as unknown as WarSimulationData,
  civilWarCrossStrait as unknown as WarSimulationData,
  prcFoundingDiplomacyHk as unknown as WarSimulationData,
  reformOpeningPrdHk as unknown as WarSimulationData,
  s4EnfeoffmentToCommanderies as unknown as WarSimulationData,
  s4WeiJinNorthSouthShift as unknown as WarSimulationData,
  s4SuiTangProsperityRebellion as unknown as WarSimulationData,
  s4SongYuanMingQingCentralization as unknown as WarSimulationData,
  s5TreatyPortsReforms1911 as unknown as WarSimulationData,
  s5RepublicFrontiersWarTransition as unknown as WarSimulationData,
  s5PrcEconomyHkDiplomacy as unknown as WarSimulationData,
  s620cTraditionalCulture as unknown as WarSimulationData,
  s6ThreeRiverBasinsCapitals as unknown as WarSimulationData,
  s6IntellectualsAndTimes as unknown as WarSimulationData,
  s6LandMilitaryExamSystems as unknown as WarSimulationData,
  s6ReligionsCulturalExchange as unknown as WarSimulationData,
  s6WomensStatusChange as unknown as WarSimulationData,
];

export const simulationsById = new Map(warSimulations.map((item) => [item.id, item]));
export const simulationsByTopic = new Map<string, WarSimulationData[]>();
export const simulationsByPeriod = new Map<string, WarSimulationData[]>();
for (const simulation of warSimulations) {
  for (const topicId of [simulation.topicId, ...(simulation.alsoTopicIds ?? [])]) {
    const list = simulationsByTopic.get(topicId) ?? [];
    list.push(simulation);
    simulationsByTopic.set(topicId, list);
  }
  const periodList = simulationsByPeriod.get(simulation.periodId) ?? [];
  periodList.push(simulation);
  simulationsByPeriod.set(simulation.periodId, periodList);
}

export function simulationsForFigure(figureId: string): WarSimulationData[] {
  return warSimulations.filter((simulation) =>
    simulation.phases.some((phase) => phase.relatedFigures?.includes(figureId)),
  );
}

export function getSimulationMap(id?: string): SimulationBaseMap {
  const map = simulationMaps[id || DEFAULT_SIMULATION_MAP_ID];
  if (!map) throw new Error(`Unknown simulation map: ${id}`);
  return map;
}

export function getWarSimulation(id: string): WarSimulationData {
  const simulation = simulationsById.get(id);
  if (!simulation) throw new Error(`Unknown simulation: ${id}`);
  return simulation;
}

// Keep the original hub as the canonical address for its opening simulation.
export function simulationPath(id: string): string {
  return id === warSimulations[0].id ? 'simulations' : 'simulations/' + id;
}

export const simulationRoutes = () => warSimulations.slice(1).map(({ id }) => ({
  params: { id }, props: { id },
}));
