import React, { useState, useEffect, useRef } from "react";

export const handler = ({ inputs, mechanic }) => {
  const { width, height, thickness } = inputs;

  const stroke = thickness;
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
          height / 2 - logoHeight / 2
        })`}
      >
        <path
          transform="translate(0, 0)"
          d="M0.404785 139.253V40.441H9.83414V139.253H0.404785ZM0.404785 29.4401V0.366211H9.83414V29.4401H0.404785Z"
          fill={red}
          stroke={red}
          strokeWidth={stroke}
        />

        <path
          transform="translate(40, 50)"
          d="M0.419922 99.2529V92.5738L43.2449 49.7488L0.616364 7.12022V0.833984H7.2955L49.7276 43.4625L91.9633 0.833984H98.6424V7.31667L56.0138 49.9452L98.8389 92.5738V99.2529H92.1597L49.5312 56.2315L7.09905 99.2529H0.419922Z"
          fill={red}
          stroke={red}
          strokeWidth={stroke}
        />

        <path
          transform="translate(150, 50)"
          d="M0.705078 139.721V0.441406H82.0333C98.0108 0.441406 110.19 4.63223 118.572 13.0139C126.954 21.3955 131.145 33.5751 131.145 49.5526V90.6096C131.145 106.587 126.954 118.767 118.572 127.148C110.19 135.53 98.0108 139.721 82.0333 139.721H0.705078ZM82.4262 130.684C95.1296 130.684 104.821 127.312 111.5 120.568C118.179 113.823 121.519 104.099 121.519 91.3954V48.5704C121.519 35.867 118.179 26.1757 111.5 19.4966C104.821 12.8174 95.1296 9.47787 82.4262 9.47787H10.1344V130.684H82.4262Z"
          fill={red}
          stroke={red}
          strokeWidth={stroke}
        />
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
    max: 40,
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
