import React from 'react';
import { ArrowLeft, CalendarClock, Lock, Sparkles, Store } from 'lucide-react';
import { LaurelQuestIcon } from './DiscordArt';
import { LockCountdownState } from '../utils/featureLock';

interface LockedFeatureViewProps {
  feature: 'tienda' | 'misiones';
  countdown: LockCountdownState;
  onBack: () => void;
}

export const LockedFeatureView: React.FC<LockedFeatureViewProps> = ({
  feature,
  countdown,
  onBack,
}) => {
  const isShop = feature === 'tienda';
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="flex-1 flex flex-col h-full bg-[#09090d] text-white overflow-y-auto">
      <header className="h-14 px-4 border-b border-white/[0.07] bg-[#09090d]/95 backdrop-blur-md flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] min-w-[44px] -ml-2 rounded-full hover:bg-white/[0.08] flex items-center justify-center text-zinc-200 cursor-pointer transition-colors"
            aria-label="Volver"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            {isShop ? (
              <Store className="w-4.5 h-4.5 text-zinc-300" />
            ) : (
              <LaurelQuestIcon className="w-4.5 h-4.5 text-zinc-300" />
            )}
            <h1 className="font-display font-bold text-[17px] text-white">
              {isShop ? 'Tienda' : 'Misiones'}
            </h1>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300/90 tabular-nums">
          <Lock className="w-3.5 h-3.5" />
          <span>{countdown.formattedCompact}</span>
        </span>
      </header>

      <div className="flex-1 flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-3xl bg-[#101117] border border-white/[0.08] p-6 sm:p-7 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)] relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-[#5865F2]/15 blur-3xl pointer-events-none"
          />

          <div className="relative flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#171923] border border-white/[0.1] flex items-center justify-center mb-4 shadow-inner">
              <Lock className="w-7 h-7 text-[#9aa5ff]" />
            </div>

            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9aa5ff] mb-1.5">
              Acceso bloqueado temporalmente
            </p>
            <h2 className="font-display font-bold text-[22px] leading-tight text-white">
              {isShop ? 'La Tienda está en espera' : 'Las Misiones están en espera'}
            </h2>
            <p className="text-[13.5px] text-zinc-400 mt-2 leading-relaxed max-w-xs">
              {isShop
                ? 'Estamos preparando la nueva temporada de cosméticos. Podrás volver a entrar a la Tienda cuando termine el contador.'
                : 'Las misiones y recompensas de Orbs están bloqueadas por mantenimiento temporal. Se abrirán automáticamente al finalizar la cuenta regresiva.'}
            </p>

            {/* 4-segment tabular countdown */}
            <div className="w-full grid grid-cols-4 gap-2 mt-6">
              {[
                { label: 'Días', value: pad(countdown.days) },
                { label: 'Horas', value: pad(countdown.hours) },
                { label: 'Min', value: pad(countdown.minutes) },
                { label: 'Seg', value: pad(countdown.seconds) },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-2xl bg-[#090a0f] border border-white/[0.08] py-3 px-2 flex flex-col items-center"
                >
                  <span className="font-display font-bold text-[24px] leading-none text-white tabular-nums">
                    {unit.value}
                  </span>
                  <span className="text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500 mt-1.5">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>

            {countdown.unlockDateLabel && (
              <div className="mt-4 inline-flex items-center gap-2 text-xs text-zinc-400">
                <CalendarClock className="w-3.5 h-3.5 text-[#9aa5ff] shrink-0" />
                <span>Se desbloquea el {countdown.unlockDateLabel}</span>
              </div>
            )}

            <button
              type="button"
              onClick={onBack}
              className="w-full min-h-[46px] mt-6 rounded-2xl bg-[#5865F2] hover:bg-[#4752C4] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Volver al perfil</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
