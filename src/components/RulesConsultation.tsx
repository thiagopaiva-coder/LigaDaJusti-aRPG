/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, Book, Sparkles, Shield, AlertTriangle, ShieldAlert, Swords, Heart, Activity } from 'lucide-react';
import { RuleItem, RuleCategory } from '../types';

interface RulesConsultationProps {
  rules: RuleItem[];
}

export default function RulesConsultation({ rules }: RulesConsultationProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<RuleCategory | 'all'>('all');
  const [selectedRule, setSelectedRule] = useState<RuleItem | null>(null);

  const categories: { value: RuleCategory | 'all'; label: string; icon: React.ReactNode; color: string }[] = [
    { value: 'all', label: 'Todos', icon: <Book className="w-4 h-4" />, color: 'border-white/20 bg-white/5 text-white' },
    { value: 'origens', label: 'Origens', icon: <Activity className="w-4 h-4" />, color: 'border-[#F4C430]/30 bg-[#F4C430]/10 text-[#F4C430]' },
    { value: 'poderes', label: 'Poderes', icon: <Sparkles className="w-4 h-4" />, color: 'border-[#E30022]/30 bg-[#E30022]/10 text-[#E30022]' },
    { value: 'fraquezas', label: 'Fraquezas', icon: <AlertTriangle className="w-4 h-4" />, color: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400' },
    { value: 'equipamentos', label: 'Equipamentos', icon: <Shield className="w-4 h-4" />, color: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400' },
    { value: 'magias', label: 'Magias', icon: <ShieldAlert className="w-4 h-4" />, color: 'border-purple-500/30 bg-purple-500/10 text-purple-400' },
    { value: 'combate', label: 'Regras de Combate', icon: <Swords className="w-4 h-4" />, color: 'border-orange-500/30 bg-orange-500/10 text-orange-400' }
  ];

  const filteredRules = useMemo(() => {
    return rules.filter(rule => {
      const matchesCategory = selectedCategory === 'all' || rule.category === selectedCategory;
      const matchesSearch = rule.name.toLowerCase().includes(search.toLowerCase()) || 
                            rule.description.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [rules, selectedCategory, search]);

  const getCategoryBadge = (category: RuleCategory) => {
    switch (category) {
      case 'origens': return <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-mono bg-[#F4C430]/10 text-[#F4C430] border border-[#F4C430]/20">Origem</span>;
      case 'poderes': return <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-mono bg-[#E30022]/10 text-red-400 border border-[#E30022]/20">Poder</span>;
      case 'fraquezas': return <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Fraqueza</span>;
      case 'equipamentos': return <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Equipamento</span>;
      case 'magias': return <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20">Magia</span>;
      case 'combate': return <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-mono bg-orange-500/10 text-orange-400 border border-orange-500/20">Combate</span>;
    }
  };

  return (
    <div className="w-full">
      {/* Search and Category Filter Block */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          {/* Search bar */}
          <div className="relative flex-1 w-full">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
              <Search className="w-5 h-5" />
            </div>
            <input
              id="rules-search-input"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-[#0A1128]/60 border border-white/10 rounded-xl text-[#F8F9FA] placeholder-white/40 text-sm focus:border-[#F4C430] outline-none font-mono"
              placeholder="Pesquisar diretriz, poder, arma, fraqueza, regra..."
            />
          </div>

          <div className="text-xs text-white/40 font-mono w-full md:w-auto shrink-0 text-right">
            Sincronizado: <span className="text-[#F4C430]">{filteredRules.length}</span> diretrizes ativas
          </div>
        </div>

        {/* Categories Scroller */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                id={`rules-cat-${cat.value}`}
                onClick={() => setSelectedCategory(cat.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-medium cursor-pointer transition-all duration-200 shrink-0 select-none ${
                  isSelected 
                    ? 'border-[#F4C430] bg-[#F4C430]/15 text-[#F4C430] shadow-[0_0_10px_rgba(244,196,48,0.2)]'
                    : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Rules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredRules.map((rule) => (
          <div
            key={rule.id}
            onClick={() => setSelectedRule(rule)}
            className="group p-5 rounded-2xl border border-white/5 bg-white/5 hover:border-white/20 transition-all duration-300 cursor-pointer flex flex-col justify-between hover:bg-white/10 backdrop-blur-md"
          >
            <div>
              <div className="flex justify-between items-start gap-2 mb-3">
                {getCategoryBadge(rule.category)}
                {rule.cost !== 0 && (
                  <span className={`text-[11px] font-mono font-bold ${rule.cost > 0 ? 'text-[#F4C430]' : 'text-red-400'}`}>
                    {rule.cost > 0 ? `+${rule.cost}` : rule.cost} Pts
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-[#F8F9FA] group-hover:text-[#F4C430] transition-colors mb-2">
                {rule.name}
              </h3>
              <p className="text-xs text-white/60 line-clamp-3 leading-relaxed mb-4">
                {rule.description}
              </p>
            </div>

            {/* Render minor attributes list or synergy label */}
            <div className="border-t border-white/5 pt-3 mt-auto flex items-center justify-between text-[10px] font-mono text-white/40">
              <span>VALOR DE COMBATE: <strong className="text-white">{rule.powerValue}</strong></span>
              {rule.synergies && rule.synergies.length > 0 && (
                <span className="text-[#F4C430] flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#F4C430]" /> Sinergia Ativa
                </span>
              )}
            </div>
          </div>
        ))}

        {filteredRules.length === 0 && (
          <div className="col-span-full py-16 text-center rounded-2xl border border-dashed border-white/10 bg-white/5 backdrop-blur-sm">
            <Book className="w-10 h-10 text-white/20 mx-auto mb-3" />
            <p className="text-sm text-white/60 font-mono">Nenhuma diretriz de defesa localizada com os parâmetros informados.</p>
            <button
              onClick={() => { setSearch(''); setSelectedCategory('all'); }}
              className="mt-4 text-xs font-bold text-[#F4C430] hover:underline cursor-pointer font-mono"
            >
              Restaurar Filtros de Busca
            </button>
          </div>
        )}
      </div>

      {/* Holographic Detailed Drawer/Modal */}
      {selectedRule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
          <div 
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0A1128] text-white p-6 shadow-[0_0_50px_rgba(244,196,48,0.15)] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex justify-between items-start border-b border-white/10 pb-4 mb-4">
              <div>
                <div className="mb-1">{getCategoryBadge(selectedRule.category)}</div>
                <h3 className="text-xl font-bold text-[#F4C430]">{selectedRule.name}</h3>
              </div>
              <button
                onClick={() => setSelectedRule(null)}
                className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer font-mono text-xs"
              >
                [FECHAR]
              </button>
            </div>

            {/* Content Body */}
            <div className="space-y-5">
              <div>
                <h4 className="text-xs uppercase tracking-wider text-white/50 font-mono mb-1.5">Descrição Operacional</h4>
                <p className="text-sm text-white/80 leading-relaxed font-sans bg-white/5 p-4 rounded-xl border border-white/5">
                  {selectedRule.description}
                </p>
              </div>

              {/* Attributes Bonus */}
              {selectedRule.attributeBonus && Object.keys(selectedRule.attributeBonus).length > 0 && (
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-white/50 font-mono mb-2">Bônus de Atributos Físicos</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {Object.entries(selectedRule.attributeBonus).map(([attr, bonus]) => {
                      const bonusNum = bonus as number;
                      return (
                        <div key={attr} className="p-2 rounded-xl border border-white/5 bg-white/5 text-center">
                          <span className="block text-[10px] uppercase text-white/40 font-mono">{attr}</span>
                          <span className="text-sm font-mono font-bold text-[#F4C430]">{bonusNum > 0 ? `+${bonusNum}` : bonusNum}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Synergy Specs */}
              {selectedRule.synergies && selectedRule.synergies.length > 0 && (
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#F4C430] font-mono mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#F4C430]" />
                    Sinergias Tecnológicas / Temáticas
                  </h4>
                  <div className="space-y-1.5">
                    {selectedRule.synergies.map((synId) => {
                      const synRule = rules.find(r => r.id === synId);
                      return (
                        <div key={synId} className="px-3 py-2 rounded-lg bg-[#F4C430]/5 border border-[#F4C430]/15 text-xs text-white/90 flex justify-between items-center">
                          <span>Sinergia com: <strong>{synRule ? synRule.name : synId}</strong></span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#F4C430]/10 text-[#F4C430] border border-[#F4C430]/20 font-mono uppercase">Combinável</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Technical Specifications */}
              <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-4 text-xs font-mono">
                <div>
                  <span className="block text-white/40 uppercase">Custo de Criação:</span>
                  <strong className={selectedRule.cost > 0 ? 'text-[#F4C430]' : selectedRule.cost < 0 ? 'text-red-400' : 'text-white'}>
                    {selectedRule.cost > 0 ? `+${selectedRule.cost}` : selectedRule.cost === 0 ? 'Livre' : selectedRule.cost} Pontos
                  </strong>
                </div>
                <div>
                  <span className="block text-white/40 uppercase">Valor de Combate Base:</span>
                  <strong className="text-white">{selectedRule.powerValue}</strong>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setSelectedRule(null)}
                className="px-5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium text-xs font-mono cursor-pointer"
              >
                Retornar ao Computador Central
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
