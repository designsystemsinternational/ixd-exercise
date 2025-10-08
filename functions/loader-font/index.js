import React, { useState, useEffect, useRef } from "react";

import "./style.css";

export const handler = ({ inputs, mechanic }) => {
  const { width, height, thickness } = inputs;

  const fontWeight = thickness;
  const isPlaying = useRef(true);
  const frameCount = useDrawLoop(isPlaying.current);

  const white = "#ffffff";
  const red = "#E61F00";

  let logoWidth = 260;
  let logoHeight = 180;

  return (
    <svg width={width} height={height}>
      <rect fill={white} width={width} height={height} />
      <g
        transform={`translate(${width / 2 - logoWidth / 2},${
          height - logoHeight / 2
        })`}
      >
        <text
          style={{
            fontFamily: "ixd",
            fontSize: 200,
            fontVariationSettings: `"wght" ${fontWeight}`,
            fill: red,
          }}
        >
          ixd
        </text>
      </g>
    </svg>
  );
};

export const inputs = {
  width: {
    type: "number",
    default: 400,
  },
  height: {
    type: "number",
    default: 300,
  },

  thickness: {
    type: "number",
    default: 0,
    min: 0,
    max: 800,
    slider: true,
  },
};

export const presets = {
  medium: {
    width: 800,
    height: 600,
  },
  large: {
    width: 1600,
    height: 1200,
  },
};

export const settings = {
  engine: require("@mechanic-design/engine-react"),
  animated: true,
};

const useDrawLoop = (isPlaying) => {
  const raf = useRef();
  const [frameCount, setFrameCount] = useState(0);

  useEffect(() => {
    cancelAnimationFrame(raf.current);

    if (!isPlaying) {
      return;
    }

    const draw = () => {
      setFrameCount((cur) => cur + 1);
      raf.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf.current);
    };
  }, [isPlaying]);

  return frameCount;
};
