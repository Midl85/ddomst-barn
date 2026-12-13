import {icon} from './icons.js'
import {prizes} from './new-year-draw.js'

export const rubles=value=>value.toLocaleString('ru-RU')+'\u00a0₽'
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')

// One sprig, reused at different angles, with gilded baubles hanging from it.
export function winterTrim(){
  const needles=times(35,i=>{
    const len=Math.round(14+9*Math.sin(i/35*Math.PI)+3*Math.cos(i*1.83))
    const x=i*2
    return `<path fill="${['#20644e','#458568','#0e523e','#327861'][i%4]}" d="M${x} 0l${len} -${len-8} -${len-6} ${len-8} ${len-2} ${len-6}Z"/>`
  })
  const twigs=times(9,i=>`<use href="#ny-sprig" transform="translate(${i*19-12} ${4-i}) rotate(${i%2?54-i*3:83-i*9}) scale(${1.13-i*.045})"/>`)
  const bauble=(x,y,r,gold=false)=>`<g class="bauble" style="transform-origin:${x}px 0;animation-delay:-${x/70}s">
    <path d="M${x} 0V${y}" stroke="#c89d50" stroke-width="1.5"/>
    <rect x="${x-5}" y="${y-r-5}" width="10" height="9" rx="2" fill="#c18a32"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="url(#ny-${gold?'yellow':'red'})"/>
    <path fill="none" stroke="#fff5ce" opacity=".8" d="M${x-r*.72} ${y}q${r*.72} ${r*.5} ${r*1.44} 0M${x-r*.66} ${y+4}q${r*.66} ${r*.5} ${r*1.32} 0"/>
  </g>`
  return `<div class="ny-trim" aria-hidden="true">
    <svg viewBox="0 0 244 140">
      <defs>
        <radialGradient id="ny-red" cx=".28" cy=".25" r=".74"><stop stop-color="#ffb59b"/><stop offset=".25" stop-color="#f84b40"/><stop offset=".75" stop-color="#bc102c"/><stop offset="1" stop-color="#7c142c"/></radialGradient>
        <radialGradient id="ny-yellow" cx=".28" cy=".25" r=".74"><stop stop-color="white"/><stop offset=".3" stop-color="#ffe89a"/><stop offset=".74" stop-color="#efac39"/><stop offset="1" stop-color="#ae6717"/></radialGradient>
        <g id="ny-sprig"><path stroke="#124d37" stroke-width="3" d="M0 0H82"/>${needles}</g>
        <g id="ny-spray">${bauble(36,109,18)}${bauble(104,67,13,true)}${bauble(157,50,9)}${twigs}
          ${times(10,i=>`<circle cx="${i*18+5}" cy="${14+Math.sin(i)*10}" r="3" fill="#fff9bd"/>`)}
        </g>
      </defs>
      <use href="#ny-spray"/>
    </svg>
    <svg viewBox="0 0 244 140"><use href="#ny-spray"/></svg>
  </div>
  <div class="snow-drift" aria-hidden="true">${times(40,i=>`<i style="left:${(i*37.59)%100}%;width:${(i%4)+3}px;animation-delay:-${(i*17)%19}s;animation-duration:${8+(i*7)%11}s"></i>`)}</div>`
}

