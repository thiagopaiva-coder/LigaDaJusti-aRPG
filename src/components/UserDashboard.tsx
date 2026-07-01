/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { CharacterSheet, RuleItem, CalculationMultipliers, Attributes, HeroicCapacity } from '../types';
import { 
  Plus, Edit, Eye, Trash2, Award, Shield, Sparkles, AlertTriangle, 
  Download, Link, ArrowLeft, Save, Copy, Check, Upload, RefreshCw, X, HelpCircle
} from 'lucide-react';
import { calculateCharacterPowerLevel, detectActiveSynergies } from '../data/initialData';

interface UserDashboardProps {
  characters: CharacterSheet[];
  rules: RuleItem[];
  multipliers: CalculationMultipliers;
  onUpdateCharacters: (sheets: CharacterSheet[]) => void;
  currentUserRole: 'admin' | 'user';
  currentUsername: string;
}

export default function UserDashboard({
  characters,
  rules,
  multipliers,
  onUpdateCharacters,
  currentUserRole,
  currentUsername
}: UserDashboardProps) {
  // Navigation & View States
  const [selectedChar, setSelectedChar] = useState<CharacterSheet | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isLevelingUp, setIsLevelingUp] = useState(false);

  // Form Fields
  const [formName, setFormName] = useState('');
  const [formCodename, setFormCodename] = useState('');
  const [formSecretIdentity, setFormSecretIdentity] = useState('');
  const [formTier, setFormTier] = useState<'D' | 'C' | 'B' | 'A' | 'S'>('C');
  const [formAvatarUrl, setFormAvatarUrl] = useState('');
  
  // PAX Allocation
  const [formPaxTotal, setFormPaxTotal] = useState(60);
  const [formPaxDisponiveis, setFormPaxDisponiveis] = useState(5);
  
  // Origins
  const [formOrigem, setFormOrigem] = useState('');
  const [formArquetipo, setFormArquetipo] = useState('');
  const [formOriginId, setFormOriginId] = useState('');

  // Attributes
  const [formAttributes, setFormAttributes] = useState<Attributes>({
    potencia: 10,
    precisao: 10,
    agilidade: 10,
    resistencia: 10,
    mente: 10,
    espirito: 10
  });

  // Determination
  const [formDeterminacaoBase, setFormDeterminacaoBase] = useState(10);
  const [formDeterminacaoComprado, setFormDeterminacaoComprado] = useState(0);
  const [formDeterminacaoAtual, setFormDeterminacaoAtual] = useState(10);

  // Conditions
  const [formCondicoes, setFormCondicoes] = useState({
    extra: false,
    cansado: false,
    arranhado: false,
    ferido: false,
    gravementeFerido: false,
    derrotado: false
  });

  // Attack & Defense
  const [formAtaqueBase, setFormAtaqueBase] = useState(8);
  const [formAtaquePrec, setFormAtaquePrec] = useState(0);
  const [formAtaqueMod, setFormAtaqueMod] = useState(0);

  const [formDefesaBase, setFormDefesaBase] = useState(10);
  const [formDefesaResist, setFormDefesaResist] = useState(0);
  const [formDefesaMod, setFormDefesaMod] = useState(0);

  // Damage
  const [formDadoDano, setFormDadoDano] = useState<'d6' | 'd8' | 'd12'>('d8');
  const [formDanoAtributo, setFormDanoAtributo] = useState<'potencia' | 'espirito' | 'none'>('potencia');
  const [formDanoMod, setFormDanoMod] = useState(0);

  // Damage reduction
  const [formReducaoDano, setFormReducaoDano] = useState(0);

  // Descriptors
  const [formLimitacao, setFormLimitacao] = useState('');
  const [formTraco, setFormTraco] = useState('');
  const [formConhecimento, setFormConhecimento] = useState('');

  // Capabilities
  const [formCapacidadesHeroicas, setFormCapacidadesHeroicas] = useState<HeroicCapacity[]>([]);

  const [formPowerIds, setFormPowerIds] = useState<string[]>([]);
  const [formWeaknessIds, setFormWeaknessIds] = useState<string[]>([]);
  const [formEquipmentIds, setFormEquipmentIds] = useState<string[]>([]);
  const [formSpellIds, setFormSpellIds] = useState<string[]>([]);
  const [formBackstory, setFormBackstory] = useState('');
  const [formCombatNotes, setFormCombatNotes] = useState('');

  // Level Up State
  const [tempAttributes, setTempAttributes] = useState<Attributes>({ ...formAttributes });
  const [evolutionPoints, setEvolutionPoints] = useState(0);

  // General Notification States
  const [copiedLink, setCopiedLink] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');

  // Auto calculated values
  const derivedDeterminacaoModEspirito = useMemo(() => {
    return Math.floor((formAttributes.espirito - 10) / 2);
  }, [formAttributes.espirito]);

  const derivedDeterminacaoTotal = useMemo(() => {
    return formDeterminacaoBase + derivedDeterminacaoModEspirito + formDeterminacaoComprado + (formCondicoes.extra ? 5 : 0);
  }, [formDeterminacaoBase, derivedDeterminacaoModEspirito, formDeterminacaoComprado, formCondicoes.extra]);

  const derivedAtaqueTotal = useMemo(() => {
    return formAtaqueBase + formAtaquePrec + formAtaqueMod;
  }, [formAtaqueBase, formAtaquePrec, formAtaqueMod]);

  const derivedDefesaTotal = useMemo(() => {
    return formDefesaBase + formDefesaResist + formDefesaMod;
  }, [formDefesaBase, formDefesaResist, formDefesaMod]);

  const derivedDanoTotal = useMemo(() => {
    const attrText = formDanoAtributo === 'none' 
      ? '' 
      : formDanoAtributo === 'potencia' 
        ? ' + Potência' 
        : ' + Espírito';
    const modText = formDanoMod > 0 
      ? ` (+${formDanoMod})` 
      : formDanoMod < 0 
        ? ` (${formDanoMod})` 
        : '';
    return `1${formDadoDano}${attrText}${modText}`;
  }, [formDadoDano, formDanoAtributo, formDanoMod]);

  // Filter sheets owned by the user (or show all if admin)
  const mySheets = useMemo(() => {
    if (currentUserRole === 'admin') return characters;
    return characters.filter(c => c.createdBy === 'user' || c.createdBy === 'system');
  }, [characters, currentUserRole]);

  // Extract rule items by category for dropdowns/checkboxes
  const origins = useMemo(() => rules.filter(r => r.category === 'origens'), [rules]);
  const powers = useMemo(() => rules.filter(r => r.category === 'poderes'), [rules]);
  const weaknesses = useMemo(() => rules.filter(r => r.category === 'fraquezas'), [rules]);
  const equipments = useMemo(() => rules.filter(r => r.category === 'equipamentos'), [rules]);
  const spells = useMemo(() => rules.filter(r => r.category === 'magias'), [rules]);

  // Handle opening Sheet Editor
  const handleEditClick = (char: CharacterSheet) => {
    setSelectedChar(char);
    setIsEditing(true);
    setIsCreating(false);

    setFormName(char.name);
    setFormCodename(char.codename);
    setFormSecretIdentity(char.secretIdentity || '');
    setFormTier(char.tier || 'C');
    setFormPaxTotal(char.paxTotal || 60);
    setFormPaxDisponiveis(char.paxDisponiveis || 0);
    setFormOrigem(char.origem || '');
    setFormArquetipo(char.arquetipo || '');
    setFormOriginId(char.originId || '');
    setFormAvatarUrl(char.avatarUrl);
    setFormAttributes(char.attributes);
    
    setFormDeterminacaoBase(char.determinacaoBase || 10);
    setFormDeterminacaoComprado(char.determinacaoComprado || 0);
    setFormDeterminacaoAtual(char.determinacaoAtual || 10);
    setFormCondicoes(char.condicoes || {
      extra: false,
      cansado: false,
      arranhado: false,
      ferido: false,
      gravementeFerido: false,
      derrotado: false
    });

    setFormAtaqueBase(char.ataqueBase || 8);
    setFormAtaquePrec(char.ataquePrec || 0);
    setFormAtaqueMod(char.ataqueMod || 0);

    setFormDefesaBase(char.defesaBase || 10);
    setFormDefesaResist(char.defesaResist || 0);
    setFormDefesaMod(char.defesaMod || 0);

    setFormDadoDano(char.dadoDano || 'd8');
    setFormDanoAtributo(char.danoAtributo || 'potencia');
    setFormDanoMod(char.danoMod || 0);

    setFormReducaoDano(char.reducaoDano || 0);
    setFormLimitacao(char.limitacao || '');
    setFormTraco(char.traco || '');
    setFormConhecimento(char.conhecimento || '');
    setFormCapacidadesHeroicas(char.capacidadesHeroicas || []);

    setFormPowerIds(char.powerIds);
    setFormWeaknessIds(char.weaknessIds);
    setFormEquipmentIds(char.equipmentIds);
    setFormSpellIds(char.spellIds);
    setFormBackstory(char.backstory);
    setFormCombatNotes(char.combatNotes);
  };

  // Handle initiating Sheet Creation
  const handleCreateNewClick = () => {
    setIsCreating(true);
    setIsEditing(false);
    setSelectedChar(null);

    setFormName('');
    setFormCodename('');
    setFormSecretIdentity('');
    setFormTier('C');
    setFormPaxTotal(60);
    setFormPaxDisponiveis(10);
    setFormOrigem('');
    setFormArquetipo('');
    setFormOriginId(origins[0]?.id || '');
    setFormAvatarUrl('https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400');
    setFormAttributes({
      potencia: 10,
      precisao: 10,
      agilidade: 10,
      resistencia: 10,
      mente: 10,
      espirito: 10
    });
    setFormDeterminacaoBase(10);
    setFormDeterminacaoComprado(0);
    setFormDeterminacaoAtual(10);
    setFormCondicoes({
      extra: false,
      cansado: false,
      arranhado: false,
      ferido: false,
      gravementeFerido: false,
      derrotado: false
    });
    setFormAtaqueBase(8);
    setFormAtaquePrec(0);
    setFormAtaqueMod(0);
    setFormDefesaBase(10);
    setFormDefesaResist(0);
    setFormDefesaMod(0);
    setFormDadoDano('d8');
    setFormDanoAtributo('potencia');
    setFormDanoMod(0);
    setFormReducaoDano(0);
    setFormLimitacao('');
    setFormTraco('');
    setFormConhecimento('');
    setFormCapacidadesHeroicas([]);
    
    setFormPowerIds([]);
    setFormWeaknessIds([]);
    setFormEquipmentIds([]);
    setFormSpellIds([]);
    setFormBackstory('');
    setFormCombatNotes('');
  };

  // Add Heroic Capacity Row
  const handleAddCapacity = () => {
    const newCap: HeroicCapacity = {
      id: `cap_${Date.now()}`,
      name: 'Nova Capacidade',
      paxSpent: 2
    };
    setFormCapacidadesHeroicas(prev => [...prev, newCap]);
  };

  // Update Heroic Capacity Row
  const handleUpdateCapacity = (id: string, name: string, paxSpent: number) => {
    setFormCapacidadesHeroicas(prev => 
      prev.map(cap => cap.id === id ? { ...cap, name, paxSpent: Number(paxSpent) } : cap)
    );
  };

  // Delete Heroic Capacity Row
  const handleDeleteCapacity = (id: string) => {
    setFormCapacidadesHeroicas(prev => prev.filter(cap => cap.id !== id));
  };

  // Save Character sheet
  const handleSaveSheet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formCodename.trim() || !formOriginId) return;

    const baseSheet: Omit<CharacterSheet, 'powerLevel'> = {
      id: selectedChar ? selectedChar.id : `char_${Date.now()}`,
      name: formName,
      codename: formCodename,
      secretIdentity: formSecretIdentity,
      tier: formTier,
      avatarUrl: formAvatarUrl || 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400',
      paxTotal: Number(formPaxTotal),
      paxDisponiveis: Number(formPaxDisponiveis),
      origem: formOrigem,
      arquetipo: formArquetipo,
      originId: formOriginId,
      attributes: formAttributes,
      
      determinacaoBase: Number(formDeterminacaoBase),
      determinacaoModEspirito: derivedDeterminacaoModEspirito,
      determinacaoComprado: Number(formDeterminacaoComprado),
      determinacaoTotal: derivedDeterminacaoTotal,
      determinacaoAtual: Number(formDeterminacaoAtual),
      
      condicoes: formCondicoes,
      
      ataqueBase: Number(formAtaqueBase),
      ataquePrec: Number(formAtaquePrec),
      ataqueMod: Number(formAtaqueMod),
      ataqueTotal: derivedAtaqueTotal,
      
      defesaBase: Number(formDefesaBase),
      defesaResist: Number(formDefesaResist),
      defesaMod: Number(formDefesaMod),
      defesaTotal: derivedDefesaTotal,
      
      dadoDano: formDadoDano,
      danoAtributo: formDanoAtributo,
      danoMod: Number(formDanoMod),
      danoTotal: derivedDanoTotal,
      
      reducaoDano: Number(formReducaoDano),
      limitacao: formLimitacao,
      traco: formTraco,
      conhecimento: formConhecimento,
      capacidadesHeroicas: formCapacidadesHeroicas,
      
      powerIds: formPowerIds,
      weaknessIds: formWeaknessIds,
      equipmentIds: formEquipmentIds,
      spellIds: formSpellIds,
      backstory: formBackstory,
      combatNotes: formCombatNotes,
      createdBy: selectedChar ? selectedChar.createdBy : 'user'
    };

    // Calculate dynamic power level based on formula weights
    const powerLevel = calculateCharacterPowerLevel(baseSheet, rules, multipliers);
    const finalizedSheet: CharacterSheet = { ...baseSheet, powerLevel };

    let updatedSheets: CharacterSheet[];
    if (selectedChar) {
      updatedSheets = characters.map(c => c.id === selectedChar.id ? finalizedSheet : c);
      setSelectedChar(finalizedSheet);
    } else {
      updatedSheets = [...characters, finalizedSheet];
    }

    onUpdateCharacters(updatedSheets);
    setIsEditing(false);
    setIsCreating(false);
  };

  // Handle Level Up Initiation
  const startLevelUpFlow = (char: CharacterSheet) => {
    setSelectedChar(char);
    setTempAttributes({ ...char.attributes });
    setEvolutionPoints(3); // 3 attribute points to allocate on evolution
    setIsLevelingUp(true);
  };

  // Save Level Up allocations
  const saveLevelUp = () => {
    if (!selectedChar) return;

    const baseSheet: Omit<CharacterSheet, 'powerLevel'> = {
      ...selectedChar,
      // Boost PAX total slightly by 5 upon evolution
      paxTotal: selectedChar.paxTotal + 5,
      paxDisponiveis: selectedChar.paxDisponiveis + 5,
      attributes: tempAttributes
    };

    const newPowerLevel = calculateCharacterPowerLevel(baseSheet, rules, multipliers);
    const updatedSheet: CharacterSheet = { ...baseSheet, powerLevel: newPowerLevel };

    const updatedSheets = characters.map(c => c.id === selectedChar.id ? updatedSheet : c);
    onUpdateCharacters(updatedSheets);
    setSelectedChar(updatedSheet);
    setIsLevelingUp(false);
  };

  // Delete Character Sheet
  const handleDeleteSheet = (id: string) => {
    if (window.confirm('Tem certeza de que deseja apagar permanentemente esta ficha dos Arquivos da Torre?')) {
      const updated = characters.filter(c => c.id !== id);
      onUpdateCharacters(updated);
      setSelectedChar(null);
    }
  };

  // Toggle checks for multi-select checklists
  const togglePower = (id: string) => {
    setFormPowerIds(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);
  };
  const toggleWeakness = (id: string) => {
    setFormWeaknessIds(prev => prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]);
  };
  const toggleEquipment = (id: string) => {
    setFormEquipmentIds(prev => prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]);
  };
  const toggleSpell = (id: string) => {
    setFormSpellIds(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  };

  // Dynamic Simulator Power Score for the FORM as user edits
  const currentSimulatedFormPower = useMemo(() => {
    const dummySheet: Omit<CharacterSheet, 'powerLevel'> = {
      id: 'dummy',
      name: formName,
      codename: formCodename,
      secretIdentity: formSecretIdentity,
      tier: formTier,
      avatarUrl: formAvatarUrl,
      paxTotal: Number(formPaxTotal),
      paxDisponiveis: Number(formPaxDisponiveis),
      origem: formOrigem,
      arquetipo: formArquetipo,
      originId: formOriginId,
      attributes: formAttributes,
      determinacaoBase: Number(formDeterminacaoBase),
      determinacaoModEspirito: derivedDeterminacaoModEspirito,
      determinacaoComprado: Number(formDeterminacaoComprado),
      determinacaoTotal: derivedDeterminacaoTotal,
      determinacaoAtual: Number(formDeterminacaoAtual),
      condicoes: formCondicoes,
      ataqueBase: Number(formAtaqueBase),
      ataquePrec: Number(formAtaquePrec),
      ataqueMod: Number(formAtaqueMod),
      ataqueTotal: derivedAtaqueTotal,
      defesaBase: Number(formDefesaBase),
      defesaResist: Number(formDefesaResist),
      defesaMod: Number(formDefesaMod),
      defesaTotal: derivedDefesaTotal,
      dadoDano: formDadoDano,
      danoAtributo: formDanoAtributo,
      danoMod: Number(formDanoMod),
      danoTotal: derivedDanoTotal,
      reducaoDano: Number(formReducaoDano),
      limitacao: formLimitacao,
      traco: formTraco,
      conhecimento: formConhecimento,
      capacidadesHeroicas: formCapacidadesHeroicas,
      powerIds: formPowerIds,
      weaknessIds: formWeaknessIds,
      equipmentIds: formEquipmentIds,
      spellIds: formSpellIds,
      backstory: formBackstory,
      combatNotes: formCombatNotes,
      createdBy: 'user'
    };
    return calculateCharacterPowerLevel(dummySheet, rules, multipliers);
  }, [
    formName, formCodename, formSecretIdentity, formTier, formAvatarUrl, formPaxTotal, 
    formPaxDisponiveis, formOrigem, formArquetipo, formOriginId, formAttributes, 
    formDeterminacaoBase, derivedDeterminacaoModEspirito, formDeterminacaoComprado, 
    derivedDeterminacaoTotal, formDeterminacaoAtual, formCondicoes, formAtaqueBase, 
    formAtaquePrec, formAtaqueMod, derivedAtaqueTotal, formDefesaBase, formDefesaResist, 
    formDefesaMod, derivedDefesaTotal, formDadoDano, formDanoAtributo, formDanoMod, 
    derivedDanoTotal, formReducaoDano, formLimitacao, formTraco, formConhecimento, 
    formCapacidadesHeroicas, formPowerIds, formWeaknessIds, formEquipmentIds, formSpellIds, 
    formBackstory, formCombatNotes, rules, multipliers
  ]);

  // Pre-configured character avatars
  const avatarPresets = [
    { name: 'Superman', url: 'https://images.unsplash.com/photo-1620336655055-088d06e36bf0?w=400' },
    { name: 'Batman', url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400' },
    { name: 'Atlantean', url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400' },
    { name: 'Flash', url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400' }
  ];

  // Copy shareable viewing link
  const generateAndCopyLink = (char: CharacterSheet) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?viewSheet=${char.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    });
  };

  // Export to PDF simulation
  const triggerExportPdf = (char: CharacterSheet) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const activeSyns = detectActiveSynergies(char, rules);
    const originDetail = rules.find(r => r.id === char.originId);

    const htmlContent = `
      <html>
        <head>
          <title>Arquivos da Torre - Dossiê de Vigilância: ${char.codename}</title>
          <style>
            body { font-family: 'Courier New', monospace; color: #111; padding: 40px; line-height: 1.4; background-color: #fafafa; }
            .border-box { border: 2px solid #333; padding: 25px; background: white; box-shadow: 5px 5px 0px #333; }
            .header { text-align: center; border-bottom: 3px double #333; padding-bottom: 15px; margin-bottom: 25px; }
            .header h1 { font-size: 24px; margin: 0; text-transform: uppercase; letter-spacing: 2px; font-weight: bold; }
            .header p { margin: 5px 0 0; font-size: 11px; text-transform: uppercase; color: #555; }
            .metadata-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 25px; font-size: 12px; border-bottom: 1px dashed #999; padding-bottom: 15px; }
            .section-title { font-size: 14px; font-weight: bold; border-bottom: 2px solid #333; padding-bottom: 3px; margin: 20px 0 10px 0; text-transform: uppercase; letter-spacing: 1px; }
            .attributes-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-bottom: 15px; }
            .attribute-box { border: 1px solid #333; padding: 8px; text-align: center; background: #fdfdfd; }
            .attribute-box span { display: block; font-size: 9px; text-transform: uppercase; color: #666; font-weight: bold; }
            .attribute-box strong { font-size: 16px; display: block; margin-top: 2px; }
            .combat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
            .combat-card { border: 1px solid #333; padding: 10px; background: #fafafa; font-size: 11px; }
            .conditions-list { display: flex; flex-wrap: wrap; gap: 10px; font-size: 11px; margin: 10px 0; }
            .condition-tag { border: 1px solid #555; padding: 3px 8px; background: #eee; }
            .condition-tag.active { background: #333; color: white; font-weight: bold; }
            .points-banner { font-size: 13px; font-weight: bold; margin-bottom: 20px; text-transform: uppercase; background: #222; color: #fff; padding: 10px; border-left: 6px solid #e30022; display: flex; justify-content: space-between; }
            ul { margin: 0; padding-left: 20px; font-size: 12px; }
            li { margin-bottom: 5px; }
            .footer { margin-top: 40px; text-align: center; font-size: 9px; color: #777; border-top: 1px solid #ccc; padding-top: 12px; }
          </style>
        </head>
        <body>
          <div class="border-box">
            <div class="header">
              <h1>TORRE DE VIGILÂNCIA — DOSSIÊ ALPHA</h1>
              <p>REPOSITÓRIO TECNOLÓGICO CENTRALIZADO DE SUPER-HUMANOS • CONFIDENCIAL</p>
            </div>

            <div class="points-banner">
              <span>CODENOME OPERACIONAL: ${char.codename.toUpperCase()}</span>
              <span>PONTOS TÁTICOS (PL): ${char.powerLevel} PTS</span>
            </div>

            <div class="metadata-grid">
              <div>
                <strong>IDENTIDADE CIVIL:</strong> ${char.name || 'OCULTADA'}<br>
                <strong>IDENTIDADE SECRETA:</strong> ${char.secretIdentity || 'CONHECIDA'}<br>
                <strong>CLASSIFICAÇÃO DE TIER:</strong> TIER ${char.tier || 'C'}<br>
                <strong>FISIOLOGIA BIOLÓGICA:</strong> ${originDetail ? originDetail.name : 'NÃO MAPEADA'}
              </div>
              <div>
                <strong>ARQUÉTIPO DE COMBATE:</strong> ${char.arquetipo || 'HERÓI'}<br>
                <strong>ORIGEM CONEXÃO:</strong> ${char.origem || 'TERRESTRE'}<br>
                <strong>DISTRIBUIÇÃO PAX:</strong> TOTAL: ${char.paxTotal} PAX / DISPONÍVEL: ${char.paxDisponiveis} PAX<br>
                <strong>DETERMINAÇÃO:</strong> TOTAL: ${char.determinacaoTotal} (BASE: ${char.determinacaoBase} + MOD: ${char.determinacaoModEspirito} + COMPRADO: ${char.determinacaoComprado})
              </div>
            </div>

            <div class="section-title">Parâmetros de Atributos Físicos e Intelectuais</div>
            <div class="attributes-grid">
              <div class="attribute-box"><span>POTÊNCIA</span><strong>${char.attributes.potencia}</strong></div>
              <div class="attribute-box"><span>PRECISÃO</span><strong>${char.attributes.precisao}</strong></div>
              <div class="attribute-box"><span>AGILIDADE</span><strong>${char.attributes.agilidade}</strong></div>
              <div class="attribute-box"><span>RESISTÊNCIA</span><strong>${char.attributes.resistencia}</strong></div>
              <div class="attribute-box"><span>MENTE</span><strong>${char.attributes.mente}</strong></div>
              <div class="attribute-box"><span>ESPÍRITO</span><strong>${char.attributes.espirito}</strong></div>
            </div>

            <div class="section-title">Condições Atuais de Integridade</div>
            <div class="conditions-list">
              <span class="condition-tag ${char.condicoes.extra ? 'active' : ''}">Extra (+5 Det) [${char.condicoes.extra ? 'X' : ' '}]</span>
              <span class="condition-tag ${char.condicoes.cansado ? 'active' : ''}">Cansado [${char.condicoes.cansado ? 'X' : ' '}]</span>
              <span class="condition-tag ${char.condicoes.arranhado ? 'active' : ''}">Arranhado [${char.condicoes.arranhado ? 'X' : ' '}]</span>
              <span class="condition-tag ${char.condicoes.ferido ? 'active' : ''}">Ferido [${char.condicoes.ferido ? 'X' : ' '}]</span>
              <span class="condition-tag ${char.condicoes.gravementeFerido ? 'active' : ''}">Gravemente Ferido [${char.condicoes.gravementeFerido ? 'X' : ' '}]</span>
              <span class="condition-tag ${char.condicoes.derrotado ? 'active' : ''}">Derrotado [${char.condicoes.derrotado ? 'X' : ' '}]</span>
            </div>

            <div class="section-title">Capacidades de Engajamento Tático</div>
            <div class="combat-grid">
              <div class="combat-card">
                <strong>ROLAMENTO DE ATAQUE:</strong> Total: +${char.ataqueTotal || 8}<br>
                <span style="color: #666; font-size: 9px;">(Base: ${char.ataqueBase} + Precisão: ${char.ataquePrec} + Mod: ${char.ataqueMod})</span>
              </div>
              <div class="combat-card">
                <strong>PARÂMETRO DE DEFESA:</strong> Total: ${char.defesaTotal || 10}<br>
                <span style="color: #666; font-size: 9px;">(Base: ${char.defesaBase} + Resistência: ${char.defesaResist} + Mod: ${char.defesaMod})</span>
              </div>
              <div class="combat-card" style="grid-column: span 2;">
                <strong>DANOS E RESISTÊNCIAS:</strong><br>
                Dano Base: <strong>${char.danoTotal || '1d8'}</strong> (RD: ${char.reducaoDano || 0} de Redução de Dano)
              </div>
            </div>

            ${char.capacidadesHeroicas && char.capacidadesHeroicas.length > 0 ? `
            <div class="section-title">Capacidades Heróicas (Modificadores PAX)</div>
            <ul>
              ${char.capacidadesHeroicas.map(cap => `<li><strong>${cap.name}</strong> — Alocação de Combate: ${cap.paxSpent} PAX</li>`).join('')}
            </ul>
            ` : ''}

            <div class="section-title">Habilidades e Equipamentos Registrados</div>
            <ul>
              <li><strong>Poderes Ativos:</strong> ${char.powerIds.map(id => rules.find(r => r.id === id)?.name).filter(Boolean).join(', ') || 'Nenhum superpoder ativo cadastrado.'}</li>
              <li><strong>Equipamentos de Combate:</strong> ${char.equipmentIds.map(id => rules.find(r => r.id === id)?.name).filter(Boolean).join(', ') || 'Sem itens especiais registrados.'}</li>
              <li><strong>Habilidades Arcanas:</strong> ${char.spellIds.map(id => rules.find(r => r.id === id)?.name).filter(Boolean).join(', ') || 'Nenhuma magia dominada.'}</li>
              <li><strong>Fraquezas / Vulnerabilidades Moleculares:</strong> ${char.weaknessIds.map(id => rules.find(r => r.id === id)?.name).filter(Boolean).join(', ') || 'Nenhuma fraqueza crítica mapeada.'}</li>
            </ul>

            ${activeSyns.length > 0 ? `
            <div class="section-title">Análise de Sinergias Ativas</div>
            <ul>
              ${activeSyns.map(syn => `<li><strong>${syn.ruleNameA} + ${syn.ruleNameB}:</strong> Sinergia ativa adiciona bônus dinâmico à integridade tática do herói.</li>`).join('')}
            </ul>
            ` : ''}

            <div class="section-title">Análise Biográfica e Diretrizes de Combate</div>
            <p style="font-size: 11px; text-align: justify; margin: 5px 0;"><strong>Trajetória:</strong> ${char.backstory || 'Sem dados biográficos nos arquivos.'}</p>
            <p style="font-size: 11px; text-align: justify; margin: 5px 0;"><strong>Estratégia de Combate:</strong> ${char.combatNotes || 'Nenhuma nota especial de engajamento registrada.'}</p>

            <div class="footer">
              ARQUIVOS DA TORRE • CÓDIGO DA LIGA • ORBITAL WATCHTOWER SATELLITE • ENCRYPTED DOC • IMPRESSO EM ${new Date().toLocaleString()}
            </div>
          </div>
          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  // Drag and drop portrait scanner simulator
  const simulateDragAndDrop = () => {
    setUploadMessage('Processando escaneamento orbital de imagem...');
    setTimeout(() => {
      const presets = [
        'https://images.unsplash.com/photo-1620336655055-088d06e36bf0?w=400',
        'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400',
        'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400'
      ];
      const selected = presets[Math.floor(Math.random() * presets.length)];
      setFormAvatarUrl(selected);
      setUploadMessage('✓ Imagem escaneada e integrada com sucesso!');
      setTimeout(() => setUploadMessage(''), 3000);
    }, 1500);
  };

  return (
    <div className="w-full">
      {/* 1. CARDS LIST VIEW */}
      {!selectedChar && !isCreating && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-white/5 gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#F4C430] font-sans flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#F4C430]" /> Seus Dossiês de Vigilância (JLU RPG)
              </h3>
              <p className="text-xs text-white/50">Crie, gerencie, evolua e exporte as fichas de super-heróis e vigilantes da Torre.</p>
            </div>
            <button
              id="user-create-sheet-btn"
              onClick={handleCreateNewClick}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#E30022] to-[#B0001A] text-white font-bold text-xs font-mono tracking-wider shadow-[0_4px_15px_rgba(227,0,34,0.3)] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Cadastrar Novo Dossiê
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mySheets.map((char) => {
              const originRule = rules.find(r => r.id === char.originId);
              return (
                <div
                  key={char.id}
                  onClick={() => setSelectedChar(char)}
                  className="group relative p-5 rounded-2xl border border-white/5 bg-white/5 hover:border-white/20 hover:bg-white/10 transition-all duration-300 cursor-pointer backdrop-blur-md flex gap-5 overflow-hidden"
                >
                  {/* Avatar section */}
                  <div className="w-24 h-24 rounded-xl overflow-hidden border border-white/10 shrink-0 relative">
                    <img 
                      src={char.avatarUrl} 
                      alt={char.codename} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-black/60 text-[9px] font-mono text-white">
                      TIER {char.tier || 'C'}
                    </div>
                  </div>

                  {/* Info section */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-lg font-bold text-white group-hover:text-[#F4C430] transition-colors truncate">
                          {char.codename}
                        </h4>
                        <span className="text-[10px] font-mono text-[#F4C430] bg-[#F4C430]/10 px-2 py-0.5 rounded border border-[#F4C430]/20 font-bold">
                          {char.powerLevel} PL
                        </span>
                      </div>
                      <p className="text-xs text-white/40 font-mono mt-0.5 truncate">Fisiologia: {char.origem || originRule?.name || 'Não Registrada'}</p>
                      <p className="text-xs text-white/60 line-clamp-2 mt-2 leading-relaxed">
                        {char.backstory || 'Nenhum detalhe biográfico fornecido.'}
                      </p>
                    </div>

                    <div className="flex gap-2 justify-end border-t border-white/5 pt-2 mt-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleEditClick(char); }}
                        className="p-1.5 rounded bg-white/5 hover:bg-[#F4C430]/15 text-[#F4C430] transition-colors cursor-pointer"
                        title="Editar Ficha"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); startLevelUpFlow(char); }}
                        className="p-1.5 rounded bg-white/5 hover:bg-emerald-500/15 text-emerald-400 transition-colors cursor-pointer"
                        title="Evoluir Atributos (PAX)"
                      >
                        <Award className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); generateAndCopyLink(char); }}
                        className="p-1.5 rounded bg-white/5 hover:bg-cyan-500/15 text-cyan-400 transition-colors cursor-pointer"
                        title="Copiar Link de Compartilhamento"
                      >
                        <Link className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. INDIVIDUAL DOSSIER DETAILED VIEW */}
      {selectedChar && !isEditing && !isCreating && !isLevelingUp && (
        <div className="space-y-6">
          {/* Detailed top buttons */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center pb-4 border-b border-white/10 gap-4">
            <button
              onClick={() => setSelectedChar(null)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 text-xs font-mono cursor-pointer border border-white/10"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#F4C430]" /> Retornar à Listagem
            </button>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleEditClick(selectedChar)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs font-mono cursor-pointer border border-white/10"
              >
                <Edit className="w-3.5 h-3.5 text-[#F4C430]" /> Ajustar Dossiê
              </button>
              
              <button
                onClick={() => startLevelUpFlow(selectedChar)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs font-mono cursor-pointer border border-white/10"
              >
                <Award className="w-3.5 h-3.5 text-emerald-400" /> Evoluir Atributos
              </button>

              <button
                onClick={() => triggerExportPdf(selectedChar)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#E30022] hover:bg-[#B0001A] text-white font-bold text-xs font-mono cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Exportar PDF
              </button>

              <button
                onClick={() => generateAndCopyLink(selectedChar)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 text-[#0A1128] font-bold text-xs font-mono cursor-pointer"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 animate-bounce" /> : <Link className="w-3.5 h-3.5" />}
                {copiedLink ? 'Link Copiado!' : 'Gerar Link'}
              </button>
            </div>
          </div>

          {/* Dossiê Content layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Column: Avatar & Core points */}
            <div className="p-6 rounded-2xl border border-white/5 bg-[#0A1128]/80 backdrop-blur-md space-y-6 flex flex-col items-center text-center relative">
              {/* Profile Image */}
              <div className="w-40 h-40 rounded-2xl overflow-hidden border border-[#F4C430]/30 shadow-[0_0_20px_rgba(244,196,48,0.2)] relative">
                <img 
                  src={selectedChar.avatarUrl} 
                  alt={selectedChar.codename} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white font-sans">{selectedChar.codename}</h3>
                <p className="text-xs uppercase font-mono text-[#F4C430] mt-1">Identidade Secreta: {selectedChar.secretIdentity || 'Não Mapeada'}</p>
                <p className="text-[10px] text-white/40 font-mono uppercase mt-1">Civil: {selectedChar.name || 'Ocultada'}</p>
                
                <div className="flex gap-2 justify-center mt-3">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#F4C430]">
                    Tier {selectedChar.tier || 'C'}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-cyan-400">
                    {selectedChar.paxTotal} PAX
                  </span>
                </div>
              </div>

              {/* Power Level Score Gauge */}
              <div className="w-full p-4 rounded-xl border border-[#E30022]/20 bg-[#E30022]/5">
                <span className="text-[10px] uppercase font-mono text-white/50 tracking-wider block">Nível de Poder Tático (PL)</span>
                <strong className="text-3xl text-[#E30022] font-mono font-black tracking-wider block mt-1 filter drop-shadow-[0_0_8px_rgba(227,0,34,0.4)]">
                  {selectedChar.powerLevel} <span className="text-xs text-white/40">PTS</span>
                </strong>
                <span className="text-[9px] font-mono text-white/40 block mt-2">Cálculo Autenticado Torre de Vigilância</span>
              </div>

              {/* Health Conditions indicators */}
              <div className="w-full text-left space-y-2 border-t border-white/5 pt-4">
                <h4 className="text-[10px] uppercase tracking-wider text-white/50 font-mono font-bold">Condições de Integridade</h4>
                <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono">
                  {Object.entries(selectedChar.condicoes || {}).map(([condName, condVal]) => (
                    <div 
                      key={condName} 
                      className={`px-2 py-1 rounded border transition-colors flex justify-between items-center ${
                        condVal 
                          ? 'bg-red-500/10 border-red-500/30 text-red-400 font-bold' 
                          : 'bg-white/5 border-white/5 text-white/40'
                      }`}
                    >
                      <span className="capitalize">{condName === 'gravementeFerido' ? 'Grav. Ferido' : condName}</span>
                      <span>{condVal ? '🔴' : '⚪'}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Synergies detailed view */}
              <div className="w-full space-y-2 text-left border-t border-white/5 pt-4">
                <h4 className="text-[10px] uppercase tracking-wider text-[#F4C430] font-mono font-bold flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#F4C430]" /> Sinergias Ativas ({detectActiveSynergies(selectedChar, rules).length})
                </h4>
                {detectActiveSynergies(selectedChar, rules).map((syn, idx) => (
                  <div key={idx} className="p-2.5 rounded bg-[#F4C430]/5 border border-[#F4C430]/15 text-[10px] leading-relaxed text-white/80 font-mono">
                    <strong>{syn.ruleNameA} + {syn.ruleNameB}</strong>
                    <p className="text-[9px] text-white/50 mt-1">Acoplagem perfeita detectada. +15 PTS táticos aplicados.</p>
                  </div>
                ))}
                {detectActiveSynergies(selectedChar, rules).length === 0 && (
                  <p className="text-[10px] font-mono text-white/30 italic">Nenhuma sinergia de habilidade ativa na ficha atual.</p>
                )}
              </div>
            </div>

            {/* Right Columns: Attributes, Traits & Bio */}
            <div className="md:col-span-2 space-y-6">
              {/* Attributes block */}
              <div className="p-6 rounded-2xl border border-white/5 bg-[#0A1128]/60 backdrop-blur-md">
                <h4 className="text-xs uppercase tracking-widest text-[#F4C430] font-mono mb-4 flex justify-between items-center">
                  <span>Parâmetros de Atributos Físicos</span>
                  <span className="text-[10px] text-white/40 normal-case">Escala RPG JLU Oficial</span>
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
                  {Object.entries(selectedChar.attributes).map(([attr, val]) => {
                    const valNum = val as number;
                    return (
                      <div key={attr} className="p-3 rounded-xl border border-white/5 bg-[#0A1128]/80 text-center relative group overflow-hidden">
                        <span className="block text-[9px] uppercase tracking-wider text-white/40 font-mono">{attr}</span>
                        <strong className="block text-xl text-white font-mono mt-1 group-hover:text-[#F4C430] transition-colors">{valNum}</strong>
                        <div className="w-full bg-white/5 h-1 mt-2 rounded overflow-hidden">
                          <div className="bg-[#F4C430] h-full" style={{ width: `${Math.min(100, (valNum / 20) * 100)}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Combat roll parameter overview */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-white/5 bg-[#0A1128]/60 font-mono">
                  <span className="text-[9px] text-white/40 block">DETERMINAÇÃO TOTAL</span>
                  <strong className="text-xl text-white block mt-1">{selectedChar.determinacaoTotal || 10} pts</strong>
                  <span className="text-[9px] text-white/30 block mt-1">
                    Base: {selectedChar.determinacaoBase} • Espírito: +{selectedChar.determinacaoModEspirito} • Comprada: {selectedChar.determinacaoComprado}
                  </span>
                </div>

                <div className="p-4 rounded-xl border border-white/5 bg-[#0A1128]/60 font-mono">
                  <span className="text-[9px] text-white/40 block">TESTE DE ATAQUE</span>
                  <strong className="text-xl text-[#E30022] block mt-1">+{selectedChar.ataqueTotal || 8}</strong>
                  <span className="text-[9px] text-white/30 block mt-1">
                    Base: {selectedChar.ataqueBase} • Precisão: +{selectedChar.ataquePrec} • Mod: +{selectedChar.ataqueMod}
                  </span>
                </div>

                <div className="p-4 rounded-xl border border-white/5 bg-[#0A1128]/60 font-mono">
                  <span className="text-[9px] text-white/40 block">VALOR DE DEFESA</span>
                  <strong className="text-xl text-cyan-400 block mt-1">{selectedChar.defesaTotal || 10} pts</strong>
                  <span className="text-[9px] text-white/30 block mt-1">
                    Base: {selectedChar.defesaBase} • Resistência: +{selectedChar.defesaResist} • Mod: +{selectedChar.defesaMod}
                  </span>
                </div>
              </div>

              {/* Damage and resistances summary bar */}
              <div className="p-4 rounded-xl border border-white/5 bg-[#0A1128]/80 font-mono text-xs flex justify-between items-center">
                <div>
                  <span className="text-[9px] text-white/40 block uppercase">Fórmula de Dano Ativo</span>
                  <strong className="text-white text-sm">{selectedChar.danoTotal || '1d8 + Potência'}</strong>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-white/40 block uppercase">Redução de Dano (R.D.)</span>
                  <strong className="text-emerald-400 text-sm">{selectedChar.reducaoDano || 0} de Absorção</strong>
                </div>
              </div>

              {/* Special descriptors block */}
              <div className="p-5 rounded-2xl border border-white/5 bg-[#0A1128]/60 space-y-3 font-mono text-xs">
                <h4 className="text-[10px] uppercase tracking-wider text-cyan-400 font-bold mb-2">Descritores Narrativos e Limitações</h4>
                
                {selectedChar.limitacao && (
                  <div>
                    <span className="text-[9px] text-white/40 block">LIMITAÇÃO / DESVANTAGEM</span>
                    <p className="text-white/80 mt-0.5">{selectedChar.limitacao}</p>
                  </div>
                )}
                
                {selectedChar.traco && (
                  <div>
                    <span className="text-[9px] text-white/40 block">TRAÇOS EXTRAS DE COMBUSTÃO</span>
                    <p className="text-white/80 mt-0.5">{selectedChar.traco}</p>
                  </div>
                )}

                {selectedChar.conhecimento && (
                  <div>
                    <span className="text-[9px] text-white/40 block">CONHECIMENTO E ESPECIALIDADES</span>
                    <p className="text-white/80 mt-0.5">{selectedChar.conhecimento}</p>
                  </div>
                )}
              </div>

              {/* Capabilities and hero modifiers */}
              {selectedChar.capacidadesHeroicas && selectedChar.capacidadesHeroicas.length > 0 && (
                <div className="p-5 rounded-2xl border border-white/5 bg-[#0A1128]/60 font-mono text-xs">
                  <h4 className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold mb-3">Capacidades Heróicas Customizadas</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedChar.capacidadesHeroicas.map((cap) => (
                      <div key={cap.id} className="p-3 rounded-lg bg-white/5 border border-white/5 flex justify-between items-center">
                        <strong className="text-white">{cap.name}</strong>
                        <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          {cap.paxSpent} PAX
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Special features (powers, equipments, magic, weakness) lists */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Powers list */}
                <div className="p-5 rounded-2xl border border-white/5 bg-[#0A1128]/60">
                  <h4 className="text-xs uppercase tracking-widest text-red-400 font-mono mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Superpoderes Catalisados
                  </h4>
                  <div className="space-y-2">
                    {selectedChar.powerIds.map(id => {
                      const power = rules.find(r => r.id === id);
                      return power ? (
                        <div key={id} className="p-2.5 rounded-lg border border-white/5 bg-white/5 text-xs">
                          <strong className="text-white block">{power.name}</strong>
                          <p className="text-[10px] text-white/50 mt-1 line-clamp-2">{power.description}</p>
                        </div>
                      ) : null;
                    })}
                    {selectedChar.powerIds.length === 0 && <p className="text-xs font-mono text-white/30 italic">Sem superpoderes nativos.</p>}
                  </div>
                </div>

                {/* Equipment list */}
                <div className="p-5 rounded-2xl border border-white/5 bg-[#0A1128]/60">
                  <h4 className="text-xs uppercase tracking-widest text-cyan-400 font-mono mb-3 flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5" /> Equipamentos / Arsenais
                  </h4>
                  <div className="space-y-2">
                    {selectedChar.equipmentIds.map(id => {
                      const eq = rules.find(r => r.id === id);
                      return eq ? (
                        <div key={id} className="p-2.5 rounded-lg border border-white/5 bg-white/5 text-xs">
                          <strong className="text-white block">{eq.name}</strong>
                          <p className="text-[10px] text-white/50 mt-1 line-clamp-2">{eq.description}</p>
                        </div>
                      ) : null;
                    })}
                    {selectedChar.equipmentIds.length === 0 && <p className="text-xs font-mono text-white/30 italic">Sem equipamentos de ataque.</p>}
                  </div>
                </div>

                {/* Weaknesses list */}
                <div className="p-5 rounded-2xl border border-white/5 bg-[#0A1128]/60">
                  <h4 className="text-xs uppercase tracking-widest text-emerald-400 font-mono mb-3 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" /> Fraquezas catalogadas
                  </h4>
                  <div className="space-y-2">
                    {selectedChar.weaknessIds.map(id => {
                      const weak = rules.find(r => r.id === id);
                      return weak ? (
                        <div key={id} className="p-2.5 rounded-lg border border-emerald-500/10 bg-emerald-500/5 text-xs">
                          <strong className="text-emerald-400 block">{weak.name}</strong>
                          <p className="text-[10px] text-white/50 mt-1 line-clamp-2">{weak.description}</p>
                        </div>
                      ) : null;
                    })}
                    {selectedChar.weaknessIds.length === 0 && <p className="text-xs font-mono text-white/30 italic">Sem vulnerabilidades catalogadas.</p>}
                  </div>
                </div>

                {/* Spells/Magic list */}
                <div className="p-5 rounded-2xl border border-white/5 bg-[#0A1128]/60">
                  <h4 className="text-xs uppercase tracking-widest text-purple-400 font-mono mb-3 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" /> Magias Dominadas
                  </h4>
                  <div className="space-y-2">
                    {selectedChar.spellIds.map(id => {
                      const spell = rules.find(r => r.id === id);
                      return spell ? (
                        <div key={id} className="p-2.5 rounded-lg border border-white/5 bg-white/5 text-xs">
                          <strong className="text-white block">{spell.name}</strong>
                          <p className="text-[10px] text-white/50 mt-1 line-clamp-2">{spell.description}</p>
                        </div>
                      ) : null;
                    })}
                    {selectedChar.spellIds.length === 0 && <p className="text-xs font-mono text-white/30 italic">Sem rituais místico-orbitais dominados.</p>}
                  </div>
                </div>
              </div>

              {/* Backstory & combat logs */}
              <div className="p-6 rounded-2xl border border-white/5 bg-[#0A1128]/60 space-y-4">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-white/50 font-mono mb-2">Relatório Biográfico (Backstory)</h4>
                  <p className="text-sm text-white/80 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5 font-sans whitespace-pre-wrap">
                    {selectedChar.backstory || 'Sem dados biográficos registrados nos canais da Liga.'}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider text-white/50 font-mono mb-2">Diretrizes de Engajamento de Combate</h4>
                  <p className="text-sm text-white/80 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5 font-sans whitespace-pre-wrap">
                    {selectedChar.combatNotes || 'Nenhuma diretriz estratégica anotada.'}
                  </p>
                </div>
              </div>

              {/* Danger zone delete */}
              <div className="p-4 rounded-2xl border border-red-500/20 bg-red-500/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <strong className="text-red-400 text-sm block">Excluir Dossiê de Vigilância</strong>
                  <span className="text-xs text-white/40">Esta ação apagará permanentemente esta ficha dos Arquivos de Dados da Torre de Vigilância.</span>
                </div>
                <button
                  id={`delete-sheet-btn-${selectedChar.id}`}
                  onClick={() => handleDeleteSheet(selectedChar.id)}
                  className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500 text-red-400 hover:text-white font-mono text-xs font-bold transition-all cursor-pointer border border-red-500/30 shrink-0"
                >
                  DELETAR FICHA
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. GUIDED LEVEL UP EVOLUTION FLOW MODAL */}
      {selectedChar && isLevelingUp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="w-full max-w-lg rounded-2xl border border-[#F4C430]/30 bg-[#0A1128] text-white p-6 shadow-[0_0_50px_rgba(244,196,48,0.2)] max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-[#F4C430]" />
                <div>
                  <h3 className="text-lg font-bold text-white font-sans">Evolução de Atributos (PAX)</h3>
                  <p className="text-xs text-white/50 font-mono">Evoluindo atributos de {selectedChar.codename} (+5 PAX de bônus)</p>
                </div>
              </div>
              <button
                onClick={() => setIsLevelingUp(false)}
                className="text-white/60 hover:text-white font-mono text-xs cursor-pointer"
              >
                [FECHAR]
              </button>
            </div>

            <div className="space-y-6">
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 leading-relaxed font-mono">
                ✓ Sincronização de combate estabelecida. Aloque seus <strong>{evolutionPoints} pontos de evolução</strong> adicionais diretamente nos parâmetros de atributos para consolidar seu progresso tático.
              </div>

              {/* Attribute Allocation Sliders or +/- */}
              <div className="space-y-4">
                {Object.entries(tempAttributes).map(([attr, val]) => {
                  const valNum = val as number;
                  const originalVal = selectedChar.attributes[attr as keyof Attributes];
                  const hasAdded = valNum > originalVal;

                  return (
                    <div key={attr} className="flex justify-between items-center p-3 rounded-xl border border-white/5 bg-white/5 font-mono">
                      <div>
                        <span className="block text-xs uppercase text-white/60">{attr}</span>
                        <span className="text-[10px] text-white/30 font-bold">Original: {originalVal}</span>
                      </div>

                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => {
                            if (valNum > originalVal) {
                              setTempAttributes(prev => ({ ...prev, [attr]: valNum - 1 }));
                              setEvolutionPoints(prev => prev + 1);
                            }
                          }}
                          disabled={valNum <= originalVal}
                          className="w-8 h-8 rounded bg-white/5 hover:bg-white/10 flex items-center justify-center text-white disabled:opacity-30 disabled:pointer-events-none cursor-pointer text-lg font-bold"
                        >
                          -
                        </button>
                        <span className={`text-base font-bold ${hasAdded ? 'text-[#F4C430]' : 'text-white'}`}>{valNum}</span>
                        <button
                          type="button"
                          onClick={() => {
                            if (evolutionPoints > 0) {
                              setTempAttributes(prev => ({ ...prev, [attr]: valNum + 1 }));
                              setEvolutionPoints(prev => prev - 1);
                            }
                          }}
                          disabled={evolutionPoints <= 0}
                          className="w-8 h-8 rounded bg-white/5 hover:bg-white/10 flex items-center justify-center text-white disabled:opacity-30 disabled:pointer-events-none cursor-pointer text-lg font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Evolution points summary */}
              <div className="flex justify-between items-center pt-4 border-t border-white/10 text-xs font-mono">
                <div>
                  <span className="block text-white/40 uppercase">Pontos Livres:</span>
                  <strong className={evolutionPoints > 0 ? 'text-[#F4C430] animate-pulse text-sm' : 'text-white text-sm'}>{evolutionPoints} Pontos</strong>
                </div>
                <button
                  onClick={saveLevelUp}
                  disabled={evolutionPoints > 0}
                  className="px-5 py-2.5 rounded-xl bg-[#F4C430] text-[#0A1128] font-bold disabled:opacity-40 disabled:pointer-events-none hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                >
                  CONFIRMAR EVOLUÇÃO (+5 PAX)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. CREATOR & EDITOR SCENARIO FORM */}
      {(isCreating || isEditing) && (
        <form onSubmit={handleSaveSheet} className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-white/10 gap-4">
            <div>
              <h3 className="text-xl font-bold text-white font-sans">
                {isEditing ? `Modificando Dossiê: ${formCodename}` : 'Cadastrar Novo Dossiê de Vigilância'}
              </h3>
              <p className="text-xs text-white/50 font-mono">Insira as especificações biológicas, táticas e alocações de PAX da Torre.</p>
            </div>
            <button
              type="button"
              onClick={() => { setIsEditing(false); setIsCreating(false); }}
              className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 font-mono text-xs cursor-pointer border border-white/5"
            >
              CANCELAR
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Core Identity, Portrait and PAX Info */}
            <div className="space-y-6 p-6 rounded-2xl border border-white/5 bg-[#0A1128]/80 backdrop-blur-md">
              <h4 className="text-xs uppercase tracking-widest text-[#F4C430] font-mono">1. Registro de Identidade e PAX</h4>
              
              <div className="space-y-4 text-xs font-mono">
                {/* Codename */}
                <div className="space-y-1">
                  <label className="block text-white/60">Codenome Operacional</label>
                  <input
                    type="text"
                    required
                    value={formCodename}
                    onChange={(e) => setFormCodename(e.target.value)}
                    className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-sans"
                    placeholder="Ex: Batman"
                  />
                </div>

                {/* Civil Name */}
                <div className="space-y-1">
                  <label className="block text-white/60">Nome de Batismo (Civil)</label>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-sans"
                    placeholder="Ex: Bruce Wayne"
                  />
                </div>

                {/* Secret Identity text */}
                <div className="space-y-1">
                  <label className="block text-white/60">Identidade Secreta (Texto do Jogo)</label>
                  <input
                    type="text"
                    value={formSecretIdentity}
                    onChange={(e) => setFormSecretIdentity(e.target.value)}
                    className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-sans"
                    placeholder="Ex: Identidade Conhecida pela Liga ou Ocultada"
                  />
                </div>

                {/* Tier Selection */}
                <div className="space-y-1">
                  <label className="block text-white/60">Tier Classificação (Escala de Poder)</label>
                  <select
                    value={formTier}
                    onChange={(e) => setFormTier(e.target.value as any)}
                    className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-sans"
                  >
                    <option value="D">Tier D - Nível de Rua (Mult. 0.8)</option>
                    <option value="C">Tier C - Nível Heróico (Mult. 1.0)</option>
                    <option value="B">Tier B - Campeão da Liga (Mult. 1.2)</option>
                    <option value="A">Tier A - Lenda Terrestre (Mult. 1.5)</option>
                    <option value="S">Tier S - Divindade / Cósmico (Mult. 2.0)</option>
                  </select>
                </div>

                {/* PAX Total & Available PAX */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-white/60">PAX Total</label>
                    <input
                      type="number"
                      required
                      value={formPaxTotal}
                      onChange={(e) => setFormPaxTotal(Number(e.target.value))}
                      className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-sans"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-white/60">PAX Disponíveis</label>
                    <input
                      type="number"
                      required
                      value={formPaxDisponiveis}
                      onChange={(e) => setFormPaxDisponiveis(Number(e.target.value))}
                      className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-sans"
                    />
                  </div>
                </div>

                {/* Origem e Arquétipo (Free fields) */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-white/60">Origem Histórica</label>
                    <input
                      type="text"
                      value={formOrigem}
                      onChange={(e) => setFormOrigem(e.target.value)}
                      className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-sans"
                      placeholder="Humano Treinado"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-white/60">Arquétipo</label>
                    <input
                      type="text"
                      value={formArquetipo}
                      onChange={(e) => setFormArquetipo(e.target.value)}
                      className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-sans"
                      placeholder="Mestre do Combate"
                    />
                  </div>
                </div>

                {/* Rule Origin select */}
                <div className="space-y-1">
                  <label className="block text-white/60">Fisiologia Regra Base (Para Sinergias)</label>
                  <select
                    value={formOriginId}
                    onChange={(e) => setFormOriginId(e.target.value)}
                    className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-sans"
                  >
                    {origins.map(o => (
                      <option key={o.id} value={o.id}>{o.name}</option>
                    ))}
                  </select>
                </div>

                {/* Character portrait upload representation */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <label className="block text-white/60">Retrato / Ilustração (URL)</label>
                  <input
                    type="text"
                    value={formAvatarUrl}
                    onChange={(e) => setFormAvatarUrl(e.target.value)}
                    className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:border-[#F4C430] outline-none font-sans"
                    placeholder="Cole a URL de uma arte..."
                  />

                  {/* Drag and drop simulation area */}
                  <div
                    onClick={simulateDragAndDrop}
                    className="p-4 rounded-xl border border-dashed border-white/10 bg-white/5 hover:bg-white/10 text-center transition-all cursor-pointer select-none"
                  >
                    <Upload className="w-5 h-5 text-white/40 mx-auto mb-1" />
                    <span className="block text-[10px] text-white/60 uppercase">Ou arraste arquivo aqui para escanear</span>
                    <span className="block text-[8px] text-white/30 mt-0.5">Sistemas de varredura bio-facial da Torre</span>
                  </div>

                  {uploadMessage && (
                    <div className="p-2 rounded bg-[#0A1128] text-[9px] text-emerald-400 border border-emerald-500/20 font-mono animate-pulse">
                      {uploadMessage}
                    </div>
                  )}

                  {/* Avatar Pre-sets preview links */}
                  <div className="flex gap-2 justify-center pt-2 overflow-x-auto">
                    {avatarPresets.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setFormAvatarUrl(preset.url)}
                        className="w-8 h-8 rounded overflow-hidden border border-white/10 hover:border-[#F4C430] transition-colors cursor-pointer shrink-0"
                        title={preset.name}
                      >
                        <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Parameters, Attributes, Capabilities and Checklists */}
            <div className="space-y-6 p-6 rounded-2xl border border-white/5 bg-[#0A1128]/80 backdrop-blur-md lg:col-span-2">
              <h4 className="text-xs uppercase tracking-widest text-[#F4C430] font-mono">2. Parâmetros de Atributos, Combate e Condições</h4>

              {/* Attributes block in form */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-mono text-white/60">Atributos Físicos e Intelectuais (Escala JLU)</label>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                  {Object.entries(formAttributes).map(([attr, val]) => (
                    <div key={attr} className="p-2.5 rounded-xl border border-white/5 bg-[#0A1128]/80 text-center relative font-mono">
                      <span className="block text-[9px] uppercase tracking-wider text-white/40">{attr}</span>
                      <input
                        type="number"
                        min="5"
                        max="25"
                        value={val}
                        onChange={(e) => {
                          const num = Number(e.target.value);
                          setFormAttributes(prev => ({ ...prev, [attr]: num }));
                        }}
                        className="w-full bg-transparent text-center text-base font-bold text-white focus:text-[#F4C430] outline-none py-1"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Combat Roll & Defense config */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/5 pt-4">
                {/* Determination */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 font-mono text-xs space-y-2">
                  <span className="text-[10px] font-bold text-cyan-400 block uppercase">Determinação</span>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] text-white/40 block">BASE</label>
                      <input 
                        type="number" 
                        value={formDeterminacaoBase} 
                        onChange={e => setFormDeterminacaoBase(Number(e.target.value))} 
                        className="w-full bg-[#0A1128] border border-white/10 rounded px-2 py-1 text-white outline-none" 
                      />
                    </div>
                    <div>
                      <label className="text-[9px] text-white/40 block">COMPRADA</label>
                      <input 
                        type="number" 
                        value={formDeterminacaoComprado} 
                        onChange={e => setFormDeterminacaoComprado(Number(e.target.value))} 
                        className="w-full bg-[#0A1128] border border-white/10 rounded px-2 py-1 text-white outline-none" 
                      />
                    </div>
                  </div>
                  <div className="text-[10px] text-white/60 bg-black/40 p-2 rounded">
                    <div>Total Calculado: <strong>{derivedDeterminacaoTotal} pts</strong></div>
                    <div className="text-[9px] text-white/40 mt-1">(Mod Espírito: +{derivedDeterminacaoModEspirito})</div>
                  </div>
                </div>

                {/* Attack Calculation */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 font-mono text-xs space-y-2">
                  <span className="text-[10px] font-bold text-red-400 block uppercase">Parâmetro de Ataque</span>
                  <div className="grid grid-cols-3 gap-1">
                    <div>
                      <label className="text-[8px] text-white/40 block">BASE</label>
                      <input 
                        type="number" 
                        value={formAtaqueBase} 
                        onChange={e => setFormAtaqueBase(Number(e.target.value))} 
                        className="w-full bg-[#0A1128] border border-white/10 rounded p-1 text-center text-white" 
                      />
                    </div>
                    <div>
                      <label className="text-[8px] text-white/40 block">PREC</label>
                      <input 
                        type="number" 
                        value={formAtaquePrec} 
                        onChange={e => setFormAtaquePrec(Number(e.target.value))} 
                        className="w-full bg-[#0A1128] border border-white/10 rounded p-1 text-center text-white" 
                      />
                    </div>
                    <div>
                      <label className="text-[8px] text-white/40 block">MOD</label>
                      <input 
                        type="number" 
                        value={formAtaqueMod} 
                        onChange={e => setFormAtaqueMod(Number(e.target.value))} 
                        className="w-full bg-[#0A1128] border border-white/10 rounded p-1 text-center text-white" 
                      />
                    </div>
                  </div>
                  <div className="text-[10px] text-white/60 bg-black/40 p-2 rounded text-center">
                    Ataque Final: <strong className="text-red-400">+{derivedAtaqueTotal}</strong>
                  </div>
                </div>

                {/* Defense Calculation */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 font-mono text-xs space-y-2">
                  <span className="text-[10px] font-bold text-emerald-400 block uppercase">Parâmetro de Defesa</span>
                  <div className="grid grid-cols-3 gap-1">
                    <div>
                      <label className="text-[8px] text-white/40 block">BASE</label>
                      <input 
                        type="number" 
                        value={formDefesaBase} 
                        onChange={e => setFormDefesaBase(Number(e.target.value))} 
                        className="w-full bg-[#0A1128] border border-white/10 rounded p-1 text-center text-white" 
                      />
                    </div>
                    <div>
                      <label className="text-[8px] text-white/40 block">AGIL</label>
                      <input 
                        type="number" 
                        value={formDefesaResist} 
                        onChange={e => setFormDefesaResist(Number(e.target.value))} 
                        className="w-full bg-[#0A1128] border border-white/10 rounded p-1 text-center text-white" 
                      />
                    </div>
                    <div>
                      <label className="text-[8px] text-white/40 block">MOD</label>
                      <input 
                        type="number" 
                        value={formDefesaMod} 
                        onChange={e => setFormDefesaMod(Number(e.target.value))} 
                        className="w-full bg-[#0A1128] border border-white/10 rounded p-1 text-center text-white" 
                      />
                    </div>
                  </div>
                  <div className="text-[10px] text-white/60 bg-black/40 p-2 rounded text-center">
                    Defesa Final: <strong className="text-emerald-400">{derivedDefesaTotal} pts</strong>
                  </div>
                </div>
              </div>

              {/* Damage & RD configuration */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 border-t border-white/5 pt-4 font-mono text-xs">
                <div>
                  <label className="block text-white/60 mb-1">Dado Dano</label>
                  <select
                    value={formDadoDano}
                    onChange={(e) => setFormDadoDano(e.target.value as any)}
                    className="w-full bg-[#0A1128] border border-white/10 rounded px-2 py-1.5 text-white outline-none"
                  >
                    <option value="d6">d6</option>
                    <option value="d8">d8</option>
                    <option value="d12">d12</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/60 mb-1">Soma Atributo</label>
                  <select
                    value={formDanoAtributo}
                    onChange={(e) => setFormDanoAtributo(e.target.value as any)}
                    className="w-full bg-[#0A1128] border border-white/10 rounded px-2 py-1.5 text-white outline-none"
                  >
                    <option value="potencia">Potência</option>
                    <option value="espirito">Espírito</option>
                    <option value="none">Nenhum</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/60 mb-1">Dano Bônus</label>
                  <input
                    type="number"
                    value={formDanoMod}
                    onChange={(e) => setFormDanoMod(Number(e.target.value))}
                    className="w-full bg-[#0A1128] border border-white/10 rounded px-2 py-1.5 text-white outline-none text-center"
                  />
                </div>
                <div>
                  <label className="block text-white/60 mb-1">Redução Dano (RD)</label>
                  <input
                    type="number"
                    value={formReducaoDano}
                    onChange={(e) => setFormReducaoDano(Number(e.target.value))}
                    className="w-full bg-[#0A1128] border border-white/10 rounded px-2 py-1.5 text-white outline-none text-center"
                  />
                </div>
              </div>

              {/* Conditions indicators checkboxes */}
              <div className="border-t border-white/5 pt-4 space-y-2">
                <label className="block text-[10px] uppercase font-mono text-white/60">Condições de Combate</label>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-2 text-[10px] font-mono">
                  {Object.entries(formCondicoes).map(([condName, condVal]) => (
                    <label 
                      key={condName} 
                      className={`flex items-center gap-2 p-2 rounded border cursor-pointer select-none transition-all ${
                        condVal 
                          ? 'bg-red-500/10 border-red-500/30 text-red-400' 
                          : 'bg-white/5 border-white/5 text-white/60 hover:bg-white/10'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={condVal}
                        onChange={(e) => setFormCondicoes(prev => ({ ...prev, [condName]: e.target.checked }))}
                        className="accent-red-500"
                      />
                      <span className="capitalize truncate">{condName === 'gravementeFerido' ? 'Grav. Ferido' : condName}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Special Descriptors inputs */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/5 pt-4 font-mono text-xs">
                <div className="space-y-1">
                  <label className="block text-white/60">Limitações / Vulnerabilidades</label>
                  <input
                    type="text"
                    value={formLimitacao}
                    onChange={(e) => setFormLimitacao(e.target.value)}
                    className="w-full bg-[#0A1128] border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:border-[#F4C430] outline-none"
                    placeholder="Ex: Radiação de Kryptonita"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-white/60">Traços e Talentos Extras</label>
                  <input
                    type="text"
                    value={formTraco}
                    onChange={(e) => setFormTraco(e.target.value)}
                    className="w-full bg-[#0A1128] border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:border-[#F4C430] outline-none"
                    placeholder="Ex: Sentidos Superiores"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-white/60">Conhecimentos / Ciências</label>
                  <input
                    type="text"
                    value={formConhecimento}
                    onChange={(e) => setFormConhecimento(e.target.value)}
                    className="w-full bg-[#0A1128] border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:border-[#F4C430] outline-none"
                    placeholder="Ex: Criminologia, História"
                  />
                </div>
              </div>

              {/* Dynamic Capacidades Heroicas creator list */}
              <div className="border-t border-white/5 pt-4 space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] uppercase text-[#F4C430] font-bold">Capacidades Heróicas Customizadas (PAX)</label>
                  <button
                    type="button"
                    onClick={handleAddCapacity}
                    className="flex items-center gap-1 text-[10px] font-bold bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded border border-cyan-500/20 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> ADICIONAR CAPACIDADE
                  </button>
                </div>
                
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {formCapacidadesHeroicas.map((cap) => (
                    <div key={cap.id} className="flex gap-3 items-center p-2 rounded bg-white/5 border border-white/5">
                      <input
                        type="text"
                        value={cap.name}
                        onChange={(e) => handleUpdateCapacity(cap.id, e.target.value, cap.paxSpent)}
                        className="flex-1 bg-[#0A1128] border border-white/10 rounded px-2 py-1 text-white text-xs outline-none focus:border-[#F4C430]"
                        placeholder="Nome da habilidade"
                      />
                      <div className="flex items-center gap-1.5 shrink-0">
                        <label className="text-[10px] text-white/40 uppercase font-bold">PAX:</label>
                        <input
                          type="number"
                          value={cap.paxSpent}
                          onChange={(e) => handleUpdateCapacity(cap.id, cap.name, Number(e.target.value))}
                          className="w-14 bg-[#0A1128] border border-white/10 rounded px-1.5 py-1 text-center text-white text-xs outline-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteCapacity(cap.id)}
                        className="p-1 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer border border-red-500/20"
                        title="Deletar Capacidade"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                  {formCapacidadesHeroicas.length === 0 && (
                    <p className="text-[10px] text-white/30 italic text-center py-2">Nenhuma capacidade customizada adicionada. Clique acima para registrar habilidades com PAX.</p>
                  )}
                </div>
              </div>

              {/* Multi-select check lists for rules catalog references */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/5">
                {/* Powers Selector */}
                <div className="p-4 rounded-xl border border-white/5 bg-[#0a1128]/50">
                  <h5 className="text-[10px] uppercase tracking-wider text-red-400 font-mono font-bold mb-2.5 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Catalisar Superpoderes Base
                  </h5>
                  <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                    {powers.map(p => (
                      <label key={p.id} className="flex items-start gap-2.5 p-2 rounded bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer text-xs font-mono">
                        <input
                          type="checkbox"
                          checked={formPowerIds.includes(p.id)}
                          onChange={() => togglePower(p.id)}
                          className="mt-0.5 accent-[#E30022]"
                        />
                        <div>
                          <strong className="text-white block text-[11px]">{p.name}</strong>
                          <span className="text-[9px] text-white/40 block mt-0.5">Custo: +{p.cost} pts</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Equipments Selector */}
                <div className="p-4 rounded-xl border border-white/5 bg-[#0a1128]/50">
                  <h5 className="text-[10px] uppercase tracking-wider text-cyan-400 font-mono font-bold mb-2.5 flex items-center gap-1">
                    <Shield className="w-3 h-3" /> Integrar Arsenais / Itens
                  </h5>
                  <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                    {equipments.map(e => (
                      <label key={e.id} className="flex items-start gap-2.5 p-2 rounded bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer text-xs font-mono">
                        <input
                          type="checkbox"
                          checked={formEquipmentIds.includes(e.id)}
                          onChange={() => toggleEquipment(e.id)}
                          className="mt-0.5 accent-cyan-400"
                        />
                        <div>
                          <strong className="text-white block text-[11px]">{e.name}</strong>
                          <span className="text-[9px] text-white/40 block mt-0.5">Custo: +{e.cost} pts</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Spells Selector */}
                <div className="p-4 rounded-xl border border-white/5 bg-[#0a1128]/50">
                  <h5 className="text-[10px] uppercase tracking-wider text-purple-400 font-mono font-bold mb-2.5 flex items-center gap-1">
                    <Award className="w-3 h-3" /> Dominar Rituais Arcanos
                  </h5>
                  <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                    {spells.map(s => (
                      <label key={s.id} className="flex items-start gap-2.5 p-2 rounded bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer text-xs font-mono">
                        <input
                          type="checkbox"
                          checked={formSpellIds.includes(s.id)}
                          onChange={() => toggleSpell(s.id)}
                          className="mt-0.5 accent-purple-400"
                        />
                        <div>
                          <strong className="text-white block text-[11px]">{s.name}</strong>
                          <span className="text-[9px] text-white/40 block mt-0.5">Custo: +{s.cost} pts</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Weakness Selector */}
                <div className="p-4 rounded-xl border border-white/5 bg-[#0a1128]/50">
                  <h5 className="text-[10px] uppercase tracking-wider text-emerald-400 font-mono font-bold mb-2.5 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Identificar Vulnerabilidades
                  </h5>
                  <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                    {weaknesses.map(w => (
                      <label key={w.id} className="flex items-start gap-2.5 p-2 rounded bg-emerald-500/10 border border-emerald-500/10 hover:bg-emerald-500/15 transition-colors cursor-pointer text-xs font-mono">
                        <input
                          type="checkbox"
                          checked={formWeaknessIds.includes(w.id)}
                          onChange={() => toggleWeakness(w.id)}
                          className="mt-0.5 accent-emerald-400"
                        />
                        <div>
                          <strong className="text-emerald-400 block text-[11px]">{w.name}</strong>
                          <span className="text-[9px] text-white/40 block mt-0.5">Custo: {w.cost} pts</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Backstory & Combat note text fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/5 text-xs font-mono">
                <div className="space-y-1">
                  <label className="block text-white/60">Análise de Trajetória (Backstory)</label>
                  <textarea
                    value={formBackstory}
                    onChange={(e) => setFormBackstory(e.target.value)}
                    rows={3}
                    className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-sans"
                    placeholder="Relate a origem secreta, tragédias formativas ou ideais éticos do herói..."
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-white/60">Diretrizes de Engajamento de Combate (Notas)</label>
                  <textarea
                    value={formCombatNotes}
                    onChange={(e) => setFormCombatNotes(e.target.value)}
                    rows={3}
                    className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-sans"
                    placeholder="Regras de tática recomendadas contra vilões recorrentes ou imunidades..."
                  />
                </div>
              </div>

              {/* Dynamic Formula Simulator score */}
              <div className="p-4 rounded-xl border border-[#F4C430]/20 bg-[#F4C430]/5 flex flex-col md:flex-row justify-between items-center gap-3 mt-4 font-mono">
                <div className="text-left">
                  <span className="text-[9px] uppercase tracking-wider text-white/40 block">Cálculo de Poder Dinâmico em Tempo Real (PL)</span>
                  <strong className="text-white text-xs font-bold">Calculando PAX consumidos, atributos físicos e bônus de tier do JLU RPG:</strong>
                </div>

                <div className="text-center md:text-right shrink-0">
                  <span className="text-[9px] text-white/40 block">NÍVEL DE PODER SIMULADO</span>
                  <strong className="text-2xl text-[#F4C430] font-black">{currentSimulatedFormPower} PL</strong>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => { setIsEditing(false); setIsCreating(false); }}
                  className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 font-mono text-xs cursor-pointer"
                >
                  ABORTAR EDIÇÃO
                </button>
                <button
                  type="submit"
                  id="save-sheet-submit-btn"
                  className="px-6 py-2.5 rounded-xl bg-[#F4C430] text-[#0A1128] font-bold font-mono text-xs hover:scale-[1.02] active:scale-95 transition-all cursor-pointer flex items-center gap-1.5 shadow-[0_4px_15px_rgba(244,196,48,0.2)]"
                >
                  <Save className="w-4 h-4" /> COMPILAR DOSSIÊ FINAL
                </button>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
