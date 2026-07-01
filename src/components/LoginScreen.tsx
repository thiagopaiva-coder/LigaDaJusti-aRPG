/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shield, Eye, EyeOff, User, Lock, ArrowLeft, Terminal } from 'lucide-react';
import { UserSession } from '../types';
import StarBackground from './StarBackground';

interface LoginScreenProps {
  onLoginSuccess: (session: UserSession) => void;
  onBackToLanding: () => void;
  backgroundUrl: string;
}

export default function LoginScreen({ onLoginSuccess, onBackToLanding, backgroundUrl }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    if (password !== '123456') {
      setError('Credenciais incorretas. Use a senha padrão: 123456');
      return;
    }

    // Match role
    const normalizedUser = username.toLowerCase().trim();
    if (normalizedUser === 'admin' || normalizedUser === 'admin@torre.com' || normalizedUser === 'bruce.wayne') {
      onLoginSuccess({
        username: 'Bruce Wayne',
        role: 'admin',
        name: 'Bruce Wayne (Batman)'
      });
    } else if (normalizedUser === 'user' || normalizedUser === 'user@torre.com' || normalizedUser === 'clark.kent') {
      onLoginSuccess({
        username: 'Clark Kent',
        role: 'user',
        name: 'Clark Kent (Superman)'
      });
    } else {
      // General user login
      onLoginSuccess({
        username: username,
        role: 'user',
        name: `${username} (Vigilante)`
      });
    }
  };

  const fillCredentials = (role: 'admin' | 'user') => {
    if (role === 'admin') {
      setUsername('bruce.wayne');
      setPassword('123456');
    } else {
      setUsername('clark.kent');
      setPassword('123456');
    }
    setError('');
  };

  return (
    <div 
      className="relative min-h-screen flex flex-col justify-center items-center text-[#F8F9FA] bg-[#0A1128] px-4 overflow-hidden"
      style={{
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(27, 42, 78, 0.8) 0%, rgba(10, 17, 40, 0.95) 100%), url(${backgroundUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <StarBackground />
      {/* Background glow sparks */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#E30022] rounded-full filter blur-[120px] opacity-15 pointer-events-none"></div>

      <button
        onClick={onBackToLanding}
        className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 text-sm font-medium transition-all duration-300 cursor-pointer backdrop-blur-sm"
      >
        <ArrowLeft className="w-4 h-4 text-[#F4C430]" />
        Retornar à Órbita
      </button>

      <div className="w-full max-w-md relative z-10 flex flex-col items-center">
        {/* Watchtower Badge */}
        <div className="mb-6 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full border border-[#F4C430]/40 bg-[#0A1128]/80 flex items-center justify-center filter drop-shadow-[0_0_12px_rgba(244,196,48,0.3)] mb-3">
            <Shield className="w-8 h-8 text-[#F4C430]" />
          </div>
          <h2 className="text-2xl font-bold font-sans tracking-widest text-[#F4C430]">
            TORRE DE VIGILÂNCIA
          </h2>
          <p className="text-xs uppercase tracking-[0.3em] text-white/50 font-mono mt-1">Terminal de Autenticação</p>
        </div>

        {/* Glassmorphic Form Card */}
        <div className="w-full p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="p-3.5 rounded-lg border border-[#E30022]/40 bg-[#E30022]/10 text-sm text-[#F8F9FA] font-mono flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E30022] animate-ping shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Username field */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-wider text-white/60 font-mono" htmlFor="username">
                Código de Acesso (E-mail ou Usuário)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#0A1128]/90 border border-white/10 rounded-xl text-[#F8F9FA] placeholder-white/30 text-sm focus:border-[#F4C430] focus:ring-1 focus:ring-[#F4C430] transition-all outline-none font-mono"
                  placeholder="ex: bruce.wayne ou clark.kent"
                />
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-wider text-white/60 font-mono" htmlFor="password">
                Senha Criptografada
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 bg-[#0A1128]/90 border border-white/10 rounded-xl text-[#F8F9FA] placeholder-white/30 text-sm focus:border-[#F4C430] focus:ring-1 focus:ring-[#F4C430] transition-all outline-none font-mono"
                  placeholder="******"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-white/40 hover:text-white/80 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Login button */}
            <button
              id="login-submit-btn"
              type="submit"
              className="sleek-btn-red w-full py-3.5 text-xs font-mono font-bold uppercase cursor-pointer flex items-center justify-center gap-2"
            >
              <Terminal className="w-4 h-4" />
              CONECTAR AO MAIN FRAME
            </button>
          </form>
        </div>

        {/* Demo Credentials Shortcuts Card */}
        <div className="w-full mt-6 p-5 rounded-2xl border border-white/5 bg-[#0A1128]/90 backdrop-blur-md shadow-lg">
          <h4 className="text-xs uppercase tracking-widest text-[#F4C430] font-mono mb-3 text-center flex items-center justify-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-[#F4C430]" />
            Atalhos de Acesso Simulado
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              id="login-shortcut-admin"
              onClick={() => fillCredentials('admin')}
              className="p-3 rounded-xl border border-[#F4C430]/20 bg-gradient-to-br from-[#F4C430]/10 to-transparent hover:bg-[#F4C430]/15 text-left transition-all group cursor-pointer"
            >
              <p className="text-xs font-bold text-[#F4C430] group-hover:text-white transition-colors">Administrador</p>
              <p className="text-[10px] text-white/60 font-mono truncate mt-1">bruce.wayne</p>
              <p className="text-[10px] text-white/40 font-mono mt-0.5">Senha: 123456</p>
            </button>

            <button
              type="button"
              id="login-shortcut-user"
              onClick={() => fillCredentials('user')}
              className="p-3 rounded-xl border border-[#E30022]/20 bg-gradient-to-br from-[#E30022]/10 to-transparent hover:bg-[#E30022]/15 text-left transition-all group cursor-pointer"
            >
              <p className="text-xs font-bold text-[#E30022] group-hover:text-white transition-colors">Usuário Comum</p>
              <p className="text-[10px] text-white/60 font-mono truncate mt-1">clark.kent</p>
              <p className="text-[10px] text-white/40 font-mono mt-0.5">Senha: 123456</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
