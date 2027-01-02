import visualsJson from '../data/glossary-visuals.json';
import { diagramsById } from './diagrams';
import { simulationsById } from './simulations';
import type { InstitutionalDiagramData, WarSimulationData } from './types';

export type GlossaryVisualStyle = 'concrete_manhua' | 'institutional_diagram' | 'historical_map';

export interface GlossaryVisual {
  visualStyle: GlossaryVisualStyle;
  diagrams: string[];
  simulations: string[];
  companionImage?: string;
  companionStyle?: GlossaryVisualStyle;
}

const visuals = visualsJson as Record<string, GlossaryVisual>;

export function glossaryVisual(id: string): GlossaryVisual {
  const visual = visuals[id];
  if (!visual) throw new Error(`Missing glossary visual for ${id}`);
  return visual;
}

export function glossaryVisualStyles(id: string): GlossaryVisualStyle[] {
  const visual = glossaryVisual(id);
  return visual.companionStyle ? [visual.visualStyle, visual.companionStyle] : [visual.visualStyle];
}

export function glossaryCompanionImage(id: string): string | undefined {
  return glossaryVisual(id).companionImage;
}

export function glossaryDiagrams(id: string): InstitutionalDiagramData[] {
  return glossaryVisual(id).diagrams.map((diagramId) => {
    const diagram = diagramsById.get(diagramId);
    if (!diagram) throw new Error(`Unknown glossary diagram ${diagramId} for ${id}`);
    return diagram;
  });
}

export function glossarySimulations(id: string): WarSimulationData[] {
  return glossaryVisual(id).simulations.map((simulationId) => {
    const simulation = simulationsById.get(simulationId);
    if (!simulation) throw new Error(`Unknown glossary simulation ${simulationId} for ${id}`);
    return simulation;
  });
}
