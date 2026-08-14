import { api } from '@/shared/api'

export const getPrintReceipt = async (orderId: string) => {
  const response = await api.get(`/orders/${orderId}/receipt`, {
    responseType: "blob"
  })

  console.log(response.data)
  const blob = response.data
  const url = window.URL.createObjectURL(blob)

  const printWindow = window.open(url)
  printWindow?.focus()


  // Opção alternativa para executar caso haja algum problema do browser
  // const link = document.createElement('a');
  // link.href = url;

  // // Altere para '_blank' se quiser tentar abrir em nova aba, 
  // // ou defina o 'download' para forçar o download direto do arquivo
  // link.target = '_blank';
  // link.download = `comprovante-pedido-${orderId}.pdf`;

  // // Adiciona ao documento, clica e remove em seguida
  // const orderActions = document.getElementById("order-actions")
  // if (orderActions === null) return

  // orderActions.appendChild(link);
  // link.click();
  // orderActions.removeChild(link);

  // // Limpa a memória do navegador liberando o arquivo
  // window.URL.revokeObjectURL(url);
}