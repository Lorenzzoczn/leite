// Elemento assinatura: um tarro de leite ilustrado que se enche
// conforme a meta do período, com o leite ondulando lá dentro.

const TOPO = 25
const FUNDO = 153

// Onda com 3 ciclos de 64px — o deslocamento de -64px em loop fecha perfeito
const ONDA = 'M0,10 Q16,0 32,10 T64,10 T96,10 T128,10 T160,10 T192,10 V190 H0 Z'

export default function Tanque({ progresso }) {
  const pct = Math.max(0, Math.min(progresso, 1))
  const nivel = FUNDO - pct * (FUNDO - TOPO)

  return (
    <svg
      viewBox="0 0 140 170"
      className="w-full h-full"
      role="img"
      aria-label={`Tanque de leite ${Math.round(progresso * 100)}% cheio em relação à meta`}
    >
      <defs>
        <clipPath id="clip-tanque">
          <path d="M53,25 H87 V35 C87,43 101,46 101,56 V143 Q101,153 89,153 H51 Q39,153 39,143 V56 C39,46 53,43 53,35 Z" />
        </clipPath>
      </defs>

      {/* interior do tarro (aço claro) */}
      <g clipPath="url(#clip-tanque)">
        <rect x="30" y="0" width="80" height="170" fill="#dbe7f2" />
        {/* leite: duas ondas defasadas, o grupo sobe conforme o progresso */}
        <g className="nivel-leite" style={{ transform: `translateY(${nivel}px)` }}>
          <g className="onda-2">
            <path d={ONDA} fill="#efe6ce" transform="translate(-32,-4)" />
          </g>
          <g className="onda-1">
            <path d={ONDA} fill="#fff9ec" />
          </g>
        </g>
        {/* marcas de graduação */}
        <g stroke="#9db8cd" strokeWidth="1.5">
          <line x1="93" y1={FUNDO - 0.25 * (FUNDO - TOPO)} x2="101" y2={FUNDO - 0.25 * (FUNDO - TOPO)} />
          <line x1="93" y1={FUNDO - 0.5 * (FUNDO - TOPO)} x2="101" y2={FUNDO - 0.5 * (FUNDO - TOPO)} />
          <line x1="93" y1={FUNDO - 0.75 * (FUNDO - TOPO)} x2="101" y2={FUNDO - 0.75 * (FUNDO - TOPO)} />
        </g>
      </g>

      {/* contorno do tarro */}
      <path
        d="M50,22 H90 V34 C90,41 106,43 106,55 V144 Q106,158 92,158 H48 Q34,158 34,144 V55 C34,43 50,41 50,34 Z"
        fill="none"
        stroke="#1e4d36"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* tampa e alça */}
      <rect x="44" y="12" width="52" height="12" rx="6" fill="#1e4d36" />
      <path d="M62,10 q8,-9 16,0" fill="none" stroke="#1e4d36" strokeWidth="4" strokeLinecap="round" />
      {/* alças laterais */}
      <path d="M32,64 q-9,9 0,18" fill="none" stroke="#1e4d36" strokeWidth="4" strokeLinecap="round" />
      <path d="M108,64 q9,9 0,18" fill="none" stroke="#1e4d36" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
