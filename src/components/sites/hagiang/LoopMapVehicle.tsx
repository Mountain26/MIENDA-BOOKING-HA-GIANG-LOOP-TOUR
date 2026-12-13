"use client";

import { useEffect, useRef } from "react";
import styles from "./LoopMap.module.css";

export function LoopMapVehicle({ routeId, bikeId, flagId, duration, phase, index }: {
  routeId: string; bikeId: string; flagId: string; duration: number; phase: number; index: number;
}) {
  const vehicle = useRef<SVGGElement>(null);
  const facing = useRef<SVGAnimateTransformElement>(null);
  useEffect(() => {
    const path = vehicle.current?.ownerSVGElement?.getElementById(routeId) as SVGPathElement | null;
    if (!path || !facing.current) return;
    const length = path.getTotalLength();
    const first = path.getPointAtLength(0), second = path.getPointAtLength(4);
    let direction = second.x >= first.x ? 1 : -1;
    const times = ["0"], values = [`${direction} 1`];
    for (let i = 1; i < 512; i++) {
      const a = path.getPointAtLength(length * (i - 1) / 512), b = path.getPointAtLength(length * i / 512);
      if (Math.abs(b.x - a.x) < 2.5) continue;
      const next = b.x > a.x ? 1 : -1;
      if (next !== direction) { times.push(String(i / 512)); values.push(`${next} 1`); direction = next; }
    }
    times.push("1"); values.push(values.at(-1) || "1 1");
    facing.current.setAttribute("keyTimes", times.join(";")); facing.current.setAttribute("values", values.join(";"));
  }, [routeId]);
  return <g ref={vehicle} className={styles.moving} data-loop-vehicle={index}>
    <animateMotion dur={`${duration}s`} begin={`${-phase}s`} repeatCount="indefinite" rotate="0"><mpath href={`#${routeId}`} /></animateMotion>
    <g transform="scale(.58)" data-loop-rig><g data-road-jolt>
      <animateTransform attributeName="transform" type="translate" dur={index === 0 ? "1.31s" : "1.73s"} begin={`${-phase}s`} repeatCount="indefinite" keyTimes="0;.09;.14;.2;.27;.42;.49;.55;.62;.8;.86;.91;1" values="0 0;0 0;0 -4.5;0 1.5;0 0;0 0;0 -2;0 .8;0 0;0 0;0 -3;0 .6;0 0" />
      <g>
        <animateTransform attributeName="transform" type="rotate" dur={index === 0 ? "2.3s" : "2.7s"} begin={`${-phase}s`} repeatCount="indefinite" values="0;0;1.5;-1;0;0;-.7;.6;0" />
        <g><animateTransform ref={facing} attributeName="transform" type="scale" dur={`${duration}s`} begin={`${-phase}s`} repeatCount="indefinite" calcMode="discrete" keyTimes="0;1" values="1 1;1 1" /><use href={`#${bikeId}`} /></g>
        <use href={`#${flagId}`} />
      </g>
    </g></g>
  </g>;
}
