import type { ServiceKey } from "@/lib/travel/types";
import { HomeBusRig } from "@/components/sites/hagiang/HomeBusRig";
import { BikeRig, CarRig } from "./RouteArtwork";
import { SceneCharacter, SeatedRider } from "./SceneCharacter";
import { HomestayFamilyStory } from "./HomestayFamilyStory";
import { ComboArrivalStory } from "./ComboArrivalStory";
import styles from "./ServiceMistScene.module.css";

function Bike({ rental = false, index = 0 }: { rental?: boolean; index?: number }) {
  return (
    <g transform={`translate(${rental ? 700 : 650 + index * 150} 449) scale(.45)`}>
      <BikeRig rider={false} />
      <g transform="translate(78 51)">
        <g className={rental ? styles.deliveryRider : undefined}>
          <SeatedRider color="#66877c" />
        </g>
        {rental && <g className={styles.newRider}><SeatedRider /></g>}
      </g>
      {!rental && <>
        <g transform="translate(43 48)" className={styles.seatedGuest}>
          <SeatedRider color={index ? "#8fa58a" : "#d7a66a"} passenger />
        </g>
        <path d="M13 52V-7" stroke="#d7c092" strokeWidth="3" />
        <rect x="-17" y="-31" width="61" height="25" rx="4" fill="#f1dfad" stroke="#688477" strokeWidth="2" />
        <text x="13" y="-14" textAnchor="middle" fontSize="13" fontWeight="800" fill="#294b3d">XE ÔM</text>
      </>}
    </g>
  );
}

export function ServiceSceneStory({ service }: { service: ServiceKey }) {
  if (service === "combos") return (
    <g className={styles.stage} data-story={service} data-cycle-seconds="14">
      <ComboArrivalStory />
    </g>
  );
  if (service === "homestays") return (
    <g className={styles.stage} data-story={service} data-cycle-seconds="14">
      <HomestayFamilyStory />
    </g>
  );
  const rental = service === "motorbike-rentals";
  const easy = service === "easy-riders";
  const car = service === "transfers";
  const cabin = service === "bus-tickets";
  return (
    <g className={styles.stage} data-story={service} data-cycle-seconds="14">
      {cabin && <g transform="translate(900 438)" data-scene-part="bus-stop">
        <path d="M0 65V0" stroke="#6d826c" strokeWidth="4" />
        <rect x="-30" y="-18" width="60" height="29" rx="5" fill="#e8d6aa" />
        <text y="-6" textAnchor="middle" fontSize="7" fontWeight="800" fill="#305347">HÀ GIANG</text>
        <text y="4" textAnchor="middle" fontSize="6" fill="#305347">CABIN</text>
      </g>}

      <g className={styles.vehicle} data-scene-part="service-vehicle">
        {rental || easy ? <>
          <Bike rental={rental} />
          {easy && <Bike index={1} />}
        </> : car ? <g transform="translate(700 443) scale(.52)">
          <CarRig />
          <g transform="translate(103 31)">
            <circle r="5" fill="#dcb58a" /><path d="M-6 15V7Q0 1 6 7V15" fill="#507366" />
          </g>
          <g className={styles.carDoor}>
            <path d="M132 20H174L207 49V88H132Z" fill="#e5dbc0" stroke="#748675" strokeWidth="2" />
            <path d="M138 25H172L197 47H138Z" fill="#81a99c" />
            <path d="M140 57h13" stroke="#617b68" strokeWidth="3" />
          </g>
          <g className={styles.seatedGuest} transform="translate(149 32)" data-scene-part="car-passenger">
            <circle r="5" fill="#dcb58a" /><path d="M-6 15V7Q0 1 6 7V15" fill="#d6a56b" />
          </g>
        </g> : <g transform="translate(640 440) scale(.58)"><HomeBusRig /></g>}
      </g>

      {rental && <>
        <g transform="translate(775 505) scale(.72)">
          <g className={styles.deliveryPerson} data-scene-part="handover-staff">
            <SceneCharacter color="#66877c" walking greeting helmet />
            <g className={styles.keys}>
              <circle cx="21" cy="-30" r="3" fill="none" stroke="#f4d399" strokeWidth="2" />
              <path d="m23-28 6 6m-2-2 3-2" stroke="#f4d399" strokeWidth="2" />
            </g>
          </g>
        </g>
        <g transform="translate(830 505) scale(.72)">
          <g className={styles.rentalGuest} data-scene-part="waiting-renter"><g transform="scale(-1 1)"><SceneCharacter walking greeting helmet /></g></g>
        </g>
      </>}

      {easy && [0, 1].map((index) => <g key={index} transform={`translate(${755 + index * 150} 505) scale(.72)`}>
        <g className={styles.bikeGuest} data-scene-part={`waiting-passenger-${index + 1}`}>
          <g transform="scale(-1 1)"><SceneCharacter color={index ? "#8fa58a" : "#d7a66a"} walking greeting helmet /></g>
        </g>
      </g>)}

      {car && <g transform="translate(850 505) scale(.72)">
        <g className={styles.carGuest} data-scene-part="boarding-car"><g transform="scale(-1 1)"><SceneCharacter walking greeting /></g></g>
      </g>}

      {cabin && [0, 1].map((index) => <g key={index} transform={`translate(${855 + index * 28} 505) scale(.72)`}>
        <g className={styles.busGuest} style={{ animationDelay: `${index * .38}s` }} data-scene-part={`walking-guest-${index + 1}`}>
          <SceneCharacter color={index ? "#8fa58a" : "#d7a66a"} walking greeting />
        </g>
      </g>)}
    </g>
  );
}
