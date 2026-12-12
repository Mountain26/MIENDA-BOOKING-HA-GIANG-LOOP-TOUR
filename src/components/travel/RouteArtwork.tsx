import type { ReactNode } from "react";
import type { ServiceKey } from "@/lib/travel/types";
import styles from "./RouteArtwork.module.css";

/** All paths are independently authored. Shared rigs, separately composed stages. */
export function BusRig() {
  return (
    <g>
      <ellipse cx="126" cy="107" rx="116" ry="9" fill="#18382b" opacity=".18" />
      <path
        d="M12 80V27Q12 10 30 10H194Q232 12 244 52V88H12Z"
        fill="#c77943"
        stroke="#634f35"
        strokeWidth="2"
      />
      <path d="M21 23H186V65H21Z" fill="#f6d6a0" />
      <path d="M196 23Q224 29 231 53H196Z" fill="#b2c6b1" />
      <path d="M20 69H235V87H20Z" fill="#2c5f4b" />
      <path d="M20 78H235" stroke="#edd39e" strokeWidth="2" />
      {[47, 80, 113, 146, 179].map((x) => (
        <g key={x}>
          <path d={`M${x} 23V64`} stroke="#a7794a" strokeWidth="4" />
          <path d={`M${x + 3} 25v32l13 5V25Z`} fill="#fff0c9" opacity=".75" />
        </g>
      ))}
      <g data-art-part="door" className={styles.busDoor}>
        <path
          d="M199 54H222V91H199Z"
          fill="#476e59"
          stroke="#f4d7a6"
          strokeWidth="2"
        />
        <path d="M203 58h15v18h-15Z" fill="#b7cdb6" />
      </g>
      {[48, 192].map((x) => (
        <g key={x}>
          <circle cx={x} cy="94" r="17" fill="#254438" />
          <g className={styles.wheel}>
            <circle cx={x} cy="94" r="10" fill="#e3dfb9" />
            <path
              d={`M${x - 7} 94h14m-7-7v14`}
              stroke="#718168"
              strokeWidth="2"
            />
          </g>
          <circle cx={x} cy="94" r="4" fill="#7b8a70" />
        </g>
      ))}
      <path
        d="M13 84H4V92H18M235 75H246V81H235"
        fill="#f7e1a0"
        className={styles.lamp}
      />
      <text
        x="104"
        y="81"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        letterSpacing="2"
        fill="#f8edcc"
      >
        MIENDA · JOURNEY
      </text>
      <path d="M232 31h8v21" fill="none" stroke="#526b55" strokeWidth="3" />
    </g>
  );
}
export function LodgeRig() {
  return (
    <g>
      <ellipse cx="152" cy="248" rx="139" ry="12" fill="#27452d" opacity=".2" />
      <path
        d="M57 154v83M241 154v83M118 154v83M198 154v83"
        stroke="#6c5735"
        strokeWidth="8"
      />
      <path
        d="M40 74H253V186H40Z"
        fill="#ad8350"
        stroke="#695233"
        strokeWidth="3"
      />
      {[91, 109, 127, 145, 163, 181].map((y) => (
        <path key={y} d={`M43 ${y}H250`} stroke="#805d38" strokeWidth="3" />
      ))}
      <path
        d="M18 77 78 13H220L277 77Z"
        fill="#a45f3e"
        stroke="#674c33"
        strokeWidth="3"
      />
      {[31, 44, 58, 71].map((y) => (
        <path
          key={y}
          d={`M${82 - y * 0.7} ${y}H${216 + y * 0.7}`}
          stroke="#d39b68"
          strokeWidth="2"
        />
      ))}
      <path
        d="M91 15 52 75M128 15 112 75M168 15 180 75M205 15 245 75"
        stroke="#c08a56"
        strokeWidth="3"
      />
      {[60, 190].map((x) => (
        <g key={x}>
          <path
            d={`M${x} 97h43v47h-43Z`}
            fill="#f7d997"
            stroke="#6c5635"
            strokeWidth="4"
          />
          <path
            d={`M${x + 21} 98v45M${x} 121h43`}
            stroke="#ae8350"
            strokeWidth="3"
          />
        </g>
      ))}
      <path d="M120 106H169V185H120Z" fill="#594f34" />
      <path d="M126 112h36v68h-36Z" fill="#e5ba70" />
      <path
        d="M28 178H264V193H28ZM34 163H259M36 152V184M68 152V184M101 152V184M193 152V184M227 152V184M258 152V184"
        fill="#936c42"
        stroke="#654f32"
        strokeWidth="4"
      />
      <path d="M151 193 193 246H108Z" fill="#a87d4b" />
      {[202, 213, 224, 235, 245].map((y) => (
        <path
          key={y}
          d={`M${151 - (y - 193) * 0.82} ${y}H${151 + (y - 193) * 0.82}`}
          stroke="#e1c38d"
          strokeWidth="3"
        />
      ))}
      <path d="M235 188v-32h18v32" fill="#335f3c" />
      <path d="M228 156q14-40 29 0" fill="#607a3e" />
      <text
        x="148"
        y="67"
        fontSize="8"
        textAnchor="middle"
        fill="#fbe9bd"
        letterSpacing="2"
      >
        MIỀN ĐÁ NỞ HOA
      </text>
    </g>
  );
}
export function PersonRig({
  color = "#e5b46f",
  backpack = false,
}: {
  color?: string;
  backpack?: boolean;
}) {
  return (
    <g>
      <ellipse cx="14" cy="60" rx="13" ry="3" fill="#234d36" opacity=".2" />
      <path
        className={styles.legs}
        d="m10 39-6 19m13-19 8 18"
        stroke="#354d3c"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d="M6 21Q14 14 22 22L24 42H5Z" fill={color} />
      <circle cx="14" cy="10" r="8" fill="#d6ad7a" />
      <path d="M5 10Q4-5 21 2l4 7Z" fill="#3f5540" />
      {backpack && <path d="M0 22h8v20H0Z" fill="#637d58" />}
      <path
        d="m7 25-5 13m19-13 7 9"
        fill="none"
        stroke="#c9a278"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  );
}
export function BikeRig({ passenger = false, rider = true }: { passenger?: boolean; rider?: boolean }) {
  return (
    <g>
      <ellipse cx="107" cy="125" rx="101" ry="9" fill="#1b3f2f" opacity=".22" />
      {[42, 167].map((x) => (
        <g key={x}>
          <circle cx={x} cy="100" r="28" fill="#263e34" />
          <circle
            cx={x}
            cy="100"
            r="20"
            fill="#b8c6ad"
            stroke="#657765"
            strokeWidth="3"
          />
          {[0, 45, 90, 135].map((angle) => (
            <path
              key={angle}
              d={`M${x - 16} 100h32`}
              transform={`rotate(${angle} ${x} 100)`}
              stroke="#e5e5c9"
              strokeWidth="1.5"
            />
          ))}
          <circle cx={x} cy="100" r="5" fill="#5c6e56" />
        </g>
      ))}
      <path
        d="M40 91 68 55 121 58 158 94 96 100Z"
        fill="#a65e3a"
        stroke="#6c5338"
        strokeWidth="3"
      />
      <path d="M68 57 98 50 127 58 117 77H70Z" fill="#ddad69" />
      <path d="M65 48h61v10H61Z" fill="#2a4939" />
      <path
        d="M149 45 166 98M142 45h22l10 12M145 44l-4-20 16-3"
        fill="none"
        stroke="#526c58"
        strokeWidth="5"
      />
      <path
        d="M22 76q19-12 40 0M148 74q22-11 39 6"
        fill="none"
        stroke="#d5b984"
        strokeWidth="7"
      />
      <path
        d="M80 76h31v24H76Z"
        fill="#65715a"
        stroke="#364d3e"
        strokeWidth="3"
      />
      <path
        d="M109 98h39"
        stroke="#a7ad91"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="m62 65-22 34h55l24-32"
        fill="none"
        stroke="#c3bd96"
        strokeWidth="3"
      />
      <path
        d="M175 45 252 28v44l-77-18Z"
        fill="#fbe7ad"
        opacity=".14"
        className={styles.beam}
      />
      <circle
        cx="166"
        cy="50"
        r="9"
        fill="#fbe7ad"
        stroke="#7b835f"
        strokeWidth="3"
        className={styles.lamp}
      />
      {rider && <g>
      <path d="M57 55V29Q72 14 89 26L110 57" fill="#315948" />
      <path
        d="m81 39 28 11 27-7M87 57 118 76 99 94"
        fill="none"
        stroke="#d7bb83"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <circle cx="78" cy="14" r="12" fill="#d3ad77" />
      <path d="M65 14Q63-8 84 0l8 14Z" fill="#edc77e" />
      </g>}
      {passenger && (
        <g>
          <path d="M38 55V25q9-11 18 0l9 32" fill="#c88557" />
          <circle cx="48" cy="13" r="10" fill="#d3ab76" />
          <path d="M36 13Q35-4 52 1l8 12" fill="#4a6a50" />
          <path
            d="m45 53 25 25-13 18"
            stroke="#304d3d"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
}
export function CarRig() {
  return (
    <g>
      <ellipse cx="131" cy="108" rx="121" ry="8" fill="#163d30" opacity=".2" />
      <path
        d="m15 59 39-12 31-36h95l41 38 26 9v37H11Z"
        fill="#e5dbc0"
        stroke="#647260"
        strokeWidth="3"
      />
      <path d="m88 20-26 28h63V20Zm46 0v28h68l-28-28Z" fill="#81a99c" />
      <path
        d="M130 54v37M211 56v35M144 60h13"
        stroke="#8d9c80"
        strokeWidth="2"
      />
      <path d="M12 81H247v11H12Z" fill="#37654f" />
      {[57, 199].map((x) => (
        <g key={x}>
          <circle cx={x} cy="96" r="20" fill="#284337" />
          <circle cx={x} cy="96" r="12" fill="#d6d7b5" />
          <circle cx={x} cy="96" r="5" fill="#6d8269" />
        </g>
      ))}
      <path
        d="M233 62h15v10h-15ZM11 62h9v9h-9Z"
        fill="#f7d68e"
        className={styles.lamp}
      />
      <path
        d="M228 65 320 49v47l-92-24"
        fill="#f7d68e"
        opacity=".12"
        className={styles.beam}
      />
      <text
        x="129"
        y="78"
        fontSize="8"
        fill="#345840"
        textAnchor="middle"
        letterSpacing="2"
      >
        MIENDA
      </text>
    </g>
  );
}
function Tree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 0v65" stroke="#56704c" strokeWidth="5" />
      <path
        d="M0-45C-25-29-41 7-19 19c-24 19 4 43 21 31 25 13 44-16 23-30 21-15 0-55-25-65Z"
        fill="#375f42"
      />
      <path
        d="M-2-26C-16-11-18 2-13 12"
        stroke="#82905e"
        strokeWidth="3"
        fill="none"
      />
    </g>
  );
}
const ridges: Record<ServiceKey, string[]> = {
  tours: [
    "M-50 360C12 301 56 325 101 299S125 192 151 199Q165 183 181 213L191 252Q208 279 231 257C252 235 250 170 275 153Q291 140 308 158L321 222Q342 254 371 225C399 191 405 139 429 146Q446 125 468 153L486 210C510 249 539 239 564 215S585 128 610 119Q631 99 650 135L670 214C693 257 724 232 749 215S777 158 801 166C837 178 831 248 867 253S925 211 950 224L1050 265",
    "M-40 465C20 422 58 401 99 412S160 462 201 421C226 393 237 326 261 325Q274 303 292 325L305 367C324 394 353 372 368 345L385 280Q400 259 419 280L436 340C453 391 481 420 518 410S561 341 581 326Q602 303 619 327L635 382C654 418 683 396 701 369L715 300Q735 276 752 304L771 369C797 418 827 413 851 389S887 341 914 352L1050 412",
  ],
  "bus-tickets": [
    "M-20 352Q73 277 155 326T335 287 520 281 706 221 890 271L1050 227",
    "M-40 456Q83 349 220 402T466 376 677 345 854 384 1050 322",
  ],
  homestays: [
    "M-40 322Q72 254 150 296L210 202Q229 181 247 218L300 286 360 257Q410 219 461 260L540 186Q563 164 586 207L648 268 726 242 814 301 917 258 1050 293",
    "M-30 451Q102 352 230 392T451 374 673 342 868 370 1050 331",
  ],
  "motorbike-rentals": [
    "M-30 395C40 368 57 302 93 291Q112 273 129 300L141 342C159 370 182 359 201 331L217 254Q235 224 255 250L272 311C294 357 319 341 340 315S365 208 392 201Q411 184 431 215L445 284C469 331 497 330 521 303L540 227Q556 205 575 232L597 302C623 349 658 347 686 313S710 238 737 228Q754 205 777 238L795 298C822 350 854 333 881 308S921 273 947 300L1050 343",
    "M-40 498C25 465 71 420 117 438S176 483 211 456L243 390Q263 371 282 397L298 434C316 455 336 430 348 403L367 346Q382 325 403 349L422 407C445 461 477 451 502 428S532 381 556 390L577 438C596 466 631 457 648 431L672 374Q689 351 710 380L724 426C753 470 784 451 807 425S836 373 861 393L898 448Q963 466 1050 418",
  ],
  "easy-riders": [
    "M-20 310C42 276 76 284 106 250S127 167 157 159Q179 141 193 177L208 225C226 255 250 247 268 218L287 174Q306 156 321 184L337 235C356 263 391 253 414 217L430 152Q446 131 463 158L484 225C507 271 548 265 577 240S608 175 635 183Q652 171 673 200L693 249C713 278 742 263 765 238L788 195Q805 177 825 204L845 253C878 288 919 265 950 281L1050 310",
    "M-30 460C33 427 72 382 114 400S168 441 197 418L232 363Q254 345 277 369L292 399C318 425 349 406 371 376L387 332Q407 308 430 338L447 388C476 429 511 416 541 388L561 352Q582 331 601 356L618 399C641 432 675 411 697 381L715 347Q736 326 757 355L775 399C796 433 829 420 852 402S902 375 928 404L1050 442",
  ],
  transfers: [
    "M-40 358Q85 258 192 310T403 278 615 304 819 241 1050 286",
    "M-40 467Q78 397 179 428T382 389 592 407 800 348 1050 401",
  ],
  combos: [
    "M-30 353 45 301 91 316 153 205Q170 176 189 212L233 282 280 247 335 304 394 181Q413 153 435 200L488 293 544 256 611 316 672 222Q695 191 716 235L766 294 825 265 900 337 970 289 1050 320",
    "M-20 450Q86 359 194 408L269 346Q298 320 326 365L381 419 438 371 500 438 564 360 627 404 701 337Q731 307 758 355L815 410 892 375 1050 409",
  ],
};
export function RouteArtwork({ service }: { service: ServiceKey }) {
  const [back, front] = ridges[service];
  const night = service === "bus-tickets";
  let foreground: ReactNode;
  switch (service) {
    case "tours":
      foreground = (
        <>
          <path
            d="M570 700C370 560 780 574 663 481S599 400 728 367"
            fill="none"
            stroke="#314f3e"
            strokeWidth="70"
            strokeLinecap="round"
          />
          <path
            d="M570 700C370 560 780 574 663 481S599 400 728 367"
            fill="none"
            stroke="#c8c59c"
            strokeWidth="36"
            strokeLinecap="round"
          />
          <path
            d="M570 700C370 560 780 574 663 481S599 400 728 367"
            fill="none"
            stroke="#f5e6ba"
            strokeWidth="2"
            strokeDasharray="10 13"
          />
          <g transform="translate(671 451) scale(.7)">
            <g className={styles.explorer}>
              <PersonRig backpack />
            </g>
          </g>
          <Tree x={875} y={455} scale={1.2} />
          <g className={styles.routeDot}>
            <circle cx="734" cy="355" r="13" fill="#e1ae68" />
            <circle cx="734" cy="355" r="4" fill="#fff7dc" />
          </g>
        </>
      );
      break;
    case "bus-tickets":
      foreground = (
        <>
          <path d="M-50 605 1060 451" stroke="#516452" strokeWidth="100" />
          <path d="M-50 587 1060 433" stroke="#e1d2a4" strokeWidth="3" />
          <path
            d="M-50 638 1060 484"
            stroke="#f4dc9c"
            strokeWidth="3"
            strokeDasharray="22 19"
          />
          <path
            d="M740 480v-130m-8 0h84v36h-84Z"
            fill="#d9bd83"
            stroke="#698371"
            strokeWidth="5"
          />
          <text
            x="774"
            y="373"
            fill="#294a3c"
            textAnchor="middle"
            fontSize="10"
          >
            HÀ GIANG
          </text>
          <g data-art-part="vehicle" className={styles.busTravel}>
            <g transform="scale(1.05) translate(-120 -111)">
              <BusRig />
            </g>
          </g>
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${850 + i * 16} 421) scale(.75)`}>
              <g
                className={`${styles.passenger} ${i === 1 ? styles.person1 : ""}`}
              >
                <PersonRig
                  color={i === 1 ? "#789681" : "#dbac69"}
                  backpack
                />
              </g>
            </g>
          ))}
        </>
      );
      break;
    case "homestays":
      foreground = (
        <>
          <g fill="none" stroke="#8f9d61" strokeWidth="18">
            <path d="M430 423Q650 329 1060 394" />
            <path d="M411 455Q704 352 1060 427" />
            <path d="M354 493Q673 390 1060 472" />
            <path d="M314 540Q697 431 1060 519" />
          </g>
          <path
            d="M635 600Q720 531 798 502L777 430"
            stroke="#d4c394"
            strokeWidth="20"
            fill="none"
          />
          <g transform="translate(650 250) scale(1.05)">
            <LodgeRig />
          </g>
          <g transform="translate(520 500) scale(.7)">
            <g className={styles.stayGuest}>
              <PersonRig color="#dbac69" backpack />
            </g>
          </g>
          <g transform="translate(626 468) scale(.75)">
            <g className={styles.hostWalk}>
              <PersonRig color="#c97f4f" />
            </g>
          </g>
          <path d="M845 284v-53h47v20h-47" fill="#c98c62" />
          <g className={styles.laundry}>
            <path d="M474 398h145" stroke="#8f7951" strokeWidth="2" />
            <path
              d="M494 399h23v29h-23Zm45 0h22v33h-22Zm43 0h20v26h-20Z"
              fill="#dcbf88"
            />
          </g>
          <Tree x={960} y={460} scale={1.4} />
        </>
      );
      break;
    case "motorbike-rentals":
      foreground = (
        <>
          <path
            d="M239 650Q540 432 1060 490"
            fill="none"
            stroke="#384e3c"
            strokeWidth="116"
          />
          <path
            d="M239 650Q540 432 1060 490"
            fill="none"
            stroke="#e6dbb3"
            strokeWidth="4"
            strokeDasharray="22 17"
          />
          <g data-art-part="vehicle" className={styles.bikeDepart}>
            <g transform="scale(1.25) translate(-104.5 -128)">
              <BikeRig />
            </g>
          </g>
          <g transform="translate(870 448) scale(.65)">
            <g className={styles.bikeGuest}>
              <PersonRig backpack />
            </g>
          </g>
          <path
            d="M545 450v-94h80v29h-80"
            fill="#d4b67c"
            stroke="#5f7453"
            strokeWidth="5"
          />
          <text
            x="585"
            y="376"
            textAnchor="middle"
            fontSize="10"
            fill="#38543b"
          >
            MIENDA
          </text>
        </>
      );
      break;
    case "easy-riders":
      foreground = (
        <>
          <path
            d="M-40 650C300 540 720 610 1080 470"
            fill="none"
            stroke="#d0c49b"
            strokeWidth="43"
          />
          <path
            d="M-40 650C300 540 720 610 1080 470"
            fill="none"
            stroke="#f9e6b2"
            strokeWidth="2"
            strokeDasharray="10 13"
          />
          <g data-art-part="vehicle" className={styles.riderJourney}>
            <g transform="scale(1.1) translate(-104.5 -128)">
              <BikeRig passenger />
            </g>
          </g>
          <Tree x={918} y={470} scale={1.2} />
        </>
      );
      break;
    case "transfers":
      foreground = (
        <>
          <path
            d="M-30 584Q510 438 1080 527"
            fill="none"
            stroke="#647565"
            strokeWidth="86"
          />
          <path
            d="M-30 584Q510 438 1080 527"
            fill="none"
            stroke="#eee0b5"
            strokeWidth="3"
            strokeDasharray="18 17"
          />
          <g data-art-part="vehicle" className={styles.carPickup}>
            <g transform="scale(0.95) translate(-128 -116)">
              <CarRig />
            </g>
          </g>
          <g transform="translate(829 410) scale(.8)">
            <g className={styles.pickupGuest}>
              <PersonRig backpack />
            </g>
          </g>
          <g transform="translate(890 377)">
            <path d="M0 25Q-22 0 0-11 22 0 0 25Z" fill="#c77f4f" />
            <circle cy="2" r="6" fill="#f8e1ae" />
          </g>
          <path d="M890 408v36" stroke="#84916c" strokeWidth="3" />
          <Tree x={976} y={462} />
        </>
      );
      break;
    case "combos":
      foreground = (
        <>
          <path
            d="M-40 562Q390 433 690 505T1060 513"
            fill="none"
            stroke="#b9b58e"
            strokeWidth="75"
          />
          <path
            d="M-40 562Q390 433 690 505T1060 513"
            fill="none"
            stroke="#e9d9ad"
            strokeWidth="43"
          />
          <path
            d="M-40 562Q390 433 690 505T1060 513"
            fill="none"
            stroke="#9f9c78"
            strokeWidth="2"
            strokeDasharray="11 15"
          />
          <g transform="translate(705 274) scale(.9)">
            <LodgeRig />
          </g>
          <g transform="translate(425 427) scale(1.03)">
            <g data-art-part="vehicle" className={styles.comboBus}>
              <BusRig />
            </g>
          </g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${646 + i * 9} 467) scale(.7)`}>
              <g
                data-art-part={`passenger-${i + 1}`}
                className={`${styles.passenger} ${styles["person" + i]}`}
              >
                <PersonRig color={["#dbac69", "#8ca879", "#c5835e"][i]} />
              </g>
            </g>
          ))}
          <Tree x={996} y={470} />
        </>
      );
      break;
  }
  return (
    <svg
      className={styles.canvas}
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
      data-artwork={service}
    >
      <defs>
        <clipPath id={`cliff-${service}`}>
          <path d={`${front}V650H-50Z`} />
        </clipPath>
        <linearGradient id={`sky-${service}`} x2="0" y2="1">
          <stop
            stopColor={
              night
                ? "#142f39"
                : service === "homestays"
                  ? "#c6c29a"
                  : service === "transfers"
                    ? "#a3b8ac"
                    : "#8cafa4"
            }
          />
          <stop offset="1" stopColor={night ? "#81988b" : "#ede0b6"} />
        </linearGradient>
        <linearGradient id={`ridge-${service}`} x2=".7" y2="1">
          <stop stopColor={night ? "#35545a" : "#6b9080"} />
          <stop offset="1" stopColor="#b7c49c" />
        </linearGradient>
        <linearGradient id={`grand-${service}`} x2="0" y2="1">
          <stop stopColor={night ? "#24464f" : "#8ea596"} />
          <stop offset="1" stopColor={night ? "#1d3a43" : "#b9c7aa"} />
        </linearGradient>
      </defs>
      <rect width="1000" height="600" fill={`url(#sky-${service})`} />
      <circle
        cx={
          service === "homestays"
            ? 570
            : service === "bus-tickets"
              ? 824
              : service === "transfers"
                ? 755
                : 860
        }
        cy={service === "homestays" ? 205 : 170}
        r={night ? 37 : 52}
        fill={night ? "#f5efd1" : "#f5d899"}
      />
      {night &&
        [50, 120, 220, 340, 610, 720, 930].map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy={43 + (i % 3) * 38}
            r="1.5"
            fill="#f8eac6"
            opacity=".65"
          />
        ))}
      <path
        d="M-40 380 40 250 95 320 160 220 225 330 290 270 355 340 425 240 490 320 560 260 630 350 700 280 770 340 850 235 915 320 985 270 1050 350V650H-40Z"
        fill={`url(#grand-${service})`}
        opacity=".72"
      />
      <g className={styles.far}>
        <path d={`${back}V650H-50Z`} fill={`url(#ridge-${service})`} />
        <path
          d={`${back}V650H-50Z`}
          fill="none"
          stroke="#cdd3af"
          strokeWidth="2"
          opacity=".3"
        />
      </g>
      <g className={styles.middle}>
        <path
          d={`${front}V650H-50Z`}
          fill={
            night ? "#2c5153" : service === "homestays" ? "#69855a" : "#3c6b56"
          }
        />
        <path
          d={`${front}V650H-50Z`}
          fill="none"
          stroke="#b3bf8e"
          strokeWidth="3"
          opacity=".3"
        />
        <g
          clipPath={`url(#cliff-${service})`}
          fill="none"
          stroke="#b7bd8b"
          opacity=".22"
        >
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((j) => (
            <path
              key={j}
              d={`M${220 + j * 71} 230q-21 62-7 124t-13 150`}
              strokeWidth={j % 3 === 0 ? 4 : 1.5}
            />
          ))}
        </g>
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M200 ${463 + i * 21}Q430 ${370 + i * 30} 640 ${458 + i * 17}T1080 ${422 + i * 22}`}
            fill="none"
            stroke="#9fae78"
            opacity=".18"
            strokeWidth="3"
          />
        ))}
      </g>
      {service === "tours" && (
        <path
          d="M1020 321Q672 420 809 474T690 660"
          stroke="#85b8a6"
          strokeWidth="26"
          fill="none"
        />
      )}
      <g className={styles.foreground}>{foreground}</g>
      <g fill="none" stroke="#304f3d" strokeWidth="2" opacity=".65">
        <path d="m720 171 8-4 8 4m35-12 6-3 6 3m-80 18 5-3 5 3" />
      </g>
    </svg>
  );
}
