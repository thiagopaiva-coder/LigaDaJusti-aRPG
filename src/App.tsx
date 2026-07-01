/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  RuleItem, CharacterSheet, CalculationMultipliers, UserSession 
} from './types';
import { INITIAL_RULES, INITIAL_MULTIPLIERS, INITIAL_CHARACTERS, 
  calculateCharacterPowerLevel, detectActiveSynergies 
} from './data/initialData';
import LandingPage from './components/LandingPage';
import LoginScreen from './components/LoginScreen';
import UserDashboard from './components/UserDashboard';
import RulesConsultation from './components/RulesConsultation';
import AdminDashboard from './components/AdminDashboard';
import StarBackground from './components/StarBackground';
import { Shield, LogOut, BookOpen, User, Lock, Award, Sparkles, AlertTriangle, ArrowLeft } from 'lucide-react';

const BACKGROUND_IMAGE_PATH = '/src/assets/images/watchtower_background_1782867369545.jpg';

export default function App() {
  // 1. Core States
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [currentView, setCurrentView] = useState<'landing' | 'login' | 'workspace'>('landing');
  const [workspaceTab, setWorkspaceTab] = useState<'sheets' | 'rules' | 'admin'>('sheets');

  // Database States
  const [rules, setRules] = useState<RuleItem[]>([]);
  const [multipliers, setMultipliers] = useState<CalculationMultipliers>(INITIAL_MULTIPLIERS);
  const [characters, setCharacters] = useState<CharacterSheet[]>([]);

  // Share viewing link state
  const [viewingSharedSheetId, setViewingSharedSheetId] = useState<string | null>(null);

  // 2. Initialize and Load Database from LocalStorage
  useEffect(() => {
    // Check if we are viewing a shared sheet in URL parameters (?viewSheet=...)
    const params = new URLSearchParams(window.location.search);
    const viewId = params.get('viewSheet');
    if (viewId) {
      setViewingSharedSheetId(viewId);
    }

    // Load Rules
    const storedRules = localStorage.getItem('arquivos_torre_rules');
    let activeRules = INITIAL_RULES;
    if (storedRules) {
      try {
        activeRules = JSON.parse(storedRules);
      } catch (e) {
        console.error('Error parsing rules', e);
      }
    }
    setRules(activeRules);

    // Load Multipliers
    const storedMults = localStorage.getItem('arquivos_torre_multipliers');
    let activeMults = INITIAL_MULTIPLIERS;
    if (storedMults) {
      try {
        activeMults = JSON.parse(storedMults);
      } catch (e) {
        console.error('Error parsing multipliers', e);
      }
    }
    setMultipliers(activeMults);

    // Load Characters
    const storedChars = localStorage.getItem('arquivos_torre_characters');
    let activeChars = INITIAL_CHARACTERS;
    if (storedChars) {
      try {
        activeChars = JSON.parse(storedChars);
      } catch (e) {
        console.error('Error parsing characters', e);
      }
    }

    // Recalculate character power levels based on latest rules and formulas
    const recalculated = activeChars.map(char => {
      const powerLevel = calculateCharacterPowerLevel(char, activeRules, activeMults);
      return { ...char, powerLevel };
    });

    setCharacters(recalculated);
  }, []);

  // Save states to localStorage when updated
  const saveRulesToDb = (newRules: RuleItem[]) => {
    setRules(newRules);
    localStorage.setItem('arquivos_torre_rules', JSON.stringify(newRules));

    // Recalculate all character sheets dynamically with the updated rules library
    const updatedChars = characters.map(char => {
      const powerLevel = calculateCharacterPowerLevel(char, newRules, multipliers);
      return { ...char, powerLevel };
    });
    setCharacters(updatedChars);
    localStorage.setItem('arquivos_torre_characters', JSON.stringify(updatedChars));
  };

  const saveMultipliersToDb = (newMults: CalculationMultipliers) => {
    setMultipliers(newMults);
    localStorage.setItem('arquivos_torre_multipliers', JSON.stringify(newMults));

    // Recalculate all character sheets dynamically with new mathematical weights
    const updatedChars = characters.map(char => {
      const powerLevel = calculateCharacterPowerLevel(char, rules, newMults);
      return { ...char, powerLevel };
    });
    setCharacters(updatedChars);
    localStorage.setItem('arquivos_torre_characters', JSON.stringify(updatedChars));
  };

  const saveCharactersToDb = (newChars: CharacterSheet[]) => {
    setCharacters(newChars);
    localStorage.setItem('arquivos_torre_characters', JSON.stringify(newChars));
  };

  const resetAllDatabase = () => {
    localStorage.removeItem('arquivos_torre_rules');
    localStorage.removeItem('arquivos_torre_multipliers');
    localStorage.removeItem('arquivos_torre_characters');

    // Reset components to default seeds
    setRules(INITIAL_RULES);
    setMultipliers(INITIAL_MULTIPLIERS);

    const defaultRecalculated = INITIAL_CHARACTERS.map(char => {
      const powerLevel = calculateCharacterPowerLevel(char, INITIAL_RULES, INITIAL_MULTIPLIERS);
      return { ...char, powerLevel };
    });
    setCharacters(defaultRecalculated);
  };

  // Find the character sheet being viewed as a guest
  const sharedSheet = useMemo(() => {
    if (!viewingSharedSheetId) return null;
    return characters.find(c => c.id === viewingSharedSheetId) || null;
  }, [viewingSharedSheetId, characters]);

  // Handle Logins
  const handleLoginSuccess = (session: UserSession) => {
    setCurrentUser(session);
    setCurrentView('workspace');
    // Default administrators to admin panel, standard users to sheets
    setWorkspaceTab(session.role === 'admin' ? 'admin' : 'sheets');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('landing');
  };

  // 3. RENDER WORKSPACE HEADER
  const renderWorkspaceHeader = () => {
    if (!currentUser) return null;
    return (
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center border-b border-white/10 backdrop-blur-md bg-[#0A1128]/80 rounded-b-2xl mb-8 gap-4">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-[#F4C430] filter drop-shadow-[0_0_8px_rgba(244,196,48,0.5)]" />
          <div>
            <h1 className="font-sans text-xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#F4C430] to-white">
              ARQUIVOS DA TORRE
            </h1>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#F4C430]/75 font-mono">
              Operador: {currentUser.name}
            </p>
          </div>
        </div>

        {/* View Navigation Switchers */}
        <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
          <button
            id="tab-sheets-btn"
            onClick={() => setWorkspaceTab('sheets')}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-bold tracking-wide transition-all duration-300 cursor-pointer ${
              workspaceTab === 'sheets'
                ? 'bg-[#E30022] text-white shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            Dossiês de Fichas
          </button>
          <button
            id="tab-rules-btn"
            onClick={() => setWorkspaceTab('rules')}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-bold tracking-wide transition-all duration-300 cursor-pointer ${
              workspaceTab === 'rules'
                ? 'bg-[#E30022] text-white shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            Banco de Diretrizes
          </button>
          
          {currentUser.role === 'admin' && (
            <button
              id="tab-admin-btn"
              onClick={() => setWorkspaceTab('admin')}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-bold tracking-wide transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                workspaceTab === 'admin'
                  ? 'bg-[#F4C430] text-[#0A1128] shadow-md'
                  : 'text-[#F4C430]/90 hover:text-white hover:bg-white/5'
              }`}
            >
              Painel Admin
            </button>
          )}
        </div>

        {/* User logout section */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/5 hover:bg-[#E30022]/15 hover:text-red-400 border border-white/10 text-xs font-mono transition-all duration-300 cursor-pointer text-white/80"
          >
            <LogOut className="w-3.5 h-3.5" />
            ENCERRAR CONEXÃO
          </button>
        </div>
      </header>
    );
  };

  // 4. SHARED DOSSIER VIEW (PUBLIC GAME MASTER READ-ONLY GUEST MODE)
  if (viewingSharedSheetId) {
    return (
      <div 
        className="relative min-h-screen flex flex-col items-center justify-center text-[#F8F9FA] bg-[#0A1128] px-4 py-8 overflow-hidden"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(27, 42, 78, 0.8) 0%, rgba(10, 17, 40, 0.95) 100%), url(${BACKGROUND_IMAGE_PATH})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <StarBackground />
        <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-[#E30022] rounded-full filter blur-[150px] opacity-10 pointer-events-none"></div>

        <div className="w-full max-w-4xl relative z-10 space-y-6">
          {/* Logo Head */}
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-[#F4C430]" />
              <h1 className="text-sm font-bold font-mono tracking-widest text-[#F4C430]">
                ARQUIVOS DA TORRE • COMPARTILHAMENTO DE DOSSIÊ SECRETO
              </h1>
            </div>

            <button
              onClick={() => {
                // Clear query parameters
                window.history.pushState({}, document.title, window.location.pathname);
                setViewingSharedSheetId(null);
                setCurrentView('landing');
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/5 hover:bg-white/10 text-xs font-mono text-white transition-all cursor-pointer border border-white/10"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#F4C430]" /> Retornar à Base
            </button>
          </div>

          {sharedSheet ? (
            <div className="p-8 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xl shadow-2xl grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Left Column: Picture & Power score */}
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-48 h-48 rounded-2xl overflow-hidden border border-[#F4C430]/30 shadow-lg">
                  <img src={sharedSheet.avatarUrl} alt={sharedSheet.codename} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>

                <div>
                  <h2 className="text-3xl font-extrabold text-white font-sans">{sharedSheet.codename}</h2>
                  <p className="text-xs uppercase tracking-wider text-white/50 mt-1">Nome Civil: {sharedSheet.name || 'Desconhecido'}</p>
                  <span className="inline-block mt-2 px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-[#F4C430]">
                    Classificação: Nível {sharedSheet.level}
                  </span>
                </div>

                {/* Simulated Power Gauge */}
                <div className="w-full p-4 rounded-xl border border-[#E30022]/20 bg-[#E30022]/10">
                  <span className="text-[10px] uppercase font-mono text-white/40 block">Escala de Combate</span>
                  <strong className="text-3xl text-[#E30022] font-mono block mt-1 filter drop-shadow-[0_0_10px_rgba(227,0,34,0.4)]">
                    {sharedSheet.powerLevel} <span className="text-xs text-white/50">PTS</span>
                  </strong>
                  <span className="text-[9px] font-mono text-white/30 block mt-1">Calculado pelo Servidor Orbital</span>
                </div>

                {/* Shared Synergies display */}
                <div className="w-full space-y-1 text-left border-t border-white/5 pt-4">
                  <p className="text-[10px] uppercase font-mono text-[#F4C430] font-bold">Análise de Sinergias ({detectActiveSynergies(sharedSheet, rules).length})</p>
                  {detectActiveSynergies(sharedSheet, rules).map((syn, idx) => (
                    <div key={idx} className="p-2 rounded bg-[#F4C430]/5 border border-[#F4C430]/15 text-[10px] font-mono text-white/90">
                      <strong>{syn.ruleNameA} + {syn.ruleNameB}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Columns: Stats, powers & backstory */}
              <div className="md:col-span-2 space-y-6">
                {/* Physical stats */}
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-[#F4C430] font-mono mb-3">Atributos Primários</h4>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                    {Object.entries(sharedSheet.attributes).map(([attr, val]) => (
                      <div key={attr} className="p-2 rounded-xl bg-white/5 border border-white/5 text-center font-mono">
                        <span className="block text-[8px] uppercase tracking-wider text-white/40">{attr}</span>
                        <strong className="text-sm text-white">{val}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lists of details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl border border-white/5 bg-white/5">
                    <strong className="text-red-400 font-mono uppercase block mb-2">Superpoderes Registrados</strong>
                    <p className="text-white/80 leading-relaxed font-sans">
                      {sharedSheet.powerIds.map(id => rules.find(r => r.id === id)?.name).filter(Boolean).join(', ') || 'Nenhum superpoder ativo.'}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-white/5 bg-white/5">
                    <strong className="text-cyan-400 font-mono uppercase block mb-2">Arsenais & Armas</strong>
                    <p className="text-white/80 leading-relaxed font-sans">
                      {sharedSheet.equipmentIds.map(id => rules.find(r => r.id === id)?.name).filter(Boolean).join(', ') || 'Nenhum item tático carregado.'}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-[#E30022]/10 bg-[#E30022]/5">
                    <strong className="text-emerald-400 font-mono uppercase block mb-2">Vulnerabilidades Críticas</strong>
                    <p className="text-emerald-400/90 leading-relaxed font-sans">
                      {sharedSheet.weaknessIds.map(id => rules.find(r => r.id === id)?.name).filter(Boolean).join(', ') || 'Sem fraquezas catalogadas.'}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-white/5 bg-white/5">
                    <strong className="text-purple-400 font-mono uppercase block mb-2">Poderes Arcanos</strong>
                    <p className="text-white/80 leading-relaxed font-sans">
                      {sharedSheet.spellIds.map(id => rules.find(r => r.id === id)?.name).filter(Boolean).join(', ') || 'Sem magias registradas.'}
                    </p>
                  </div>
                </div>

                {/* Backstory */}
                <div className="p-4 rounded-xl border border-white/5 bg-white/5 space-y-2">
                  <strong className="text-white/60 font-mono uppercase block text-xs">Biografia e Origem (Dossiê)</strong>
                  <p className="text-xs text-white/80 leading-relaxed font-sans whitespace-pre-wrap">{sharedSheet.backstory || 'Nenhum arquivo biográfico anexado.'}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
              <AlertTriangle className="w-12 h-12 text-[#F4C430] mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white font-sans">Ficha Não Localizada</h3>
              <p className="text-xs text-white/50 font-mono mt-1">O código de identificação do dossiê não corresponde a nenhum herói nos servidores.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div 
      className="relative min-h-screen flex flex-col text-[#F8F9FA] bg-[#0A1128] overflow-x-hidden font-sans"
      style={{
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(27, 42, 78, 0.8) 0%, rgba(10, 17, 40, 0.95) 100%), url(${BACKGROUND_IMAGE_PATH})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <StarBackground />
      {/* 5. LANDING PAGE VIEW */}
      {currentView === 'landing' && (
        <LandingPage 
          onLoginClick={() => setCurrentView('login')} 
          backgroundUrl={BACKGROUND_IMAGE_PATH}
        />
      )}

      {/* 6. LOGIN VIEW */}
      {currentView === 'login' && (
        <LoginScreen 
          onLoginSuccess={handleLoginSuccess}
          onBackToLanding={() => setCurrentView('landing')}
          backgroundUrl={BACKGROUND_IMAGE_PATH}
        />
      )}

      {/* 7. AUTHENTICATED WORKSPACE CONTAINER */}
      {currentView === 'workspace' && currentUser && (
        <div className="w-full flex-1 flex flex-col max-w-7xl mx-auto px-6 pb-12 relative z-10">
          {renderWorkspaceHeader()}

          {/* Active Workspace Workspaces */}
          <main className="flex-1">
            {/* Dynamic tabs controller */}
            {workspaceTab === 'sheets' && (
              <UserDashboard 
                characters={characters}
                rules={rules}
                multipliers={multipliers}
                onUpdateCharacters={saveCharactersToDb}
                currentUserRole={currentUser.role}
                currentUsername={currentUser.username}
              />
            )}

            {workspaceTab === 'rules' && (
              <RulesConsultation rules={rules} />
            )}

            {workspaceTab === 'admin' && currentUser.role === 'admin' && (
              <AdminDashboard 
                rules={rules}
                onUpdateRules={saveRulesToDb}
                characters={characters}
                multipliers={multipliers}
                onUpdateMultipliers={saveMultipliersToDb}
                onResetDatabase={resetAllDatabase}
              />
            )}
          </main>
        </div>
      )}
    </div>
  );
}
