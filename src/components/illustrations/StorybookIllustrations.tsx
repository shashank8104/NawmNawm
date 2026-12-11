import React from "react";

export function BotanicalBranch({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      className={`${flip ? "-scale-x-100" : ""} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M18 164C54 128 96 86 184 26"
        stroke="#A7B58A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Leaves along stem */}
      <path
        d="M52 132C34 120 26 98 34 86C50 88 60 108 52 132Z"
        fill="#D9DFC5"
        stroke="#A7B58A"
        strokeWidth="1.5"
      />
      <path
        d="M78 108C96 118 122 114 128 100C114 88 92 92 78 108Z"
        fill="#D9DFC5"
        stroke="#A7B58A"
        strokeWidth="1.5"
      />
      <path
        d="M112 78C92 64 88 42 98 32C116 36 122 58 112 78Z"
        fill="#A7B58A"
        fillOpacity="0.45"
        stroke="#A7B58A"
        strokeWidth="1.5"
      />
      <path
        d="M145 54C165 62 188 54 192 40C178 30 156 38 145 54Z"
        fill="#D9DFC5"
        stroke="#A7B58A"
        strokeWidth="1.5"
      />
      {/* Small blossom */}
      <circle cx="186" cy="24" r="6" fill="#FBF8F2" stroke="#C69B72" strokeWidth="1.5" />
      <circle cx="195" cy="29" r="5" fill="#FBF8F2" stroke="#C69B72" strokeWidth="1.5" />
      <circle cx="184" cy="34" r="5" fill="#FBF8F2" stroke="#C69B72" strokeWidth="1.5" />
      <circle cx="188" cy="29" r="3.5" fill="#C69B72" />
    </svg>
  );
}

export function WildflowerSprig({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 90 130"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M45 124C44 92 46 62 45 34"
        stroke="#A7B58A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M45 96C30 90 22 76 26 66C36 68 44 82 45 96Z"
        fill="#D9DFC5"
        stroke="#A7B58A"
        strokeWidth="1.4"
      />
      <path
        d="M45 80C60 74 68 60 64 50C54 52 46 66 45 80Z"
        fill="#D9DFC5"
        stroke="#A7B58A"
        strokeWidth="1.4"
      />
      {/* Flower petals */}
      <circle cx="45" cy="20" r="8" fill="#FBF8F2" stroke="#C69B72" strokeWidth="1.4" />
      <circle cx="33" cy="28" r="7.5" fill="#FBF8F2" stroke="#C69B72" strokeWidth="1.4" />
      <circle cx="57" cy="28" r="7.5" fill="#FBF8F2" stroke="#C69B72" strokeWidth="1.4" />
      <circle cx="38" cy="40" r="7.5" fill="#FBF8F2" stroke="#C69B72" strokeWidth="1.4" />
      <circle cx="52" cy="40" r="7.5" fill="#FBF8F2" stroke="#C69B72" strokeWidth="1.4" />
      <circle cx="45" cy="30" r="6" fill="#C69B72" />
    </svg>
  );
}

export function ButterflyIllustration({
  className = "",
  color = "#C69B72",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left wings */}
      <path
        d="M31 27C23 12 8 8 6 19C4 28 18 32 31 28Z"
        fill={color}
        fillOpacity="0.28"
        stroke="#704F3B"
        strokeWidth="1.4"
      />
      <path
        d="M31 29C22 31 12 40 18 45C24 49 30 39 31 29Z"
        fill="#D9DFC5"
        fillOpacity="0.7"
        stroke="#704F3B"
        strokeWidth="1.3"
      />
      {/* Right wings */}
      <path
        d="M33 27C41 12 56 8 58 19C60 28 46 32 33 28Z"
        fill={color}
        fillOpacity="0.28"
        stroke="#704F3B"
        strokeWidth="1.4"
      />
      <path
        d="M33 29C42 31 52 40 46 45C40 49 34 39 33 29Z"
        fill="#D9DFC5"
        fillOpacity="0.7"
        stroke="#704F3B"
        strokeWidth="1.3"
      />
      {/* Body & antennae */}
      <path
        d="M32 19V39"
        stroke="#49372B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M32 19C30 14 27 11 24 11M32 19C34 14 37 11 40 11"
        stroke="#704F3B"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StorybookCloud({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 76"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M28 58H146C160 58 170 48 170 36C170 25 161 16 150 16C146 7 136 2 125 4C116 -2 98 -1 90 10C80 4 64 8 59 20C45 19 32 28 30 40C20 41 14 48 16 55C18 57 22 58 28 58Z"
        fill="#FBF8F2"
        stroke="#C69B72"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function MeadowGrassStrip({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 110"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 68C180 34 360 94 540 58C720 22 900 84 1080 54C1260 24 1360 64 1440 48V110H0V68Z"
        fill="#D9DFC5"
        fillOpacity="0.65"
      />
      <path
        d="M0 84C220 56 420 104 680 74C940 44 1180 96 1440 68V110H0V84Z"
        fill="#A7B58A"
        fillOpacity="0.32"
      />
      {/* Grass blades */}
      <path
        d="M84 84L80 62M90 84L94 64M260 74L255 52M266 76L272 56M490 82L486 58M496 82L503 60M740 74L735 50M746 74L752 54M980 78L976 54M986 78L992 58M1240 74L1235 50M1246 74L1253 56"
        stroke="#A7B58A"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WoodenCartIllustration({
  className = "",
  wheelRotationClass = "",
}: {
  className?: string;
  wheelRotationClass?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Cart main wooden bed */}
      <path
        d="M36 62H324L306 138H54L36 62Z"
        fill="#EDE3D2"
        stroke="#704F3B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Horizontal wood plank lines */}
      <path
        d="M42 88H318M48 114H312"
        stroke="#C69B72"
        strokeWidth="1.8"
      />
      {/* Vertical wooden slats */}
      <path
        d="M110 62V138M180 62V138M250 62V138"
        stroke="#704F3B"
        strokeOpacity="0.45"
        strokeWidth="1.8"
      />
      {/* Top wooden rim */}
      <rect
        x="28"
        y="52"
        width="304"
        height="14"
        rx="6"
        fill="#C69B72"
        stroke="#704F3B"
        strokeWidth="2.2"
      />
      {/* Hitch ring on left for rope */}
      <circle
        cx="26"
        cy="104"
        r="8"
        fill="#F7F1E6"
        stroke="#704F3B"
        strokeWidth="2.5"
      />
      {/* Left Wheel */}
      <g className={wheelRotationClass} style={{ transformOrigin: "100px 156px" }}>
        <circle
          cx="100"
          cy="156"
          r="30"
          fill="#EDE3D2"
          stroke="#704F3B"
          strokeWidth="3"
        />
        <circle cx="100" cy="156" r="22" stroke="#C69B72" strokeWidth="1.8" />
        <path
          d="M100 126V186M70 156H130M79 135L121 177M121 135L79 177"
          stroke="#704F3B"
          strokeWidth="2"
        />
        <circle cx="100" cy="156" r="7" fill="#704F3B" />
      </g>
      {/* Right Wheel */}
      <g className={wheelRotationClass} style={{ transformOrigin: "260px 156px" }}>
        <circle
          cx="260"
          cy="156"
          r="30"
          fill="#EDE3D2"
          stroke="#704F3B"
          strokeWidth="3"
        />
        <circle cx="260" cy="156" r="22" stroke="#C69B72" strokeWidth="1.8" />
        <path
          d="M260 126V186M230 156H290M239 135L281 177M281 135L239 177"
          stroke="#704F3B"
          strokeWidth="2"
        />
        <circle cx="260" cy="156" r="7" fill="#704F3B" />
      </g>
    </svg>
  );
}
