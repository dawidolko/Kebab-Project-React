/*
 * The kebab itself. Every layer is one group that knows where it stands when the kebab is
 * whole and when it is taken apart, and the browser moves it between the two.
 */
import React, { memo, useLayoutEffect, useMemo, useRef, useState } from "react";
import { nameOf } from "../../data/ingredients.js";
import { FRAME, layersOf } from "../../drawing/kebab.js";
import { sentenceOf } from "../../lib/build.js";

const Art = memo(({ art, className }) => <g className={className} dangerouslySetInnerHTML={{ __html: art }} />);

const at = (y, scale) => ({
  transform: `translate(${scale === undefined ? 0 : FRAME.width / 2}px, ${y}px)${scale === undefined ? "" : ` scale(${scale})`}`,
});

/** Layers taken out a moment ago, kept long enough to fly away. */
function useLeaving(layers) {
  const before = useRef(layers);
  const [leaving, setLeaving] = useState([]);
  useLayoutEffect(() => {
    const gone = before.current.filter(
      (old) => old.name !== "back" && old.name !== "front" && !layers.some((layer) => layer.name === old.name),
    );
    before.current = layers;
    if (!gone.length) return undefined;
    setLeaving(gone);
    const timer = setTimeout(() => setLeaving([]), 340);
    return () => clearTimeout(timer);
  }, [layers]);
  return leaving;
}

function Labels({ art, bread }) {
  const { scale, y } = art.apart;
  const named = art.layers.filter((layer) => layer.name !== "back");
  return (
    <g className="stage__labels" aria-hidden="true">
      {named.map((layer, i) => {
        const left = i % 2 === 1;
        const height = y + layer.mid * scale;
        const edge = 400 + (left ? -1 : 1) * (layer.name === "front" ? art.side : art.reach + 34) * scale;
        const end = 400 + (left ? -1 : 1) * 196;
        return (
          <g key={layer.name}>
            <path d={`M${edge} ${height}H${end}`} />
            <circle cx={edge} cy={height} r="4" />
            <text x={end + (left ? -10 : 10)} y={height} dy=".34em" textAnchor={left ? "end" : "start"}>
              {layer.name === "front" ? nameOf(bread) : nameOf(layer.name)}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export default function Stage({ build, apart }) {
  const art = useMemo(() => layersOf(build), [build]);
  const leaving = useLeaving(art.layers);
  const state = apart ? "apart" : "whole";
  const { y, scale } = art[state];

  return (
    <svg className="stage__kebab" data-apart={apart || undefined} viewBox={`0 0 ${FRAME.width} ${FRAME.height}`} role="img" aria-label={sentenceOf(build)}>
      <defs dangerouslySetInnerHTML={{ __html: art.defs }} />
      <g className="moves" style={at(y, scale)}>
        <g className="moves" style={at(art.shadow[state])}>
          <Art art={art.shadow.art} />
        </g>
        {art.layers.map((layer, i) => {
          const isBread = layer.name === "back" || layer.name === "front";
          return (
            <g key={isBread ? `${layer.name}-${build.bread}` : layer.name} className="moves" style={{ ...at(layer[state]), "--i": i }}>
              <Art art={layer.art} className="lands" />
            </g>
          );
        })}
        {leaving.map((layer) => (
          <g key={`gone-${layer.name}`} style={at(layer[state])}>
            <Art art={layer.art} className="flies" />
          </g>
        ))}
      </g>
      <Labels art={art} bread={build.bread} />
    </svg>
  );
}
