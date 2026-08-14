import { useOrderCreate } from '../model/useOrderCreate'

export const OrderCreateForm = () => {
  const { errors, handleSubmit, register, saveOrder, loading, cancelHandler } = useOrderCreate()
  return (
    <div className="bg-surface rounded-xl shadow-sm border border-surface-variant p-6 md:p-8 max-w-3xl">
      <form className="space-y-6" onSubmit={handleSubmit((data) => saveOrder(data))}>
        {/* <!-- Customer Name --> */}
        <div>
          <label className="block font-label-md text-label-md text-on-surface mb-2" htmlFor="customer_name">Nome do Cliente</label>
          <input
            className="w-full px-4 py-3 rounded-lg border border-surface-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body-md text-on-background placeholder:text-on-surface-variant/50"
            id="customer_name"
            placeholder="Ex: Maria Silva"
            type="text"
            {...register("customer_name", { required: true })}
          />
          {errors.customer_name && <span>Campo obrigatório! {errors.customer_name.message}</span>}
        </div>
        {/* <!-- Delivery Address -->*/}
        <div className='flex justify-between gap-2'>
          
          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-2" htmlFor="street">Rua</label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-surface-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body-md text-on-background placeholder:text-on-surface-variant/50 resize-none"
              id="street"
              placeholder="Rua"
              {...register("street", { required: true })}
            />
            {errors.street && <span>Campo obrigatório! {errors.street.message}</span>}
          </div>
          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-2" htmlFor="home_number">Número</label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-surface-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body-md text-on-background placeholder:text-on-surface-variant/50 resize-none"
              id="home_number"
              placeholder="Número"
              {...register("home_number", { required: true })}
            />
            {errors.home_number && <span>Campo obrigatório! {errors.home_number.message}</span>}
          </div>
          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-2" htmlFor="neighborhood">Bairro</label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-surface-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body-md text-on-background placeholder:text-on-surface-variant/50 resize-none"
              id="neighborhood"
              placeholder="Bairro"
              {...register("neighborhood", { required: true })}
            />
            {errors.neighborhood && <span>Campo obrigatório! {errors.neighborhood.message}</span>}
          </div>
        </div>

        <div className='flex justify-between gap-2'>
          <div className='w-full'>
            <label className="block font-label-md text-label-md text-on-surface mb-2" htmlFor="city">Cidade</label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-surface-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body-md text-on-background placeholder:text-on-surface-variant/50 resize-none"
              id="city"
              placeholder="Cidade"
              {...register("city", { required: true })}
            />
            {errors.city && <span>Campo obrigatório! {errors.city.message}</span>}
          </div>
          <div className='w-full'>
            <label className="block font-label-md text-label-md text-on-surface mb-2" htmlFor="state">Estado</label>
            <input
              className="w-full px-4 py-3 rounded-lg border border-surface-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body-md text-on-background placeholder:text-on-surface-variant/50 resize-none"
              id="state"
              placeholder="Estado"
              {...register("state", { required: true })}
            />
            {errors.state && <span>Campo obrigatório! {errors.state.message}</span>}
          </div>
        </div>

        <div>
          <label className="block font-label-md text-label-md text-on-surface mb-2" htmlFor="zip_code">CEP</label>
          <input
            className="w-full px-4 py-3 rounded-lg border border-surface-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body-md text-on-background placeholder:text-on-surface-variant/50 resize-none"
            id="zip_code"
            placeholder="CEP"
            {...register("zip_code", { required: true })}
          />
          {errors.zip_code && <span>Campo obrigatório! {errors.zip_code.message}</span>}
        </div>

        {/* <!-- Order Items --> dividir campos*/}
        <div>
          <label className="block font-label-md text-label-md text-on-surface mb-2" htmlFor="order_items">Itens do Pedido (separados por vírgula)</label>
          <input
            className="w-full px-4 py-3 rounded-lg border border-surface-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body-md text-on-background placeholder:text-on-surface-variant/50"
            id="order_items"
            placeholder="Ex: 2x Caixa P, 1x Pacote M"
            type="text"
            {...register("order_items", { required: true })}
          />
          {errors.order_items && <span>Campo obrigatório! {errors.order_items.message}</span>}
        </div>
        {/* <!-- Initial Status --> */}
        {/* <div>
          <label className="block font-label-md text-label-md text-on-surface mb-2" htmlFor="initial_status">Status Inicial</label>
          <div className="relative">
            <select className="w-full px-4 py-3 rounded-lg border border-surface-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none font-body-md text-on-background appearance-none cursor-pointer" id="initial_status" name="initial_status">
              <option value="pending">Pendente (Aguardando Coleta)</option>
              <option value="processing">Em Processamento</option>
              <option value="dispatched">Despachado</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-on-surface-variant">
              <span className="material-symbols-outlined">expand_more</span>
            </div>
          </div>
        </div> */}
        {/* <!-- Divider --> */}
        <div className="w-full h-px bg-surface-variant my-8"></div>
        {/* <!-- Actions --> */}
        <div className="flex flex-col sm:flex-row justify-end gap-4 pt-2">
          {!loading ? <>
            <button onClick={() => cancelHandler()} className="px-6 py-3 rounded-lg border border-outline bg-transparent text-secondary font-label-md text-label-md hover:bg-surface-container-low transition-colors" type="button">
              Cancelar
            </button>
            <button disabled={loading} className="px-6 py-3 rounded-lg bg-primary text-on-primary font-label-md text-label-md shadow-[0_4px_16px_rgba(255,90,95,0.2)] hover:bg-on-primary-fixed hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2" type="submit">
              <span className="material-symbols-outlined" data-icon="add_task">add_task</span>
              Criar Pedido
            </button>
          </> :
            <div className="flex items-center justify-center space-x-2">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-red-600"></div>
              <span className="text-sm font-medium text-gray-700">Carregando...</span>
            </div>}
        </div>
      </form>
    </div>
  )
}