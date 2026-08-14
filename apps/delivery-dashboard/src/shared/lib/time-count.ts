// Remova a variável estática daqui

export function timeCount (tempoInicio: number | null) {
  if (tempoInicio === null) return ""

  const agora = Date.now(); // Mais rápido que new Date().getTime()
  const diferenca = agora - tempoInicio;

  // Garante que o tempo não seja negativo se houver micro-atrasos
  if (diferenca < 0) return "0min 00seg";

  // Calcula minutos e segundos
  const minutos = Math.floor((diferenca % 3600000) / 60000);
  const segundos = Math.floor((diferenca % 60000) / 1000);

  // Formata os dígitos
  // Se quiser sempre dois dígitos nos minutos, mude o padStart de 1 para 2
  const minFormatado = String(minutos).padStart(1, '0');
  const segFormatado = String(segundos).padStart(2, '0');

  return `${minFormatado}min ${segFormatado}seg`;
}

export const DATE_NOW = Date.now()