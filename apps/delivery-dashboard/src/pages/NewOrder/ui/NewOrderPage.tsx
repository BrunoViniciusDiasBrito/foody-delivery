import { OrderCreateForm } from '@/features/order-create/ui/OrderCreateForm'
import { Container, HeaderGroup } from '@/shared/ui'

export const NewOrderPage = () => {
  return (
    <Container>
      <div className="p-margin-mobile md:p-margin-desktop max-w-container-max mx-auto w-full flex-1">
        <HeaderGroup title='Criar Novo Pedido' subtitle='Insira os detalhes para iniciar uma nova entrega.' />
        <OrderCreateForm />
      </div>
    </Container>
  )
}