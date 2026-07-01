/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RuleItem, CharacterSheet, CalculationMultipliers } from '../types';

export const INITIAL_RULES: RuleItem[] = [
  // ORIGENS
  {
    id: 'orig_krypton',
    category: 'origens',
    name: 'Fisiologia Kryptoniana',
    description: 'Sob a luz de um sol amarelo, suas células absorvem radiação estelar de forma hiper-eficiente, concedendo atributos físicos divinos, sentidos aguçados e habilidades extraordinárias.',
    cost: 50,
    powerValue: 45,
    attributeBonus: { potencia: 10, resistencia: 10, agilidade: 4 },
    synergies: ['pow_heat_vision', 'pow_flight', 'weak_kryptonite']
  },
  {
    id: 'orig_human_vigilante',
    category: 'origens',
    name: 'Humano Treinado / Vigilante',
    description: 'Sem poderes biológicos naturais, mas treinado até o ápice físico e mental do potencial humano. Mestres em táticas, artes marciais e no uso de tecnologia avançada.',
    cost: 15,
    powerValue: 20,
    attributeBonus: { mente: 8, espirito: 6, agilidade: 6 },
    synergies: ['eq_utility_belt', 'eq_batarang', 'comb_defensive_roll']
  },
  {
    id: 'orig_amazon',
    category: 'origens',
    name: 'Semideus / Amazona de Temiscira',
    description: 'Guerreiros lendários abençoados pelo panteão grego. Possuem força sobre-humana, longevidade, treinamento de combate milenar e alta resistência mágica e física.',
    cost: 40,
    powerValue: 40,
    attributeBonus: { potencia: 8, resistencia: 8, espirito: 4 },
    synergies: ['eq_lasso_truth', 'eq_bracers_victory']
  },
  {
    id: 'orig_speedster',
    category: 'origens',
    name: 'Conexão com a Força de Aceleração',
    description: 'Capaz de canalizar a energia dimensional que move o tempo e o espaço. Permite mover-se a velocidades relativísticas, regenerar-se rapidamente e vibrar através de matéria sólida.',
    cost: 45,
    powerValue: 42,
    attributeBonus: { agilidade: 12, resistencia: 4, mente: 2 },
    synergies: ['pow_super_speed', 'comb_speed_surge']
  },
  {
    id: 'orig_atlantean',
    category: 'origens',
    name: 'Fisiologia Atlante',
    description: 'Adaptados para sobreviver sob pressões submarinas extremas. Possuem densidade muscular colossal, capacidade de respirar embaixo d\'água, nadar em velocidade hipersônica e visão térmica submarina.',
    cost: 30,
    powerValue: 32,
    attributeBonus: { potencia: 6, resistencia: 6, agilidade: 4 },
    synergies: ['eq_trident_poseidon']
  },

  // PODERES
  {
    id: 'pow_flight',
    category: 'poderes',
    name: 'Voo Gravitacional',
    description: 'Capacidade de manipular o próprio campo gravitacional para flutuar e voar em altíssimas velocidades, dentro e fora de atmosferas planetárias.',
    cost: 20,
    powerValue: 18,
    attributeBonus: { agilidade: 2 }
  },
  {
    id: 'pow_heat_vision',
    category: 'poderes',
    name: 'Visão Térmica Estelar',
    description: 'Disparos de energia concentrada de plasma superaquecido pelos olhos, capazes de derreter estruturas titânicas em segundos.',
    cost: 25,
    powerValue: 22,
    attributeBonus: { resistencia: 1 }
  },
  {
    id: 'pow_super_speed',
    category: 'poderes',
    name: 'Supervelocidade Cinética',
    description: 'Movimento corporal acelerado ao extremo. O herói enxerga o mundo em câmera lenta, consegue desviar de projéteis e correr sobre superfícies verticais ou líquidas.',
    cost: 30,
    powerValue: 28,
    attributeBonus: { agilidade: 5 }
  },
  {
    id: 'pow_telepathy',
    category: 'poderes',
    name: 'Telepatia e Controle Mental',
    description: 'Capacidade de ler pensamentos, projetar ilusões psíquicas, comunicar-se mentalmente a distâncias planetárias e criar barreiras de força cerebral.',
    cost: 25,
    powerValue: 24,
    attributeBonus: { mente: 4 }
  },
  {
    id: 'pow_invulnerability',
    category: 'poderes',
    name: 'Invulnerabilidade Molecular',
    description: 'Tecidos biológicos densificados a nível atômico. Torna o usuário praticamente imune a danos físicos comuns, impactos orbitais, temperaturas extremas e venenos terrestres.',
    cost: 35,
    powerValue: 35,
    attributeBonus: { resistencia: 6 }
  },

  // FRAQUEZAS
  {
    id: 'weak_kryptonite',
    category: 'fraquezas',
    name: 'Radiação de Kryptonita Verde',
    description: 'Isótopos radioativos de seu planeta natal drenam instantaneamente sua energia sob sol amarelo, causando dor extrema, perda de poderes e morte se exposto de forma prolongada.',
    cost: -25,
    powerValue: -20
  },
  {
    id: 'weak_human_fragility',
    category: 'fraquezas',
    name: 'Fragilidade Humana',
    description: 'Sem defesas moleculares ou regeneração acelerada natural. Sujeito a ferimentos convencionais, fadiga, doenças e vulnerabilidade a projéteis balísticos comuns se desatento.',
    cost: -10,
    powerValue: -8
  },
  {
    id: 'weak_pyrophobia',
    category: 'fraquezas',
    name: 'Vulnerabilidade Psíquica ao Fogo',
    description: 'O fogo enfraquece sua força de vontade e causa colapso psicossomático imediato, anulando poderes ativos.',
    cost: -15,
    powerValue: -12
  },
  {
    id: 'weak_magic_vulner',
    category: 'fraquezas',
    name: 'Vulnerabilidade Arcana / Mágica',
    description: 'Suas defesas científicas naturais ou moleculares não se aplicam a feitiços, encantamentos ou armas místicas, sofrendo dano integral de fontes arcanas.',
    cost: -15,
    powerValue: -10
  },

  // EQUIPAMENTOS
  {
    id: 'eq_utility_belt',
    category: 'equipamentos',
    name: 'Cinto de Utilidades Tático',
    description: 'Armazenamento de alta tecnologia contendo minas de fumaça, ganchos de escalada, decodificadores digitais, respiradores subaquáticos e antídotos específicos.',
    cost: 15,
    powerValue: 12,
    attributeBonus: { mente: 2 },
    synergies: ['eq_batarang']
  },
  {
    id: 'eq_batarang',
    category: 'equipamentos',
    name: 'Lâminas de Arremesso (Batarangs)',
    description: 'Projéteis aerodinâmicos de alta precisão com variações explosivas, elétricas, de congelamento ou rastreamento por sonar.',
    cost: 8,
    powerValue: 6,
    attributeBonus: { precisao: 1 }
  },
  {
    id: 'eq_lasso_truth',
    category: 'equipamentos',
    name: 'Laço da Verdade (Hestia)',
    description: 'Artefato místico inquebrável forjado por Hefesto. Obriga qualquer ser sob seu enlace a proferir apenas a verdade absoluta e dissipa ilusões mentais.',
    cost: 25,
    powerValue: 24,
    attributeBonus: { espirito: 2, mente: 2 }
  },
  {
    id: 'eq_bracers_victory',
    category: 'equipamentos',
    name: 'Braceletes de Submissão',
    description: 'Defesas metálicas divinas capazes de repelir projéteis hiper-velozes e rajadas de energia colossais. Ao serem chocados, geram uma onda de choque defensiva destrutiva.',
    cost: 20,
    powerValue: 18,
    attributeBonus: { resistencia: 3 }
  },
  {
    id: 'eq_trident_poseidon',
    category: 'equipamentos',
    name: 'Tridente de Netuno / Poseidon',
    description: 'Cetro real atlante místico que concede comando sobre as correntes oceânicas, controle de criaturas marinhas e a habilidade de canalizar descargas de raios místicos.',
    cost: 25,
    powerValue: 22,
    attributeBonus: { potencia: 2, espirito: 2 }
  },

  // MAGIAS
  {
    id: 'spell_arcane_blast',
    category: 'magias',
    name: 'Descarga Mística Concentrada',
    description: 'Manipulação de energia do Caos ou das forças arcanas para projetar feixes destrutivos que ignoram armaduras físicas comuns.',
    cost: 18,
    powerValue: 16,
    attributeBonus: { mente: 2 }
  },
  {
    id: 'spell_words_power',
    category: 'magias',
    name: 'Palavras de Poder (Magia Reversa)',
    description: 'Pronúncia de fórmulas místicas invertidas ou rituais rápidos para conjurar portais, paralisar inimigos ou anular leis da física temporariamente.',
    cost: 24,
    powerValue: 22,
    attributeBonus: { espirito: 3 }
  },

  // REGRAS DE COMBATE
  {
    id: 'comb_initiative',
    category: 'combate',
    name: 'Iniciativa Tática Avançada',
    description: 'Determina a ordem de ação no turno. Multiplica o bônus de Agilidade pela mente tática, permitindo agir antes que o oponente perceba.',
    cost: 0,
    powerValue: 5
  },
  {
    id: 'comb_speed_surge',
    category: 'combate',
    name: 'Aceleração de Impulso',
    description: 'Regra especial para velocistas: Permite converter pontos de movimento extras diretamente em dados adicionais de impacto em ataques físicos.',
    cost: 0,
    powerValue: 8
  },
  {
    id: 'comb_defensive_roll',
    category: 'combate',
    name: 'Rolamento Defensivo / Evasão',
    description: 'Ao sofrer um ataque de área, se o herói obtiver sucesso em um salvamento de Agilidade, ele anula completamente o dano em vez de sofrer metade.',
    cost: 0,
    powerValue: 6
  }
];

