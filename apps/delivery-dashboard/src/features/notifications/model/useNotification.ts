export const useNotification = () => {
  const startNotification = () => {
    const eventSource = new EventSource(import.meta.env.BASE_URL + "/notifications/subscribe");

    // Escuta o evento de Pedido Criado
    eventSource.addEventListener("PEDIDO_CRIADO", (event) => {
      const dados = JSON.parse(event.data);
      console.log("Novo pedido recebido!", dados);
      // Aqui você pode disparar um som de notificação ou atualizar a lista da tela
    });

    // Escuta o evento de Pedido Finalizado
    eventSource.addEventListener("PEDIDO_FINALIZADO", (event) => {
      const dados = JSON.parse(event.data);
      alert(`O pedido ${dados.orderNumber} foi finalizado com sucesso!`);
    });

    // Escuta o evento de Comprovante Gerado
    eventSource.addEventListener("COMPROVANTE_GERADO", (event) => {
      const dados = JSON.parse(event.data);
      console.log("Comprovante emitido:", dados.message);
    });

    eventSource.onerror = () => {
      console.log("Erro no canal SSE. Tentando reconectar automaticamente...");
    };
  };

  return {
    startNotification
  }
}