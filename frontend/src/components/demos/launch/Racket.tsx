import { useId } from "react";

const holes = Array.from({length: 11}, (_,row) => {
  const count = [3,6,7,8,9,8,9,8,7,6,3][row];
  return Array.from({length:count}, (_,col) => ({x:200+(col-(count-1)/2)*33,y:78+row*30}));
}).flat();

export default function Racket({ink}:{ink:string}) {
  const prefix = useId();
  const head = "M200 25C88 25 22 107 29 213Q34 312 123 403Q172 449 177 499L223 499Q228 449 277 403Q366 312 371 213C378 107 312 25 200 25ZM200 465L160 414Q200 425 240 414Z";
  return <svg viewBox="0 0 400 835" aria-label="Raquette de padel V01, face ajourée, pont triangulaire et manche gainé" role="img">
    <defs>
      <linearGradient id={prefix+"titan"}>
        {["#040608","#575655","#191920","#dad8ce","#101218","#4f5458","#101213"].map((c,i)=><stop key={i} offset={i/6} stopColor={c}/>)}
      </linearGradient>
      <linearGradient id={prefix+"grip"}>
        {["#101014","#39393c","#48474a","#1b1b1b","#0e0e0e"].map((c,i)=><stop key={i} offset={i/4} stopColor={c}/>)}
      </linearGradient>
      <linearGradient id={prefix+"sheen"} x2=".95" y2=".5">
        <stop stopColor="#fff" stopOpacity=".04"/><stop offset=".45" stopColor="#fff" stopOpacity=".21"/><stop offset=".64" stopOpacity=".1"/><stop offset="1" stopOpacity=".5"/>
      </linearGradient>
      <pattern id={prefix+"weave"} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
        <rect width="8" height="8" fill="#131619"/><path d="M0 0h4v4H0ZM4 4h4v4H4Z" fill="#25272a"/>
      </pattern>
      <mask id={prefix+"face"}>
        <rect width="400" height="510" fill="white"/>
        {holes.map(({x,y},i)=><circle key={i} cx={x} cy={y} r="9" fill="black"/>)}
      </mask>
    </defs>
    <path d="M197 672C174 734 217 804 260 799S290 751 243 728Q210 714 205 673" fill="none" stroke="#18181a" strokeWidth="12"/>
    <path d="M197 672C174 734 217 804 260 799S290 751 243 728Q210 714 205 673" fill="none" stroke="#666" strokeWidth="2" strokeDasharray="1 3"/>
    <path d={head} fill={`url(#${prefix}titan)`} fillRule="evenodd" stroke="#141414" strokeWidth="7" transform="translate(-8 6)" mask={`url(#${prefix}face)`}/>
    <g mask={`url(#${prefix}face)`}>
      <path d={head} fill={`url(#${prefix}weave)`} fillRule="evenodd" stroke={`url(#${prefix}titan)`} strokeWidth="9"/>
      <path d={head} fill={`url(#${prefix}sheen)`} fillRule="evenodd" stroke={ink} strokeWidth="2"/>
      <path d="M54 132H123L185 272 286 126H349L193 351H158Z M146 132H244L186 217Z" fill={ink}/>
      <path d="M80 107Q193 -20 317 107M73 302Q193 508 326 302" stroke={ink} strokeWidth="3" fill="none"/>
      <path d="M62 112Q193 -60 335 112" stroke="#eee" fill="none"/>
    </g>
    {holes.map(({x,y},i)=><circle key={i} cx={x} cy={y} r="9" stroke={`url(#${prefix}titan)`} strokeWidth="3" fill="none"/>)}
    <rect x="168" y="489" width="64" height="200" fill={`url(#${prefix}grip)`} rx="12"/>
    {Array.from({length:10},(_,i)=><path key={i} d={`M168 ${503+i*18}l64 13`} stroke="#000" opacity=".7" strokeWidth="2"/>)}
    <rect x="164" y="670" width="72" height="22" rx="6" fill={`url(#${prefix}titan)`}/>
    <rect x="166" y="485" width="68" height="16" rx="4" fill={ink}/>
    <path d="M168 678h64" stroke={ink} strokeWidth="3"/>
  </svg>;
}
