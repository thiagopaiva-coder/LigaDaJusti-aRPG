/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type RuleCategory = 'poderes' | 'origens' | 'fraquezas' | 'equipamentos' | 'magias' | 'combate';

export interface RuleItem {
  id: string;
  category: RuleCategory;
  name: string;
  description: string;
  cost: number; // Cost in power points/character build points
  powerValue: number; // Value used for power level calculations
  attributeBonus?: {
    potencia?: number;
    precisao?: number;
    agilidade?: number;
    resistencia?: number;
    mente?: number;
    espirito?: number;
  };
  synergies?: string[]; // IDs of other rules that spark synergy bonuses
}

export interface Attributes {
  potencia: number;
  precisao: number;
  agilidade: number;
  resistencia: number;
  mente: number;
  espirito: number;
}

export interface HeroicCapacity {
  id: string;
  name: string;
  paxSpent: number;
}

export interface CharacterSheet {
  id: string;
  name: string; // Real Civil Name
  codename: string; // Hero Name
  secretIdentity: string; // Secret Identity text
  tier: 'D' | 'C' | 'B' | 'A' | 'S';
  avatarUrl: string;
  
  // PAX Allocation
  paxTotal: number;
  paxDisponiveis: number;
  
  // Origin and Archetype text boxes
  origem: string;
  arquetipo: string;
  
  // Attributes
  attributes: Attributes;
  
  // Determination
  determinacaoBase: number;
  determinacaoModEspirito: number;
  determinacaoComprado: number;
  determinacaoTotal: number;
  determinacaoAtual: number;
  
  // Conditions
  condicoes: {
    extra: boolean;
    cansado: boolean;
    arranhado: boolean;
    ferido: boolean;
    gravementeFerido: boolean;
    derrotado: boolean;
  };
  
  // Attack and Defense
  ataqueBase: number;
  ataquePrec: number;
  ataqueMod: number;
  ataqueTotal: number;
  
  defesaBase: number;
  defesaResist: number;
  defesaMod: number;
  defesaTotal: number;
  
  // Damage
  dadoDano: 'd6' | 'd8' | 'd12';
  danoAtributo: 'potencia' | 'espirito' | 'none';
  danoMod: number;
  danoTotal: string;
  
  // Damage reduction
  reducaoDano: number;
  
  // Free text lists / descriptors
  limitacao: string;
  traco: string;
  conhecimento: string;
  
  // Capabilities list
  capacidadesHeroicas: HeroicCapacity[];
  
  // Link to Rules / Database IDs (for synergies and reference)
  powerIds: string[];
  weaknessIds: string[];
  equipmentIds: string[];
  spellIds: string[];
  originId: string;
  
  // Backstory & Notes (retained for narrative depth)
  backstory: string;
  combatNotes: string;
  
  // Power Score
  powerLevel: number;
  createdBy: 'admin' | 'user' | 'system';
}

export interface CalculationMultipliers {
  attributeBaseWeight: number; // e.g. 10
  powerWeight: number; // e.g. 15
  equipmentWeight: number; // e.g. 5
  spellWeight: number; // e.g. 8
  originBonusWeight: number; // e.g. 20
  synergyMultiplier: number; // e.g. 1.25 (25% boost for each synergy)
}

export interface UserSession {
  username: string;
  role: 'admin' | 'user';
  name: string;
}