function gradient(id,colors){
  return `<linearGradient id="ny-${id}" x2=".28" y2="1">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
}

export function wheelArt(){
  const colors=['prize','berry','pine','berry','pine','berry']
  const wedges=prizes.map(({amount,symbol},i)=>`
    <g transform="rotate(${i*60})" color="${i?'#fff3be':'#70401a'}" fill="${i?'#fff9e2':'#613711'}">
      <path d="M0 0L-104 -180.133A208 208 0 0 1 104 -180.133Z" fill="url(#ny-${colors[i]})" stroke="#f8d48d" stroke-width="2"/>
      <text y="-140" text-anchor="middle" font-size="${i?25:23}" font-weight="760" letter-spacing="-0.85">${rubles(amount)}</text>
      <g transform="translate(-16 -123)">${icon(symbol,32)}</g>
      <path d="M-39 -173h24m30 0h24" stroke="currentColor" opacity=".45"/>
      <path d="M0 -182l2 7 7 2 -7 2 -2 7 -2 -7 -7 -2 7 -2Z"/>
    </g>`).join('')
  return `<svg class="ny-dial" viewBox="0 0 500 512" aria-hidden="true">
    <defs>
      ${gradient('brass',['#fff5b4','#d9973e','#ffe391','#ae561e','#ffe89c'])}
      ${gradient('prize',['#ffedab','#f5bd4e','#ffda7c'])}
      ${gradient('pine',['#177560','#03513f','#003f35'])}
      ${gradient('berry',['#ed4f3f','#c62635','#9e1931'])}
      <radialGradient id="ny-halo"><stop stop-color="#fc8"/><stop offset="1" stop-color="#fb6" stop-opacity="0"/></radialGradient>
      <radialGradient id="ny-lamp"><stop stop-color="white"/><stop offset=".48" stop-color="#fff5b4"/><stop offset="1" stop-color="#fa9a27"/></radialGradient>
      <radialGradient id="ny-shade"><stop offset=".25" stop-color="#391303" stop-opacity=".45"/><stop offset=".5" stop-color="#391303" stop-opacity="0"/><stop offset=".89" stop-color="#391303" stop-opacity="0"/><stop offset="1" stop-color="#391303" stop-opacity=".36"/></radialGradient>
    </defs>
    <g transform="translate(250 260)">
      <circle r="238" cy="6" fill="#89492b" stroke="#562e24" stroke-width="4"/>
      <circle r="238" fill="url(#ny-brass)" stroke="#ffedb5" stroke-width="2"/>
      <circle r="228" fill="#794120" stroke="#fff4b1" stroke-width="2"/>
      <circle r="213" fill="#6a2c17" stroke="url(#ny-brass)" stroke-width="9"/>
      ${times(36,i=>`<g transform="rotate(${i*10+5})"><circle r="14" cy="-221" fill="url(#ny-halo)" class="ny-light"/><circle r="6" cy="-221" fill="url(#ny-lamp)"/><circle cy="-221" r="3" fill="#ffffdf"/></g>`)}
      <g class="ny-rotor">${wedges}<circle r="208" fill="url(#ny-shade)"/></g>
      <circle cy="3" r="67" fill="#461e12" opacity=".55"/>
      <circle r="65" fill="url(#ny-brass)" stroke="#fff2b0" stroke-width="2"/>
      <circle r="54" fill="#063d35" stroke="#a86225" stroke-width="3"/>
      <circle r="49" fill="none" stroke="#ffe096" stroke-dasharray="2 6" opacity=".55"/>
      <g transform="rotate(-8)">
        <path d="M-27 3H27V31L0 36 -27 31Z" fill="url(#ny-berry)"/>
        <path d="M-5 3H5V35L0 36 -5 35Z" fill="#fff1ba"/>
        <path d="M-30 3Q-29-24-11-26L-8-30H8L11-26Q30-19 30 3Z" fill="url(#ny-prize)" stroke="#df8e16" stroke-width="2"/>
        <path d="M-8 -7V-27Q-8 -31-5 -31H5Q8 -31 8 -27V-7M-22 -7Q-21 -15 -15 -19M22 -7Q21 -15 15 -19" fill="none" stroke="#c27a1b" stroke-width="3" stroke-linecap="round"/>
        <path d="M-35-1H35V5Q0 10 -35 5Z" fill="#ffe584" stroke="#de981f" stroke-width="2"/>
      </g>
    </g>
    <g class="ny-pin">
      <path d="M225 33a25 25 0 0 1 50 0q0 11-25 46-25-35-25-46" fill="#542215" opacity=".55"/>
      <path d="M225 29a25 25 0 0 1 50 0q0 11-25 45-25-34-25-45" fill="url(#ny-berry)" stroke="url(#ny-brass)" stroke-width="5"/>
      <circle cx="250" cy="29" r="11" fill="url(#ny-brass)"/><path d="M245 34l10-10" stroke="#995328" stroke-width="3"/>
    </g>
  </svg>`
}

// A blueprint of the Barn, with construction lines and dimension marks.
export const blueprint=`<svg class="ny-lines" viewBox="0 0 900 390" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
  <path d="M22 358H890M760 361V175L656 77 550 175V358M760 175l-103-85-107 85M657 77l-312 0-99 100 304-2M257 178v179M541 179v180M644 358V111M664 358V112M588 201l43-37v74h-43zM724 201l-43-37v74h43zM587 265h43v76h-43zM682 265h43v76h-43zM403 355v-76h40v76M372 264h108v12H372zM376 276v81M465 276v81M285 207h47v39h-47zM492 207h26v39h-26z"/>
  <path d="M246 33v143M760 33v142M657 34v54M246 55H760M245 48v14M657 48v14M760 48v14M780 77h40M780 178h40M802 77v280M797 172l10 10M797 71l10 10M797 351l10 10"/>
  <path stroke-dasharray="10 9" d="M110 77h691M110 177h691M657 10v380M550 16v374M257 22v358"/>
</svg>`