export const INITIAL_MULTIPLIERS: CalculationMultipliers = {
  attributeBaseWeight: 8,
  powerWeight: 12,
  equipmentWeight: 6,
  spellWeight: 10,
  originBonusWeight: 15,
  synergyMultiplier: 1.30 // +30% power multiplier for rules with active synergies
};

export const INITIAL_CHARACTERS: CharacterSheet[] = [
  {
    id: 'char_superman',
    name: 'Kal-El',
    codename: 'Superman',
    secretIdentity: 'Clark Kent',
    tier: 'A',
    avatarUrl: 'https://images.unsplash.com/photo-1620336655055-088d06e36bf0?w=400&auto=format&fit=crop&q=80',
    
    // PAX Allocation
    paxTotal: 80,
    paxDisponiveis: 15,
    
    // Origins
    origem: 'Fisiologia Kryptoniana sob Sol Amarelo',
    arquetipo: 'Super-Herói / Protetor da Terra',
    
    attributes: {
      potencia: 20,
      precisao: 12,
      agilidade: 14,
      resistencia: 20,
      mente: 14,
      espirito: 18
    },
    
    // Determination
    determinacaoBase: 10,
    determinacaoModEspirito: 4,
    determinacaoComprado: 6,
    determinacaoTotal: 20,
    determinacaoAtual: 18,
    
    // Conditions
    condicoes: {
      extra: false,
      cansado: false,
      arranhado: false,
      ferido: false,
      gravementeFerido: false,
      derrotado: false
    },
    
    // Attack / Defense
    ataqueBase: 10,
    ataquePrec: 4,
    ataqueMod: 2,
    ataqueTotal: 16,
    
    defesaBase: 10,
    defesaResist: 5,
    defesaMod: 1,
    defesaTotal: 16,
    
    // Damage
    dadoDano: 'd12',
    danoAtributo: 'potencia',
    danoMod: 5,
    danoTotal: '1d12 + Potência (+5)',
    
    reducaoDano: 4,
    
    limitacao: 'Radiação de Kryptonita Verde e vulnerabilidade extrema à magia.',
    traco: 'Sentidos Superiores (Super-audição/Visão de Raio-X), Liderança Inspiradora (5 PAX)',
    conhecimento: 'História Kryptoniana (4 PAX), Geografia Terrestre e Criminologia',
    
    capacidadesHeroicas: [
      { id: 'cap_1', name: 'Voo Gravitacional Cósmico', paxSpent: 10 },
      { id: 'cap_2', name: 'Visão de Calor Térmica', paxSpent: 15 },
      { id: 'cap_3', name: 'Invulnerabilidade Molecular Absoluta', paxSpent: 20 },
      { id: 'cap_4', name: 'Sopro Congelante Cinético', paxSpent: 8 }
    ],
    
    powerIds: ['pow_flight', 'pow_heat_vision', 'pow_invulnerability'],
    weaknessIds: ['weak_kryptonite', 'weak_magic_vulner'],
    equipmentIds: [],
    spellIds: [],
    originId: 'orig_krypton',
    
    backstory: 'Nascido no moribundo planeta Krypton e enviado à Terra como bebê por seus pais cientistas, Kal-El foi criado por fazendeiros gentis no Kansas. Como Superman, ele se tornou o maior protetor da Terra, guiando a humanidade pelo exemplo com sua verdade, justiça e esperança infinita.',
    combatNotes: 'Prioriza neutralizar ameaças colossais no ar. Sob efeito de Kryptonita verde, perde 90% dos atributos e sofre ferimento grave a cada turno. Extremamente vulnerável a ataques mágicos, que ignoram sua invulnerabilidade molecular.',
    powerLevel: 0, // Will be calculated dynamically
    createdBy: 'system'
  },
  {
    id: 'char_batman',
    name: 'Bruce Wayne',
    codename: 'Batman',
    secretIdentity: 'Bruce Wayne',
    tier: 'B',
    avatarUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&auto=format&fit=crop&q=80',
    
    // PAX Allocation
    paxTotal: 60,
    paxDisponiveis: 5,
    
    // Origins
    origem: 'Humano Treinado ao Limite Humano',
    arquetipo: 'Vigilante Mascarado / O Maior Detetive',
    
    attributes: {
      potencia: 14,
      precisao: 18,
      agilidade: 16,
      resistencia: 14,
      mente: 20,
      espirito: 15
    },
    
    // Determination
    determinacaoBase: 8,
    determinacaoModEspirito: 2,
    determinacaoComprado: 10,
    determinacaoTotal: 20,
    determinacaoAtual: 20,
    
    // Conditions
    condicoes: {
      extra: false,
      cansado: false,
      arranhado: false,
      ferido: false,
      gravementeFerido: false,
      derrotado: false
    },
    
    // Attack / Defense
    ataqueBase: 8,
    ataquePrec: 6,
    ataqueMod: 3,
    ataqueTotal: 17,
    
    defesaBase: 10,
    defesaResist: 3,
    defesaMod: 4,
    defesaTotal: 17,
    
    // Damage
    dadoDano: 'd8',
    danoAtributo: 'potencia',
    danoMod: 2,
    danoTotal: '1d8 + Potência (+2)',
    
    reducaoDano: 2,
    
    limitacao: 'Trauma do assassinato dos pais, código moral de não matar, mortalidade biológica.',
    traco: 'Furtividade Sombria (4 PAX), Riqueza Extrema das Indústrias Wayne (6 PAX)',
    conhecimento: 'Criminologia Aplicada, Engenharia de Dispositivos Táticos',
    
    capacidadesHeroicas: [
      { id: 'cap_b1', name: 'Cinto de Utilidades Completo', paxSpent: 12 },
      { id: 'cap_b2', name: 'Mestre do Combate Corpo-a-Corpo e Artes Marciais', paxSpent: 15 },
      { id: 'cap_b3', name: 'Mente Dedutiva Indomável', paxSpent: 10 }
    ],
    
    powerIds: [],
    weaknessIds: ['weak_human_fragility'],
    equipmentIds: ['eq_utility_belt', 'eq_batarang'],
    spellIds: [],
    originId: 'orig_human_vigilante',
    
    backstory: 'Testemunhar o assassinato de seus pais quando criança levou Bruce Wayne a treinar seu corpo e mente ao limite absoluto. Vestindo o manto do morcego para incutir medo no submundo de Gotham City, ele opera como o maior detetive do mundo e o estrategista mestre da Liga da Justiça.',
    combatNotes: 'Mestre da infiltração e da guerra psicológica. Utiliza o cinto de utilidades para explorar fraquezas inimigas. Em combate direto, confia na agilidade e no rolamento defensivo para evitar danos que seriam fatais para sua fisiologia humana comum.',
    powerLevel: 0, // Will be calculated dynamically
    createdBy: 'system'
  }
];

