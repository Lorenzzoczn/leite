import { Home, PlusCircle, History, CircleUserRound } from 'lucide-react'

const ITENS = [
  { id: 'inicio', rotulo: 'Início', Icone: Home },
  { id: 'registrar', rotulo: 'Registrar', Icone: PlusCircle },
  { id: 'historico', rotulo: 'Histórico', Icone: History },
  { id: 'perfil', rotulo: 'Meu Perfil', Icone: CircleUserRound },
]

export function LogoMarca({ claro = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill={claro ? '#faf5ea' : '#1e4d36'} />
        <path
          d="M32 12c8 11 14 18.5 14 27a14 14 0 0 1-28 0c0-8.5 6-16 14-27z"
          fill={claro ? '#1e4d36' : '#faf5ea'}
        />
      </svg>
      <span
        className={`font-display text-xl font-bold leading-none ${claro ? 'text-leite' : 'text-pasto'}`}
      >
        Tanque Cheio
      </span>
    </span>
  )
}

export default function Nav({ tela, aoNavegar, nomeFazenda }) {
  return (
    <>
      {/* Barra inferior — celular e tablet */}
      <nav
        aria-label="Navegação principal"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-palha bg-nata pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul className="grid grid-cols-4">
          {ITENS.map(({ id, rotulo, Icone }) => {
            const ativo = tela === id
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => aoNavegar(id)}
                  aria-current={ativo ? 'page' : undefined}
                  className={`flex min-h-14 w-full flex-col items-center justify-center gap-0.5 py-2 text-xs font-bold transition-colors ${
                    ativo ? 'text-pasto' : 'text-terra hover:text-tinta'
                  }`}
                >
                  <span
                    className={`rounded-full px-4 py-1 transition-colors ${ativo ? 'bg-palha' : ''}`}
                  >
                    <Icone size={22} strokeWidth={ativo ? 2.5 : 2} aria-hidden="true" />
                  </span>
                  {rotulo}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Barra lateral — desktop */}
      <nav
        aria-label="Navegação principal"
        className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col bg-pasto px-4 py-6 lg:flex"
      >
        <div className="px-2">
          <LogoMarca claro />
        </div>
        <ul className="mt-10 flex flex-col gap-1.5">
          {ITENS.map(({ id, rotulo, Icone }) => {
            const ativo = tela === id
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => aoNavegar(id)}
                  aria-current={ativo ? 'page' : undefined}
                  className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left font-bold transition-colors ${
                    ativo
                      ? 'bg-leite/15 text-leite'
                      : 'text-leite/70 hover:bg-leite/10 hover:text-leite'
                  }`}
                >
                  <Icone size={20} aria-hidden="true" />
                  {rotulo}
                </button>
              </li>
            )
          })}
        </ul>
        {nomeFazenda && (
          <p className="mt-auto px-2 text-sm font-semibold text-leite/60">{nomeFazenda}</p>
        )}
      </nav>
    </>
  )
}
