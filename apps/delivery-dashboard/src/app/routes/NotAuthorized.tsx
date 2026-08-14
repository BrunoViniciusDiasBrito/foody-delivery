import { NavLink } from 'react-router';

export function NotAuthorized () {
  return (
    <main className="grid min-h-full place-items-center bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        <p className="text-base font-semibold text-red-600">403</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl">Não autorizado</h1>
        <p className="mt-6 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">Infelizmente você não possui credencial para acessar essa página.</p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <NavLink to="/Painel-de-controle" className="rounded-md bg-red-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600">Voltar</NavLink>
        </div>
      </div>
    </main>
  )
}