// Helper to calculate Power Level dynamically
export function calculateCharacterPowerLevel(
  char: Omit<CharacterSheet, 'powerLevel'>,
  rules: RuleItem[],
  multipliers: CalculationMultipliers
): number {
  // 1. Attributes Power
  const sumAttributes = 
    char.attributes.potencia +
    char.attributes.precisao +
    char.attributes.agilidade +
    char.attributes.resistencia +
    char.attributes.mente +
    char.attributes.espirito;
  
  const attributePower = sumAttributes * multipliers.attributeBaseWeight;

  // 2. Spent PAX power
  const spentPaxPower = (char.paxTotal - char.paxDisponiveis) * 15;

  // 3. Capacidades Heróicas
  let capacitiesPower = 0;
  if (char.capacidadesHeroicas && Array.isArray(char.capacidadesHeroicas)) {
    char.capacidadesHeroicas.forEach(cap => {
      capacitiesPower += (cap.paxSpent || 0) * 10;
    });
  }

  // 4. Synergy Bonus
  const activeIds = [char.originId, ...char.powerIds, ...char.equipmentIds, ...char.spellIds, ...char.weaknessIds];
  let synergyBonusPoints = 0;

  activeIds.forEach(id => {
    const rule = rules.find(r => r.id === id);
    if (rule && rule.synergies) {
      rule.synergies.forEach(synId => {
        if (activeIds.includes(synId)) {
          synergyBonusPoints += 15; // 15 points per synergy pair met
        }
      });
    }
  });

  // Combine
  const subtotal = attributePower + spentPaxPower + capacitiesPower + synergyBonusPoints;
  
  // Tier multiplier
  const tierMultiplier = {
    'D': 0.8,
    'C': 1.0,
    'B': 1.2,
    'A': 1.5,
    'S': 2.0
  }[char.tier || 'C'] || 1.0;
  
  return Math.max(1, Math.round(subtotal * tierMultiplier));
}

