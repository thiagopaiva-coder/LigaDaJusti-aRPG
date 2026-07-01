/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, BookOpen, UserCheck, Zap, Download, Globe } from 'lucide-react';
import StarBackground from './StarBackground';

interface LandingPageProps {
  onLoginClick: () => void;
  backgroundUrl: string;
}

export default function LandingPage({ onLoginClick, backgroundUrl }: LandingPageProps) {
  return (
    <div 
      className="relative min-h-screen flex flex-col text-[#F8F9FA] bg-[#0A1128] overflow-hidden"
      style={{
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(27, 42, 78, 0.8) 0%, rgba(10, 17, 40, 0.95) 100%), url(${backgroundUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <StarBackground />

      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#E30022] rounded-full filter blur-[150px] opacity-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#F4C430] rounded-full filter blur-[150px] opacity-10 pointer-events-none"></div>

      {/* Header */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-5 flex justify-between items-center border-b border-white/10 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-[#F4C430] filter drop-shadow-[0_0_8px_rgba(244,196,48,0.5)]" />
          <div>
            <h1 className="font-sans text-xl md:text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#F4C430] via-white to-[#F4C430]">
              ARQUIVOS DA TORRE
            </h1>
            <p className="text-[9px] uppercase tracking-[0.2em] text-[#F4C430]/75 font-mono font-bold">Watchtower Computer v3.9</p>
          </div>
        </div>

        <button
          id="login-btn-header"
          onClick={onLoginClick}
          className="sleek-btn-red px-5 py-2 text-xs font-mono font-bold uppercase transition-all duration-300 cursor-pointer"
        >
          Acessar Computador Principal
        </button>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-1 flex flex-col justify-center items-center px-6 py-12 md:py-20 text-center max-w-5xl mx-auto w-full">
        {/* Holographic Orb badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F4C430]/30 bg-[#F4C430]/10 text-xs text-[#F4C430] mb-8 animate-pulse font-mono tracking-wider uppercase font-bold">
          <Globe className="w-4 h-4 text-[#F4C430]" />
          Transmissão Segura Ativa • Órbita Terrestre Baixa
        </div>

        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight max-w-4xl font-sans">
          O Banco de Dados de Defesa da <span className="text-[#F4C430] relative inline-block filter drop-shadow-[0_0_12px_rgba(244,196,48,0.4)]">Liga da Justiça</span>
        </h2>

        <p className="text-lg md:text-xl text-white/75 max-w-3xl mb-12 leading-relaxed">
          Bem-vindo ao <strong className="text-white">Arquivos da Torre</strong>, o repositório militar e científico centralizado para monitoramento e gestão de super-humanos. Automatize fichas de vigilantes, simule escalas de poder tático e planeje defesas de combate globais.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row gap-5 mb-20 w-full justify-center">
          <button
            id="login-btn-hero"
            onClick={onLoginClick}
            className="sleek-btn-red px-8 py-4 font-bold tracking-wide cursor-pointer text-sm"
          >
            Sincronizar Frequência de Acesso
          </button>
          
          <button
            id="browse-rules-btn"
            onClick={onLoginClick}
            className="px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold tracking-wide border border-white/20 hover:border-white/40 hover:scale-[1.02] active:scale-95 transition-all duration-300 cursor-pointer text-sm backdrop-blur-sm"
          >
            Consultar Banco de Diretrizes
          </button>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full text-left">
          {/* Feature 1 */}
          <div className="sleek-panel-gold p-6 rounded-2xl border border-white/10 relative group">
            <div className="w-12 h-12 rounded-xl bg-[#F4C430]/10 flex items-center justify-center border border-[#F4C430]/20 mb-4 group-hover:scale-110 transition-transform duration-300">
              <BookOpen className="w-6 h-6 text-[#F4C430]" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-[#F4C430]">Diretório de Regras</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Consulte origens, poderes sob o sol amarelo, fraquezas moleculares, magias e regras de engajamento tático.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="sleek-panel-red p-6 rounded-2xl border border-white/10 relative group">
            <div className="w-12 h-12 rounded-xl bg-[#E30022]/10 flex items-center justify-center border border-[#E30022]/20 mb-4 group-hover:scale-110 transition-transform duration-300">
              <UserCheck className="w-6 h-6 text-[#E30022]" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-white">Fichas Automatizadas</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Monte dossiês completos de heróis ou vigilantes humanos. Controle atributos, envie artes e gerencie evoluções.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="sleek-panel-gold p-6 rounded-2xl border border-white/10 relative group">
            <div className="w-12 h-12 rounded-xl bg-[#F4C430]/10 flex items-center justify-center border border-[#F4C430]/20 mb-4 group-hover:scale-110 transition-transform duration-300">
              <Zap className="w-6 h-6 text-[#F4C430]" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-[#F4C430]">Nível de Poder Dinâmico</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Cálculos exatos baseados na modelagem matemática da Torre. Analise sinergias ativas entre origem, itens e poderes.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="sleek-panel-red p-6 rounded-2xl border border-white/10 relative group">
            <div className="w-12 h-12 rounded-xl bg-[#E30022]/10 flex items-center justify-center border border-[#E30022]/20 mb-4 group-hover:scale-110 transition-transform duration-300">
              <Download className="w-6 h-6 text-[#E30022]" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-white">Dossiê Exportável</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Gere relatórios de visualização seguros para o mestre da campanha ou exporte fichas limpas formatadas em PDF.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-8 border-t border-white/10 backdrop-blur-sm mt-auto text-center font-mono text-xs text-white/40">
        <p>© 2026 Liga da Justiça da América • Torre de Vigilância • Sistema de Defesa Planetária</p>
      </footer>
    </div>
  );
}
