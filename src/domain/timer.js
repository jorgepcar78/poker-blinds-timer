// src/domain/timer.js

// Um nivel guarda a duracao em minutos; o cronometro trabalha em segundos.
export function levelSeconds(level) {
  return Math.max(0, Number(level?.duration) || 0) * 60;
}

// Estado do cronometro ao iniciar um torneio novo: nivel 1, tempo cheio do
// preset vigente e parado. A sessao (nomes, custos, regras) vive em outro
// contexto e nao e tocada aqui.
export function resetTimerState(levels) {
  const first = Array.isArray(levels) && levels.length > 0 ? levels[0] : null;

  return {
    currentLevelIndex: 0,
    remaining: levelSeconds(first),
    isRunning: false,
    endTime: null,
  };
}