// Check synergies and return explanation array
export interface ActiveSynergyDetail {
  ruleNameA: string;
  ruleNameB: string;
  description: string;
  bonus: number;
}

export function detectActiveSynergies(
  char: CharacterSheet,
  rules: RuleItem[]
): ActiveSynergyDetail[] {
  const activeIds = [char.originId, ...char.powerIds, ...char.equipmentIds, ...char.spellIds, ...char.weaknessIds];
  const detected: ActiveSynergyDetail[] = [];
  const processedPairs = new Set<string>();

  activeIds.forEach(id => {
    const rule = rules.find(r => r.id === id);
    if (rule && rule.synergies) {
      rule.synergies.forEach(synId => {
        if (activeIds.includes(synId)) {
          const partner = rules.find(r => r.id === synId);
          if (partner) {
            const pairKey = [id, synId].sort().join('-');
            if (!processedPairs.has(pairKey)) {
              processedPairs.add(pairKey);
              detected.push({
                ruleNameA: rule.name,
                ruleNameB: partner.name,
                description: `Sinergia ativa entre [${rule.name}] e [${partner.name}]. Conexão temática amplifica o nível de poder total em +15 pontos de sinergia e refina as capacidades em jogo.`,
                bonus: 15
              });
            }
          }
        }
      });
    }
  });

  return detected;
}
