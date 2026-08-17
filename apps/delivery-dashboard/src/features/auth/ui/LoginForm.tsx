import { useAuth } from '../hooks/useAuth'

export const LoginForm = () => {
  const { handleSubmit, register, visibility, typeHandler, formHandler, errors, loading } = useAuth()
  return (
    <form className="space-y-5" onSubmit={handleSubmit((data) => formHandler(data))}>
      <div className="relative">
        {/* Adicionar as mensagens de erro */}
        <label className="block font-label-md text-label-md text-on-surface mb-1" htmlFor="email">Email</label>
        <input {...register("email")} className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none transition-shadow duration-200" id="email" name="email" placeholder="dispatch@example.com" required type="email" />
        {errors.email && <span className='absolute left-1 text-sm text-error' style={{ bottom: "-20px" }}>Campo obrigatório! {errors.email.message}</span>}
      </div>
      <div>
        <div className="flex justify-between items-center mb-1">
          <label className="block font-label-md text-label-md text-on-surface" htmlFor="password">Senha</label>
          {/* <a className="font-label-md text-label-md text-primary hover:text-primary-container transition-colors" href="#">Forgot password?</a> */}
        </div>
        <div className="relative">
          <input {...register("password")} className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none transition-shadow duration-200" id="password" name="password" placeholder="••••••••" required type={visibility ? "text" : "password"} />
          <button onClick={typeHandler} className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface focus:outline-none" type="button">
            <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>{visibility ? "visibility" : "visibility_off"}</span>
          </button>
          {errors.password && <span className='absolute right-3 text-sm text-error' style={{ bottom: "-40px" }}>Campo obrigatório! {errors.password.message}</span>}
        </div>
      </div>
      <div className="pt-6 text-center">
        {loading ? (<span className={"material-symbols-outlined animate-spin"}>{"progress_activity"}</span>) : (
          <button className="w-full bg-primary-container hover:bg-primary-container text-white font-label-md text-label-md py-3 px-4 rounded-lg shadow-[0px_8px_24px_rgba(255,90,95,0.15)] hover:shadow-lg transition-all duration-200 transform active:scale-95">
            Entrar
          </button>
        )}

      </div>
    </form>
  )
}