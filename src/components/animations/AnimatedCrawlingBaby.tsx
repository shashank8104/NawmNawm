"use client";

import React from "react";

interface AnimatedCrawlingBabyProps {
  /** Continuous crawl phase in radians, driven by scroll progress */
  phase: number;
  className?: string;
}

/**
 * Biomechanically-rigged animated baby with a real contralateral crawling gait:
 * - Far limbs (left arm + right leg) and near limbs (right arm + left leg)
 *   move in opposite phases (180 deg offset).
 * - Multi-jointed shoulder->elbow->hand and hip->knee->foot kinematics
 *   produce natural lift, reach, plant, and push-back arcs.
 * - Head stays lifted and looks forward toward the food bowl.
 */
export function AnimatedCrawlingBaby({
  phase,
  className = "",
}: AnimatedCrawlingBabyProps) {
  // Contralateral gait phases
  const nearArmPhase = phase;
  const farArmPhase = phase + Math.PI;
  const nearLegPhase = phase + Math.PI; // opposite to near arm
  const farLegPhase = phase; // same as near arm

  // Helper to compute natural 2-segment limb joint angles (in degrees)
  const armPose = (p: number) => {
    const swing = Math.sin(p); // -1 (back) to +1 (forward)
    const lift = Math.max(0, Math.cos(p)); // > 0 during swing-forward recovery
    // Shoulder swings from -28 deg (back) to +34 deg (forward)
    const shoulderDeg = swing * 30 - lift * 10;
    // Elbow bends more during lift, straightens on plant
    const elbowDeg = -18 - lift * 38 + Math.max(0, -swing) * 10;
    return { shoulderDeg, elbowDeg };
  };

  const legPose = (p: number) => {
    const swing = Math.sin(p);
    const lift = Math.max(0, Math.cos(p));
    // Hip swings thigh forward/backward
    const hipDeg = swing * 26 - lift * 12;
    // Knee bends naturally (~75-105 deg) for crawling on hands and knees
    const kneeDeg = 82 + lift * 22 - swing * 12;
    return { hipDeg, kneeDeg };
  };

  const nearArm = armPose(nearArmPhase);
  const farArm = armPose(farArmPhase);
  const nearLeg = legPose(nearLegPhase);
  const farLeg = legPose(farLegPhase);

  // Subtle torso bounce & pitch synced to double-step frequency
  const bodyBobY = Math.sin(phase * 2) * 2.8;
  const torsoTilt = Math.cos(phase * 2) * 1.8;
  const headNod = -torsoTilt * 0.7 + Math.sin(phase) * 1.5;

  return (
    <svg
      viewBox="0 0 280 200"
      fill="none"
      className={className}
      role="img"
      aria-label="Animated baby crawling toward the bowl of food"
    >
      <defs>
        <radialGradient id="babyShadowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#704F3B" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#704F3B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="onesieGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBF8F2" />
          <stop offset="100%" stopColor="#EDE3D2" />
        </linearGradient>
        <linearGradient id="skinMain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D7A17E" />
          <stop offset="100%" stopColor="#C18663" />
        </linearGradient>
        <linearGradient id="skinShadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C18663" />
          <stop offset="100%" stopColor="#A96F4E" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse
        cx="138"
        cy="176"
        rx={86 + Math.sin(phase * 2) * 4}
        ry="12"
        fill="url(#babyShadowGrad)"
      />

      {/* Articulated Baby Rig */}
      <g transform={`translate(0, ${bodyBobY})`}>
        {/* === FAR LEG (Right leg in profile) === */}
        <g transform={`translate(76, 114) rotate(${farLeg.hipDeg})`}>
          {/* Thigh */}
          <rect
            x="-12"
            y="-4"
            width="24"
            height="42"
            rx="12"
            fill="url(#skinShadow)"
          />
          {/* Knee -> Shin & Foot */}
          <g transform={`translate(0, 34) rotate(${farLeg.kneeDeg})`}>
            <rect
              x="-9"
              y="-4"
              width="18"
              height="38"
              rx="9"
              fill="url(#skinShadow)"
            />
            {/* Foot */}
            <ellipse
              cx="-4"
              cy="34"
              rx="10"
              ry="6"
              transform="rotate(-15 -4 34)"
              fill="#B37957"
            />
          </g>
        </g>

        {/* === FAR ARM (Left arm in profile) === */}
        <g transform={`translate(168, 106) rotate(${farArm.shoulderDeg})`}>
          {/* Upper arm */}
          <rect
            x="-9"
            y="-4"
            width="18"
            height="34"
            rx="9"
            fill="url(#skinShadow)"
          />
          {/* Elbow -> Forearm & Palm */}
          <g transform={`translate(0, 26) rotate(${farArm.elbowDeg})`}>
            <rect
              x="-8"
              y="-3"
              width="16"
              height="32"
              rx="8"
              fill="url(#skinShadow)"
            />
            {/* Little hand */}
            <ellipse cx="4" cy="29" rx="9" ry="5.5" fill="#B37957" />
          </g>
        </g>

        {/* === TORSO & ONESIE === */}
        <g transform={`translate(128, 102) rotate(${torsoTilt})`}>
          {/* Onesie body */}
          <path
            d="M-56 4C-58 -16 -38 -26 0 -24C34 -22 52 -10 52 8C52 24 34 32 4 32C-28 32 -54 24 -56 4Z"
            fill="url(#onesieGrad)"
            stroke="#C69B72"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          {/* Subtle onesie collar & seam */}
          <path
            d="M36 -18C42 -10 42 4 36 14"
            stroke="#D9DFC5"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Onesie sleeve cap */}
          <ellipse
            cx="36"
            cy="4"
            rx="15"
            ry="13"
            fill="url(#onesieGrad)"
            stroke="#C69B72"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
        </g>

        {/* === NEAR LEG (Left leg in foreground) === */}
        <g transform={`translate(84, 116) rotate(${nearLeg.hipDeg})`}>
          {/* Chubby thigh */}
          <rect
            x="-14"
            y="-5"
            width="28"
            height="44"
            rx="14"
            fill="url(#skinMain)"
          />
          {/* Knee -> Shin & Foot */}
          <g transform={`translate(0, 35) rotate(${nearLeg.kneeDeg})`}>
            <rect
              x="-10"
              y="-4"
              width="20"
              height="40"
              rx="10"
              fill="url(#skinMain)"
            />
            {/* Foot with little toes */}
            <ellipse
              cx="-5"
              cy="36"
              rx="11"
              ry="6.5"
              transform="rotate(-15 -5 36)"
              fill="#C88E6B"
            />
          </g>
        </g>

        {/* === NEAR ARM (Right arm in foreground) === */}
        <g transform={`translate(164, 108) rotate(${nearArm.shoulderDeg})`}>
          {/* Upper arm */}
          <rect
            x="-10"
            y="-4"
            width="20"
            height="35"
            rx="10"
            fill="url(#skinMain)"
          />
          {/* Elbow -> Forearm & Palm */}
          <g transform={`translate(0, 27) rotate(${nearArm.elbowDeg})`}>
            <rect
              x="-8.5"
              y="-3"
              width="17"
              height="33"
              rx="8.5"
              fill="url(#skinMain)"
            />
            {/* Hand */}
            <ellipse cx="5" cy="30" rx="10" ry="6" fill="#C88E6B" />
          </g>
        </g>

        {/* === HEAD (Lifted, looking eagerly toward the food) === */}
        <g transform={`translate(198, 72) rotate(${headNod})`}>
          {/* Neck */}
          <rect x="-14" y="14" width="20" height="16" rx="8" fill="#C88E6B" />
          {/* Head shape with chubby cheek */}
          <circle cx="4" cy="0" r="30" fill="url(#skinMain)" />
          <ellipse cx="14" cy="8" rx="18" ry="15" fill="url(#skinMain)" />

          {/* Soft dark baby hair */}
          <path
            d="M-26 -2C-27 -20 -12 -32 8 -31C22 -30 30 -20 31 -10C24 -16 14 -18 4 -15C-4 -12 -10 -4 -14 4C-20 4 -25 2 -26 -2Z"
            fill="#2E211A"
          />
          {/* Cute little hair curl on forehead */}
          <path
            d="M16 -24C21 -27 27 -22 25 -17"
            stroke="#2E211A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Ear */}
          <ellipse cx="-14" cy="4" rx="6" ry="8" fill="#C88E6B" />
          <path
            d="M-15 1C-12 1 -12 7 -15 7"
            stroke="#A96F4E"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Expressive Eye */}
          <ellipse cx="19" cy="-4" rx="3.4" ry="4" fill="#2E211A" />
          <circle cx="20.2" cy="-5.2" r="1.2" fill="#FFFFFF" />
          {/* Eyebrow */}
          <path
            d="M14 -11C18 -13 23 -12 25 -10"
            stroke="#2E211A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Cute button nose */}
          <path
            d="M32 0C36 2 36 6 31 7"
            stroke="#A96F4E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Rosy cheek */}
          <ellipse
            cx="15"
            cy="8"
            rx="6"
            ry="4"
            fill="#E28D7B"
            fillOpacity="0.4"
          />

          {/* Happy open smile looking toward food */}
          <path
            d="M21 12C25 16 31 15 32 11"
            stroke="#6B3D2E"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M23 13C26 17 30 16 31 12.5Z"
            fill="#8D4B3B"
          />
        </g>
      </g>
    </svg>
  );
}
