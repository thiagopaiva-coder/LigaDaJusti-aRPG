/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { RuleItem, RuleCategory, CalculationMultipliers, CharacterSheet } from '../types';
import { 
  Plus, Edit2, Trash2, Settings, Users, Database, Image, Sparkles, 
  RefreshCw, CheckCircle, Save, Info, AlertCircle, TrendingUp
} from 'lucide-react';

interface AdminDashboardProps {
  rules: RuleItem[];
  onUpdateRules: (rules: RuleItem[]) => void;
  characters: CharacterSheet[];
  multipliers: CalculationMultipliers;
  onUpdateMultipliers: (multipliers: CalculationMultipliers) => void;
  onResetDatabase: () => void;
}

interface DemoUser {
  id: string;
  name: string;
  username: string;
  role: 'admin' | 'user';
  status: 'Ativo' | 'Inativo';
}

export default function AdminDashboard({
  rules,
  onUpdateRules,
  characters,
  multipliers,
  onUpdateMultipliers,
  onResetDatabase
}: AdminDashboardProps) {
  // Tabs
  const [activeTab, setActiveTab] = useState<'crud' | 'math' | 'users' | 'assets'>('crud');

  // CRUD State
  const [editingRule, setEditingRule] = useState<RuleItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  // Form State for Rules
  const [formCategory, setFormCategory] = useState<RuleCategory>('poderes');
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formCost, setFormCost] = useState(0);
  const [formPowerValue, setFormPowerValue] = useState(10);
  const [formAttrPotencia, setFormAttrPotencia] = useState(0);
  const [formAttrPrecisao, setFormAttrPrecisao] = useState(0);
  const [formAttrAgilidade, setFormAttrAgilidade] = useState(0);
  const [formAttrResistencia, setFormAttrResistencia] = useState(0);
  const [formAttrMente, setFormAttrMente] = useState(0);
  const [formAttrEspirito, setFormAttrEspirito] = useState(0);
  const [formSynergyInput, setFormSynergyInput] = useState('');

  // Math State
  const [mathAttrWeight, setMathAttrWeight] = useState(multipliers.attributeBaseWeight);
  const [mathPowerWeight, setMathPowerWeight] = useState(multipliers.powerWeight);
  const [mathEqWeight, setMathEqWeight] = useState(multipliers.equipmentWeight);
  const [mathSpellWeight, setMathSpellWeight] = useState(multipliers.spellWeight);
  const [mathOriginWeight, setMathOriginWeight] = useState(multipliers.originBonusWeight);
  const [mathSynergyMult, setMathSynergyMult] = useState(multipliers.synergyMultiplier);
  const [mathSaveSuccess, setMathSaveSuccess] = useState(false);

  // Demo Users State
  const [users, setUsers] = useState<DemoUser[]>([
    { id: '1', name: 'Bruce Wayne', username: 'bruce.wayne', role: 'admin', status: 'Ativo' },
    { id: '2', name: 'Clark Kent', username: 'clark.kent', role: 'user', status: 'Ativo' },
    { id: '3', name: 'Diana de Temiscira', username: 'diana.temiscira', role: 'user', status: 'Ativo' },
    { id: '4', name: 'Barry Allen', username: 'barry.allen', role: 'user', status: 'Ativo' }
  ]);
  const [newUserMsg, setNewUserMsg] = useState('');

  // Global Assets State
  const [assets, setAssets] = useState<{ id: string; name: string; url: string; category: string }[]>([
    { id: '1', name: 'Símbolo do Superman (Esperança)', url: 'https://images.unsplash.com/photo-1620336655055-088d06e36bf0?w=400', category: 'Brasão' },
    { id: '2', name: 'Símbolo do Morcego', url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400', category: 'Brasão' },
    { id: '3', name: 'Fundo da Batcaverna', url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800', category: 'Cenário' }
  ]);
  const [newAssetName, setNewAssetName] = useState('');
  const [newAssetUrl, setNewAssetUrl] = useState('');
  const [newAssetCat, setNewAssetCat] = useState('Avatar');
  const [assetSuccessMsg, setAssetSuccessMsg] = useState('');

  // Diagnostic State
  const [diagnosticMsg, setDiagnosticMsg] = useState('');

  // Handler functions for CRUD
  const resetForm = () => {
    setFormCategory('poderes');
    setFormName('');
    setFormDescription('');
    setFormCost(0);
    setFormPowerValue(10);
    setFormAttrPotencia(0);
    setFormAttrPrecisao(0);
    setFormAttrAgilidade(0);
    setFormAttrResistencia(0);
    setFormAttrMente(0);
    setFormAttrEspirito(0);
    setFormSynergyInput('');
    setEditingRule(null);
    setIsAddingNew(false);
  };

  const handleEditClick = (rule: RuleItem) => {
    setEditingRule(rule);
    setIsAddingNew(false);
    setFormCategory(rule.category);
    setFormName(rule.name);
    setFormDescription(rule.description);
    setFormCost(rule.cost);
    setFormPowerValue(rule.powerValue);
    setFormAttrPotencia(rule.attributeBonus?.potencia || 0);
    setFormAttrPrecisao(rule.attributeBonus?.precisao || 0);
    setFormAttrAgilidade(rule.attributeBonus?.agilidade || 0);
    setFormAttrResistencia(rule.attributeBonus?.resistencia || 0);
    setFormAttrMente(rule.attributeBonus?.mente || 0);
    setFormAttrEspirito(rule.attributeBonus?.espirito || 0);
    setFormSynergyInput(rule.synergies ? rule.synergies.join(', ') : '');
  };

  const handleSaveRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formDescription.trim()) return;

    // Parse synergies
    const parsedSynergies = formSynergyInput
      ? formSynergyInput.split(',').map(s => s.trim()).filter(s => s.length > 0)
      : undefined;

    const attributeBonus: any = {};
    if (formAttrPotencia) attributeBonus.potencia = formAttrPotencia;
    if (formAttrPrecisao) attributeBonus.precisao = formAttrPrecisao;
    if (formAttrAgilidade) attributeBonus.agilidade = formAttrAgilidade;
    if (formAttrResistencia) attributeBonus.resistencia = formAttrResistencia;
    if (formAttrMente) attributeBonus.mente = formAttrMente;
    if (formAttrEspirito) attributeBonus.espirito = formAttrEspirito;

    const newRule: RuleItem = {
      id: editingRule ? editingRule.id : `rule_${Date.now()}`,
      category: formCategory,
      name: formName,
      description: formDescription,
      cost: Number(formCost),
      powerValue: Number(formPowerValue),
      attributeBonus: Object.keys(attributeBonus).length > 0 ? attributeBonus : undefined,
      synergies: parsedSynergies
    };

    let updatedRules: RuleItem[];
    if (editingRule) {
      updatedRules = rules.map(r => r.id === editingRule.id ? newRule : r);
    } else {
      updatedRules = [newRule, ...rules];
    }

    onUpdateRules(updatedRules);
    resetForm();
  };

  const handleDeleteRule = (id: string) => {
    const updated = rules.filter(r => r.id !== id);
    onUpdateRules(updated);
    setShowDeleteConfirm(null);
  };

  // Math formula save
  const handleSaveMath = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateMultipliers({
      attributeBaseWeight: Number(mathAttrWeight),
      powerWeight: Number(mathPowerWeight),
      equipmentWeight: Number(mathEqWeight),
      spellWeight: Number(mathSpellWeight),
      originBonusWeight: Number(mathOriginWeight),
      synergyMultiplier: Number(mathSynergyMult)
    });
    setMathSaveSuccess(true);
    setTimeout(() => setMathSaveSuccess(false), 3000);
  };

  // Diagnostic test
  const runIntegrityDiagnostics = () => {
    setDiagnosticMsg('Processando diagnóstico...');
    setTimeout(() => {
      const orphans: string[] = [];
      characters.forEach(char => {
        const allItemIds = [char.originId, ...char.powerIds, ...char.equipmentIds, ...char.spellIds, ...char.weaknessIds];
        allItemIds.forEach(id => {
          if (id && !rules.some(r => r.id === id)) {
            orphans.push(`Ficha [${char.codename}] refere a regra inexistente [${id}]`);
          }
        });
      });

      if (orphans.length === 0) {
        setDiagnosticMsg(`✓ Diagnóstico OK. Integridade de dados de 100%. Total de ${rules.length} regras e ${characters.length} fichas correlacionadas com sucesso.`);
      } else {
        setDiagnosticMsg(`⚠ Problemas de Integridade localizados:\n${orphans.join('\n')}`);
      }
    }, 1200);
  };

  // Handle Demo User creation/toggling
  const toggleUserStatus = (userId: string) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: u.status === 'Ativo' ? 'Inativo' : 'Ativo' } : u));
  };

  // Handle Asset upload simulation
  const handleAddAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAssetName.trim() || !newAssetUrl.trim()) return;

    setAssets([
      ...assets,
      {
        id: `asset_${Date.now()}`,
        name: newAssetName,
        url: newAssetUrl,
        category: newAssetCat
      }
    ]);
    setNewAssetName('');
    setNewAssetUrl('');
    setAssetSuccessMsg('Asset registrado com sucesso no banco global!');
    setTimeout(() => setAssetSuccessMsg(''), 3000);
  };

  return (
    <div className="w-full flex flex-col md:flex-row gap-6">
      {/* Sidebar Navigation inside Dashboard */}
      <div className="w-full md:w-64 shrink-0 space-y-2">
        <button
          onClick={() => { setActiveTab('crud'); resetForm(); }}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
            activeTab === 'crud'
              ? 'border-[#F4C430] bg-[#F4C430]/10 text-[#F4C430] shadow-[0_0_15px_rgba(244,196,48,0.1)]'
              : 'border-white/5 bg-white/5 text-white/70 hover:bg-white/10'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>CRUD de Regras</span>
        </button>

        <button
          onClick={() => { setActiveTab('math'); resetForm(); }}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
            activeTab === 'math'
              ? 'border-[#E30022] bg-[#E30022]/10 text-red-400 shadow-[0_0_15px_rgba(227,0,34,0.1)]'
              : 'border-white/5 bg-white/5 text-white/70 hover:bg-white/10'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Fórmulas Matemáticas</span>
        </button>

        <button
          onClick={() => { setActiveTab('users'); resetForm(); }}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
            activeTab === 'users'
              ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
              : 'border-white/5 bg-white/5 text-white/70 hover:bg-white/10'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Usuários e Integridade</span>
        </button>

        <button
          onClick={() => { setActiveTab('assets'); resetForm(); }}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
            activeTab === 'assets'
              ? 'border-purple-500/30 bg-purple-500/10 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.1)]'
              : 'border-white/5 bg-white/5 text-white/70 hover:bg-white/10'
          }`}
        >
          <Image className="w-4 h-4" />
          <span>Upload de Assets Globais</span>
        </button>

        <div className="pt-6 border-t border-white/5">
          <button
            onClick={() => {
              if (window.confirm('Deseja realmente restaurar as regras e fichas originais da Torre? Todas as modificações locais serão apagadas.')) {
                onResetDatabase();
              }
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 text-red-400 text-xs font-mono transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reiniciar Banco de Dados
          </button>
        </div>
      </div>

      {/* Main Workspace Area */}
      <div className="flex-1 p-6 rounded-2xl border border-white/10 bg-[#0A1128]/40 backdrop-blur-md">
        {/* TAB 1: CRUD OF RULES */}
        {activeTab === 'crud' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <div>
                <h3 className="text-lg font-bold text-[#F4C430] flex items-center gap-2">
                  <Database className="w-5 h-5 text-[#F4C430]" />
                  Painel de Controle de Regras e Diretrizes
                </h3>
                <p className="text-xs text-white/50">Crie, altere ou exclua poderes, itens, fraquezas ou origens para as fichas do RPG.</p>
              </div>
              {!isAddingNew && !editingRule && (
                <button
                  id="admin-add-rule-btn"
                  onClick={() => setIsAddingNew(true)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F4C430] hover:bg-[#E2B325] text-[#0A1128] font-bold text-xs font-mono transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Nova Diretriz
                </button>
              )}
            </div>

            {/* Form for Add/Edit */}
            {(isAddingNew || editingRule) && (
              <form onSubmit={handleSaveRule} className="p-5 rounded-xl border border-white/10 bg-white/5 space-y-4">
                <h4 className="text-sm font-bold text-[#F4C430] font-mono">
                  {editingRule ? `EDITANDO: ${editingRule.name}` : 'CRIAR NOVA DIRETRIZ OPERACIONAL'}
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Category select */}
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-white/50 mb-1">Categoria</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value as RuleCategory)}
                      className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:border-[#F4C430] outline-none"
                    >
                      <option value="origens">Origens</option>
                      <option value="poderes">Poderes</option>
                      <option value="fraquezas">Fraquezas</option>
                      <option value="equipamentos">Equipamentos</option>
                      <option value="magias">Magias</option>
                      <option value="combate">Regras de Combate</option>
                    </select>
                  </div>

                  {/* Name Input */}
                  <div className="md:col-span-2">
                    <label className="block text-[10px] uppercase font-mono text-white/50 mb-1">Nome do Item/Regra</label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none"
                      placeholder="Ex: Armadura de Kryptonita Sintética"
                    />
                  </div>
                </div>

                {/* Description Input */}
                <div>
                  <label className="block text-[10px] uppercase font-mono text-white/50 mb-1">Descrição Detalhada / Efeitos Mecânicos</label>
                  <textarea
                    required
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    rows={3}
                    className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none"
                    placeholder="Especifique o funcionamento, bônus de dados e limitações de combate..."
                  />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {/* Cost */}
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-white/50 mb-1">Custo em Pontos</label>
                    <input
                      type="number"
                      value={formCost}
                      onChange={(e) => setFormCost(Number(e.target.value))}
                      className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-mono"
                    />
                  </div>

                  {/* Combat Power value */}
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-white/50 mb-1">Valor de Combate Base</label>
                    <input
                      type="number"
                      value={formPowerValue}
                      onChange={(e) => setFormPowerValue(Number(e.target.value))}
                      className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-mono"
                    />
                  </div>

                  {/* Synergies */}
                  <div className="col-span-2">
                    <label className="block text-[10px] uppercase font-mono text-white/50 mb-1">Sinergias (IDs separados por vírgula)</label>
                    <input
                      type="text"
                      value={formSynergyInput}
                      onChange={(e) => setFormSynergyInput(e.target.value)}
                      className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-mono"
                      placeholder="ex: eq_utility_belt, pow_flight"
                    />
                  </div>
                </div>

                {/* Attribute modifiers inside form */}
                <div className="border-t border-white/5 pt-3">
                  <p className="text-[10px] uppercase font-mono text-white/40 mb-2">Bônus de Atributos Concedido (Opcional)</p>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                    <div>
                      <span className="block text-[8px] font-mono text-white/60 text-center uppercase">Potência</span>
                      <input type="number" value={formAttrPotencia} onChange={e => setFormAttrPotencia(Number(e.target.value))} className="w-full bg-[#0A1128] border border-white/5 rounded text-center text-xs font-mono text-white outline-none focus:border-[#F4C430] py-1" />
                    </div>
                    <div>
                      <span className="block text-[8px] font-mono text-white/60 text-center uppercase">Precisão</span>
                      <input type="number" value={formAttrPrecisao} onChange={e => setFormAttrPrecisao(Number(e.target.value))} className="w-full bg-[#0A1128] border border-white/5 rounded text-center text-xs font-mono text-white outline-none focus:border-[#F4C430] py-1" />
                    </div>
                    <div>
                      <span className="block text-[8px] font-mono text-white/60 text-center uppercase">Agilidade</span>
                      <input type="number" value={formAttrAgilidade} onChange={e => setFormAttrAgilidade(Number(e.target.value))} className="w-full bg-[#0A1128] border border-white/5 rounded text-center text-xs font-mono text-white outline-none focus:border-[#F4C430] py-1" />
                    </div>
                    <div>
                      <span className="block text-[8px] font-mono text-white/60 text-center uppercase">Resistência</span>
                      <input type="number" value={formAttrResistencia} onChange={e => setFormAttrResistencia(Number(e.target.value))} className="w-full bg-[#0A1128] border border-white/5 rounded text-center text-xs font-mono text-white outline-none focus:border-[#F4C430] py-1" />
                    </div>
                    <div>
                      <span className="block text-[8px] font-mono text-white/60 text-center uppercase">Mente</span>
                      <input type="number" value={formAttrMente} onChange={e => setFormAttrMente(Number(e.target.value))} className="w-full bg-[#0A1128] border border-white/5 rounded text-center text-xs font-mono text-white outline-none focus:border-[#F4C430] py-1" />
                    </div>
                    <div>
                      <span className="block text-[8px] font-mono text-white/60 text-center uppercase">Espírito</span>
                      <input type="number" value={formAttrEspirito} onChange={e => setFormAttrEspirito(Number(e.target.value))} className="w-full bg-[#0A1128] border border-white/5 rounded text-center text-xs font-mono text-white outline-none focus:border-[#F4C430] py-1" />
                    </div>
                  </div>
                </div>

                {/* Form actions */}
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 font-mono text-xs cursor-pointer"
                  >
                    CANCELAR
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#F4C430] text-[#0A1128] font-mono text-xs font-bold hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" /> SALVAR DIRETRIZ
                  </button>
                </div>
              </form>
            )}

            {/* Rules Listing with CRUD Actions */}
            <div className="overflow-x-auto rounded-xl border border-white/5 bg-[#0A1128]/40">
              <table className="w-full border-collapse text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 text-white/60">
                    <th className="p-3">ID / Categoria</th>
                    <th className="p-3">Diretriz</th>
                    <th className="p-3 text-center">Custo Pts</th>
                    <th className="p-3 text-center">Vlr Combate</th>
                    <th className="p-3 text-right">Operações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {rules.map((rule) => (
                    <tr key={rule.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-3">
                        <span className="block text-[10px] text-white/40">{rule.id}</span>
                        <span className="inline-block px-1.5 py-0.5 rounded text-[9px] uppercase tracking-wider bg-white/5 text-white/70 border border-white/10 mt-1">
                          {rule.category}
                        </span>
                      </td>
                      <td className="p-3">
                        <strong className="text-white block text-sm font-sans mb-0.5">{rule.name}</strong>
                        <span className="text-[10px] text-white/50 line-clamp-1 font-sans">{rule.description}</span>
                      </td>
                      <td className="p-3 text-center font-bold text-white">
                        {rule.cost > 0 ? `+${rule.cost}` : rule.cost}
                      </td>
                      <td className="p-3 text-center font-bold text-[#F4C430]">{rule.powerValue}</td>
                      <td className="p-3 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleEditClick(rule)}
                            className="p-1.5 rounded bg-white/5 hover:bg-[#F4C430]/10 hover:text-[#F4C430] text-white/70 transition-all cursor-pointer"
                            title="Editar Diretriz"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          
                          {showDeleteConfirm === rule.id ? (
                            <div className="flex items-center gap-1 bg-[#E30022]/10 border border-[#E30022]/20 px-1.5 py-0.5 rounded">
                              <span className="text-[8px] text-[#E30022] font-bold uppercase animate-pulse">Confirmar?</span>
                              <button
                                onClick={() => handleDeleteRule(rule.id)}
                                className="text-[#E30022] hover:text-white bg-[#E30022] hover:bg-[#B0001A] px-1 py-0.5 rounded text-[8px] font-bold cursor-pointer"
                              >
                                SIM
                              </button>
                              <button
                                onClick={() => setShowDeleteConfirm(null)}
                                className="text-white/60 hover:text-white px-1 py-0.5 rounded text-[8px] cursor-pointer"
                              >
                                NÃO
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setShowDeleteConfirm(rule.id)}
                              className="p-1.5 rounded bg-white/5 hover:bg-[#E30022]/10 hover:text-[#E30022] text-white/70 transition-all cursor-pointer"
                              title="Deletar Diretriz"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: MATHEMATICAL FORMULAS MODELING */}
        {activeTab === 'math' && (
          <form onSubmit={handleSaveMath} className="space-y-6">
            <div className="pb-4 border-b border-white/5">
              <h3 className="text-lg font-bold text-[#E30022] flex items-center gap-2">
                <Settings className="w-5 h-5 text-[#E30022]" />
                Área de Modelagem de Fórmulas Matemáticas
              </h3>
              <p className="text-xs text-white/50">Configure os pesos e coeficientes que o computador principal usa para calcular os Níveis de Poder das Fichas.</p>
            </div>

            {mathSaveSuccess && (
              <div className="p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-[#F8F9FA] flex items-center gap-2 text-xs font-mono">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                ✓ Modelo matemático atualizado e recompilado com sucesso. Todas as fichas foram recalculadas em tempo real!
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column: Input Sliders */}
              <div className="space-y-5 p-5 rounded-xl border border-white/5 bg-[#0A1128]/60">
                <h4 className="text-xs uppercase tracking-widest text-[#F4C430] font-mono mb-2">Coeficientes de Poder</h4>

                {/* Attribute base weight */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Peso Base dos Atributos (por ponto)</span>
                    <strong className="text-[#F4C430]">{mathAttrWeight}x</strong>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="30"
                    value={mathAttrWeight}
                    onChange={(e) => setMathAttrWeight(Number(e.target.value))}
                    className="w-full accent-[#F4C430]"
                  />
                  <span className="block text-[10px] text-white/40">Multiplica a soma de Força, Destreza, Const, etc.</span>
                </div>

                {/* Power multiplier */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Multiplicador de Poderes Ativos</span>
                    <strong className="text-[#E30022]">{mathPowerWeight}x</strong>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    value={mathPowerWeight}
                    onChange={(e) => setMathPowerWeight(Number(e.target.value))}
                    className="w-full accent-[#E30022]"
                  />
                  <span className="block text-[10px] text-white/40">Peso aplicado ao Valor de Combate de cada superpoder ativo.</span>
                </div>

                {/* Equipment multiplier */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Multiplicador de Armas/Equipamentos</span>
                    <strong className="text-cyan-400">{mathEqWeight}x</strong>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="30"
                    value={mathEqWeight}
                    onChange={(e) => setMathEqWeight(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                  <span className="block text-[10px] text-white/40">Peso aplicado ao valor tático de itens tecnológicos ou relíquias.</span>
                </div>

                {/* Spell multiplier */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Multiplicador de Magias/Feitiços</span>
                    <strong className="text-purple-400">{mathSpellWeight}x</strong>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="30"
                    value={mathSpellWeight}
                    onChange={(e) => setMathSpellWeight(Number(e.target.value))}
                    className="w-full accent-purple-400"
                  />
                  <span className="block text-[10px] text-white/40">Peso do arcano na determinação da potência tática mística.</span>
                </div>

                {/* Origin Bonus multiplier */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Multiplicador de Bônus de Origem</span>
                    <strong className="text-[#F4C430]">{mathOriginWeight}x</strong>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="40"
                    value={mathOriginWeight}
                    onChange={(e) => setMathOriginWeight(Number(e.target.value))}
                    className="w-full accent-[#F4C430]"
                  />
                  <span className="block text-[10px] text-white/40">Garante peso exponencial à sua herança/treinamento biológico básico.</span>
                </div>
              </div>

              {/* Right Column: Dynamic Simulator Explanation */}
              <div className="space-y-5 p-5 rounded-xl border border-white/5 bg-[#0A1128]/80 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-white/50 font-mono mb-3">Impacto nos heróis de teste</h4>
                  
                  <div className="space-y-3">
                    {characters.map(char => {
                      // Sum attributes
                      const sumAttrs = Object.values(char.attributes).reduce((a, b) => a + b, 0);
                      // Estimate power levels with the sliding attributes
                      const tierMultiplier = {
                        'D': 0.8,
                        'C': 1.0,
                        'B': 1.2,
                        'A': 1.5,
                        'S': 2.0
                      }[char.tier || 'C'] || 1.0;

                      const simulatedPL = Math.round(
                        (sumAttrs * mathAttrWeight +
                         (char.originId ? 30 * mathOriginWeight : 0) + // Mock Origin default power of 30
                         (char.powerIds.length * 20 * mathPowerWeight) + // Mock Power default
                         (char.equipmentIds.length * 10 * mathEqWeight) // Mock Equip default
                        ) * tierMultiplier
                      );

                      return (
                        <div key={char.id} className="p-3 rounded-lg bg-white/5 border border-white/5 flex justify-between items-center">
                          <div>
                            <strong className="text-[#F8F9FA] block text-sm">{char.codename}</strong>
                            <span className="text-[10px] text-white/40 font-mono">Tier {char.tier || 'C'} • {char.name}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] text-white/40 font-mono uppercase block">Poder Estimado</span>
                            <strong className="text-lg text-[#F4C430] font-mono">{simulatedPL} Pts</strong>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-3 rounded-lg border border-[#F4C430]/20 bg-[#F4C430]/5 text-[10px] leading-relaxed text-white/70 font-mono mt-4">
                    <Info className="w-3.5 h-3.5 text-[#F4C430] inline mr-1.5 shrink-0 align-text-bottom" />
                    <strong>EQUAÇÃO DA TORRE:</strong> <br />
                    PL = <code>[Σ(Atributos) * {mathAttrWeight}] + [OrigemVal * {mathOriginWeight}] + [Σ(PoderVal) * {mathPowerWeight}] + [Σ(EquipVal) * {mathEqWeight}] + [Σ(MagiaVal) * {mathSpellWeight}] + [Σ(SinergiaVal)] * Multiplicador_Nível</code>
                  </div>
                </div>

                <button
                  id="admin-save-math-btn"
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#E30022] to-[#B0001A] text-white text-xs font-mono font-bold hover:shadow-[0_0_15px_rgba(227,0,34,0.3)] active:scale-95 transition-all cursor-pointer"
                >
                  RECOMPILAR MODELO MATEMÁTICO
                </button>
              </div>
            </div>
          </form>
        )}

        {/* TAB 3: USERS & INTEGRITY DIAGNOSTIC */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="pb-4 border-b border-white/5">
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                <Users className="w-5 h-5 text-cyan-400" />
                Gerenciamento de Usuários e Integridade do Banco
              </h3>
              <p className="text-xs text-white/50">Monitore as credenciais de simulação da Torre de Vigilância e valide as ligações lógicas entre fichas e poderes.</p>
            </div>

            {/* Simulated Users List */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider text-white/50 font-mono">Agentes com Sincronia de Acesso</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {users.map((user) => (
                  <div key={user.id} className="p-4 rounded-xl border border-white/5 bg-[#0A1128]/80 flex justify-between items-center">
                    <div>
                      <strong className="text-white text-sm block">{user.name}</strong>
                      <span className="text-[10px] text-white/50 font-mono">ID: {user.username} • Role: <strong className="text-cyan-400">{user.role}</strong></span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-mono ${
                        user.status === 'Ativo' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-white/5 text-white/40 border border-white/10'
                      }`}>
                        {user.status}
                      </span>
                      <button
                        onClick={() => toggleUserStatus(user.id)}
                        className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-[10px] font-mono text-white transition-all cursor-pointer border border-white/10"
                      >
                        Alternar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Database diagnostics and logs */}
            <div className="space-y-3 pt-4 border-t border-white/5">
              <h4 className="text-xs uppercase tracking-wider text-white/50 font-mono">Verificação Completa de Integridade de Dados</h4>
              <div className="p-5 rounded-xl border border-white/10 bg-white/5 space-y-4">
                <p className="text-xs text-white/70 leading-relaxed">
                  Antes de cada missão tática, o computador principal da Torre realiza uma varredura nas ligações das fichas de heróis para garantir que nenhuma fórmula de poder ou arma mítica de uma ficha aponte para regras inexistentes ou obsoletas no diretório de regras.
                </p>

                {diagnosticMsg && (
                  <pre className="p-3.5 rounded-lg border border-white/10 bg-[#0A1128] text-xs font-mono text-white/90 overflow-x-auto whitespace-pre-wrap">
                    {diagnosticMsg}
                  </pre>
                )}

                <button
                  onClick={runIntegrityDiagnostics}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-[#0A1128] font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <TrendingUp className="w-4 h-4" /> Executar Varredura Lógica do Banco
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: THEME ASSETS UPLOAD MOCK */}
        {activeTab === 'assets' && (
          <div className="space-y-6">
            <div className="pb-4 border-b border-white/5">
              <h3 className="text-lg font-bold text-purple-400 flex items-center gap-2">
                <Image className="w-5 h-5 text-purple-400" />
                Upload de Recursos Visuais e Temáticos Globais
              </h3>
              <p className="text-xs text-white/50">Registre ilustrações oficiais de heróis, brasões ou cenários do espaço para que os jogadores usem em suas fichas de RPG.</p>
            </div>

            {assetSuccessMsg && (
              <div className="p-3.5 rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300 flex items-center gap-2 text-xs font-mono">
                <CheckCircle className="w-4 h-4 text-purple-400" />
                {assetSuccessMsg}
              </div>
            )}

            {/* Upload Area Mock */}
            <form onSubmit={handleAddAsset} className="p-5 rounded-xl border border-white/10 bg-white/5 space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-[#F4C430] font-mono">Adicionar Novo Asset no Servidor de Arquivos</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-mono text-white/50 mb-1">Nome do Asset</label>
                  <input
                    type="text"
                    required
                    value={newAssetName}
                    onChange={(e) => setNewAssetName(e.target.value)}
                    className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none"
                    placeholder="Ex: Emblema do Flash (Speedforce)"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[10px] uppercase font-mono text-white/50 mb-1">Endereço do Arquivo (URL da Imagem / CDN)</label>
                  <input
                    type="text"
                    required
                    value={newAssetUrl}
                    onChange={(e) => setNewAssetUrl(e.target.value)}
                    className="w-full bg-[#0A1128] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-[#F4C430] outline-none font-mono"
                    placeholder="https://images.unsplash.com/photo-..."
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <div>
                  <label className="block text-[10px] uppercase font-mono text-white/50 mb-1">Tipo de Asset</label>
                  <select
                    value={newAssetCat}
                    onChange={(e) => setNewAssetCat(e.target.value)}
                    className="bg-[#0A1128] border border-white/10 rounded-lg px-3 py-1.5 text-xs font-mono text-white focus:border-[#F4C430] outline-none"
                  >
                    <option value="Avatar">Avatar / Retrato do Herói</option>
                    <option value="Brasão">Emblema / Símbolo</option>
                    <option value="Cenário">Cenário da Ficha</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Registrar Recurso Visual
                </button>
              </div>
            </form>

            {/* Asset Library representation */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider text-white/50 font-mono">Biblioteca de Assets no Computador da Torre</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {assets.map((asset) => (
                  <div key={asset.id} className="p-3 rounded-xl border border-white/5 bg-[#0A1128]/80 flex gap-3 items-center">
                    <img 
                      src={asset.url} 
                      alt={asset.name} 
                      className="w-12 h-12 object-cover rounded-lg border border-white/10 shrink-0" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="overflow-hidden">
                      <strong className="text-white text-xs block truncate" title={asset.name}>{asset.name}</strong>
                      <span className="text-[9px] uppercase font-mono text-purple-400 block mt-0.5">{asset.category}</span>
                      <span className="text-[8px] font-mono text-white/30 block truncate mt-0.5">{asset.url}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
