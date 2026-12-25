import { useId } from 'react'
import { type ArchiveItem } from '../../data/sonData'

const shirt = 'M83 18L94 13Q120 20 146 13L157 18L199 31Q206 33 209 41L235 96L195 115L182 86L184 224Q120 234 56 224L58 86L45 115L5 96L31 41Q34 33 41 31Z'
const sleeve = 'M83 18L32 35L4 97L45 117L60 86Q59 46 83 18Z'

export function KitVisual({ item, front = false }: {item: ArchiveItem, front?: boolean}) {
  const id = useId()
  const [base, trim, ink] = item.colors
  const { pattern } = item
  const number = item.number ?? '7'
  const stripes = Array.from({length: 16}, (_, i) => i * 16)
  return (
    <svg viewBox="0 0 240 240" aria-hidden="true" className="kit">
      <defs>
        <clipPath id={id}><path d={shirt}/></clipPath>
        <linearGradient id={id + '-dye'} x1="0" y1="0" x2="0" y2="1">
          <stop offset=".38" stopColor={base}/>
          <stop offset="1" stopColor={pattern === 'fade' ? trim : base}/>
        </linearGradient>
        <linearGradient id={id + '-cloth'}>
          {[0,.06,.16,.25,.28,.35,.43,.52,.65,.74,.79,.9,1].map((v, i) =>
            <stop key={i} offset={v} stopOpacity={i % 2 ? .06 : .12} stopColor={i % 2 ? '#fff' : '#000'}/>)}
        </linearGradient>
      </defs>
      {pattern === 'boot' ? <g transform="rotate(-13 120 120)">
        <path d="M19 141L22 164H32L36 147L56 150L60 169H70L73 152L154 159L157 174H168L172 158H191L195 169H204L208 149" fill={trim}/>
        <path d="M8 140Q5 111 23 68Q57 107 88 65L150 108Q169 119 216 129Q248 141 223 154Q193 169 114 154L65 154Q12 148 8 140" fill={base}/>
        <path d="M8 140L12 113L73 141L92 95L117 115L162 123L151 151L221 139L232 143Q233 174 116 155L67 154Q12 149 8 140" fill={ink}/>
        {[0,1,2].map(i => <path key={i} d="M52 92L77 144H89L67 92Z" transform={'translate(' + i*20 + ' 0)'} fill={trim}/>)}
        <path d="M87 80L99 74M98 88L111 81M110 96L123 89M122 104L136 98" stroke={ink} strokeWidth="4"/>
        <text x="20" y="111" fontFamily="Anton" fontSize="14" fill={trim}>SON</text>
      </g> : <>
        <g clipPath={'url(#' + id + ')'}>
          <path fill={'url(#' + id + '-dye)'} d={shirt}/>
          {pattern === 'pinstripe' && stripes.map(x => <path key={x} stroke={trim} strokeWidth=".8" d={'M' + x + ' 8v230'}/>)}
          {[false,true].map(right => <g key={String(right)} transform={right ? 'translate(240) scale(-1 1)' : undefined}>
            <path d={sleeve} fill={pattern === 'band' ? trim : base}/>
            <path d="M6 90L48 109" stroke={trim} strokeWidth="9"/>
            <path d="M82 19Q60 46 58 88L66 139L60 202M60 94L46 110" fill="none" stroke="#000" strokeOpacity=".12"/>
            <path d="M33 38L86 21M25 58L60 44L46 54" fill="none" stroke="#000" strokeOpacity=".1" strokeWidth="3"/>
          </g>)}
          <path d="M91 11Q95 38 120 38Q145 38 149 11Z" fill={trim}/>
          <path d="M96 11Q98 31 120 31Q142 31 144 11Z" fill={ink} opacity=".45"/>
          <path d="M55 218Q120 227 185 218" fill="none" stroke="#000" strokeOpacity=".18" strokeDasharray="1 1"/>
          <g fill={ink} textAnchor="middle" fontFamily="Anton,sans-serif">
            {!front && <text x="121" y="71" fontSize="24" letterSpacing="2">SON</text>}
            <text x="120" y={front ? 152 : 185} fontSize={front ? 68 : 116}>{number}</text>
          </g>
          <path fill={'url(#' + id + '-cloth)'} d={shirt}/>
        </g>
      </>}
    </svg>
  )
}
