const mountains = [[105,350,.9],[165,440,.7],[340,350,.55],[620,105,.65],[1040,150,.7],[1150,830,.8],[1050,1020,.55],[345,1065,.45],[540,700,.9],[650,645,.65],[180,1160,.5]];
const streets = [
  "M120 1170 192 1054 151 930 199 855 153 751 197 650 175 554 267 462 230 362 341 290 373 214 489 230 557 138 708 151",
  "M260 800 358 835 425 778 495 823 575 742 664 794 735 719 849 759 935 710M435 540 540 560 578 499 679 536 744 471 865 484 960 550",
  "M320 1155 367 1231 491 1204 604 1240 766 1183 865 1227 1010 1159 1054 1010 1135 974 1098 860 1161 783",
  "M575 275 608 362 709 399 764 346 876 380 945 280M635 1010 737 1054 862 988 954 1041 1054 1010",
];
export function LoopMapTerrain() {
  return <>
    <defs>
      <g id="loop-karst"><path d="m-70 35 19-44 19 12 17-49 16-17 19 22 13 43 17-20 25 53Z" fill="#b5c3b0" /><path d="m-70 35 19-44 19 12 17-49 16-17-9 78 20 20Z" fill="#8ca28b" /><path d="m1-63 19 22 13 43-18-17Z" fill="#d2dcc6" /><path d="m-34 22 19-49m29 54 8-27" fill="none" stroke="#f4f3e6" strokeWidth="2" /></g>
      <g id="loop-pine"><path d="M0-22-11-4h5l-10 17H16L6-4h5Z" fill="#6f9678" /><path d="M0 9v12" stroke="#8e8066" strokeWidth="3" /></g>
      <g id="loop-roof"><path d="m-21 0 21-17L21 0Z" fill="#a86b53" /><path d="M-16 0H16V22H-16Z" fill="#e4d7b4" /><path d="M-4 22V7H5V22" fill="#917d62" /><path d="M-20 2H20" stroke="#705e4c" strokeWidth="2" /></g>
    </defs>
    <path d="m150 1115-44-52 30-67-41-48 34-74-32-46 40-65-10-92 40-26-27-61 30-47-3-74 62-27 10-69 55 9 30-58 63 14 37-75 44 5 19-58 64 18 49-79 56 9 30-72 65 13 21-60 72 17 34-56 42 17 17 61 54 35-12 72 52 31-9 57 58 40-17 67 46 37-21 64 41 37-19 63 45 36-23 78 34 41-35 56 19 77-51 22-9 79-52 28-9 63-56 15-30 67-78-12-43 52-72-15-40 48-78-5-49 30-86-36Z" fill="#e4eadb" fillOpacity=".72" stroke="#c5cebf" strokeWidth="2" />
    <g fill="none" stroke="#d0d6cb" strokeWidth="1.4">
      {[0,25,50].map(y=><g key={y} transform={`translate(0 ${y})`}><path d="M52 460c169-135 190 98 355-26S640 273 718 374s264-38 428-6" /><path d="M92 850c107-77 191 24 275-38s187-25 289 32 231-48 377-15" /><path d="M264 1117c80-106 147-20 206-74s177-40 224-3 211-22 294-60" /></g>)}
    </g>
    <g fill="none" stroke="#fffdf5" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">{streets.map(d=><path d={d} key={d} />)}</g>
    <g fill="none" stroke="#c2c9bf" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{streets.map(d=><path d={d} key={d} />)}</g>
    <path d="M1170 291c-48 47-45 61-39 106s-66 54-50 91 64 58 25 91-31 67 6 109-34 80-29 132 34 59 4 105" fill="none" stroke="#80b5ae" strokeWidth="13" />
    <path d="M1170 291c-48 47-45 61-39 106s-66 54-50 91 64 58 25 91-31 67 6 109-34 80-29 132 34 59 4 105" fill="none" stroke="#c5e0d6" strokeWidth="4" />
    <path d="M198 751c89-41 89-81 125-139s91-61 84-133" fill="none" stroke="#a1c9c0" strokeWidth="7" />
    {mountains.map(([x,y,s])=><use key={`${x}-${y}`} href="#loop-karst" transform={`translate(${x} ${y}) scale(${s})`} opacity=".75" />)}
    {[0,1,2,3,4,5,6,7,8].map(i=><use key={i} href="#loop-pine" transform={`translate(${177+(i%3)*22} ${579+Math.floor(i/3)*26}) scale(.75)`} />)}
    {[[809,168],[828,180],[848,165],[918,302],[943,319],[969,309],[918,579],[941,585],[603,1043],[626,1056],[650,1044]].map(([x,y])=><use key={`${x}-${y}`} href="#loop-roof" transform={`translate(${x} ${y}) scale(.55)`} />)}
    <g transform="translate(840 64)"><path d="M0-9V-46M-10-8H10" stroke="#637565" strokeWidth="4" /><path d="M0-46h26l-4 10 4 10H0Z" fill="#bd593d" /><path d="m12-42 2 5h5l-4 3 1 5-4-3-4 3 1-5-4-3h5Z" fill="#f9dfa4" /></g>
    <g transform="translate(320 1155)" fill="#f7f2dc" stroke="#546c59" strokeWidth="2"><path d="M-24 0H24V28H-24ZM-30 0 0-20 30 0Z" /><path d="M-6 28V10Q0 3 6 10V28M-17 7v12m34-12v12" fill="none" /></g>
    <g fill="#738574" fontFamily="inherit" fontSize="17" fontWeight="600"><text x="1130" y="750" transform="rotate(90 1130 750)">SÔNG NHO QUẾ</text><text x="435" y="655" transform="rotate(-67 435 655)">Sông Miện</text><text x="590" y="580" fontSize="23" letterSpacing="4" opacity=".6">CAO NGUYÊN ĐÁ</text><text x="643" y="612" fontSize="18" letterSpacing="3" opacity=".6">ĐỒNG VĂN</text><text x="140" y="1248" fontSize="15">HÀ GIANG</text><text x="917" y="1075" fontSize="16">Hướng Bắc Mê</text></g>
    <g transform="translate(90 110)" fill="#526b58"><path d="M0-27 10 19 0 11-10 19Z" /><path d="M0-27V11l-10 8Z" fill="#c0cbb3" /><text y="-40" textAnchor="middle" fontSize="18" fontWeight="700">N</text></g>
  </>;
}
