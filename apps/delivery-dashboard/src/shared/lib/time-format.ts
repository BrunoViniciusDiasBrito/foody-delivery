export const timeFormat = (time: string) => {
  const dataCriacao = new Date(time).getTime();
  const agora = Date.now();

  // Calcula a diferença em milissegundos
  const msDecorrido = agora - dataCriacao;

  // Evita valores negativos caso o relógio esteja dessincronizado
  if (msDecorrido < 0) return "0min";

  const toStringTime = msParaHorasMinutos(msDecorrido);
  return toStringTime;
}

function msParaHorasMinutos (ms: number) {
  const horas = Math.floor(ms / 3600000);
  const minutos = Math.floor((ms % 3600000) / 60000);

  let resultado = '';
  if (horas > 0) resultado += `${horas}h `;
  if (minutos > 0 || horas === 0) resultado += `${minutos}min`;

  return resultado.trim();
}
