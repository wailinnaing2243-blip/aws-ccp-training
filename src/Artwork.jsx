import React from "react";
export default function Artwork() {
  return (
    <svg className="art" viewBox="0 0 500 300" aria-hidden="true">
      <defs>
        <linearGradient id="side">
          <stop stopColor="#9281ff" />
          <stop offset=".5" stopColor="#7554ee" />
          <stop offset="1" stopColor="#4523bd" />
        </linearGradient>
        <linearGradient id="face" x2=".45" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#c1bdff" />
        </linearGradient>
        <linearGradient id="top" x2="1" y2=".6">
          <stop stopColor="#c1baff" />
          <stop offset="1" stopColor="#927bff" />
        </linearGradient>
        <filter id="shadow" x="-50%" y="-60%" width="200%" height="240%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <g id="layer">
          <path
            d="M-111 0v21q0 8 10 13l88 42q13 6 26 0l88-42q10-5 10-13V0"
            fill="url(#side)"
          />
          <path
            d="M-101 -9L-13 -51Q0 -57 13 -51L101 -9Q121 0 101 10L13 52Q0 58 -13 52L-101 10Q-121 0 -101 -9"
            fill="url(#top)"
            stroke="#e4deff"
            strokeWidth="2"
          />
          <path
            d="M-87 29l30 14"
            stroke="#d5caff"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="86" cy="27" r="3" fill="#ffbb59" />
          <circle cx="75" cy="32" r="3" fill="white" />
        </g>
        <path
          id="cloud"
          d="M-66 22C-113 13 -107 -44 -70 -49C-61 -117 28 -116 40 -60C64 -67 78 -51 78 -34C117 -20 102 31 71 31H-53Z"
        />
        <path id="star" d="M0 -11Q1 0 10 0Q1 1 0 11Q-1 1 -10 0Q-1 -1 0 -11" />
      </defs>
      <g transform="translate(247 162) scale(.94)">
        <g stroke="#a193ee" strokeWidth="2" fill="none" strokeDasharray="5 6">
          <path d="M-62 63L-174 9V-45M60 61L184 0V-42M70 7L169 56V88" />
          <ellipse rx="217" ry="76" transform="rotate(-12)" opacity=".48" />
        </g>
        <ellipse
          cy="77"
          rx="110"
          ry="34"
          fill="#714add"
          opacity=".27"
          filter="url(#shadow)"
        />
        <use href="#layer" y="40" />
        <use href="#layer" y="12" />
        <use href="#layer" y="-16" />
        <ellipse cy="-6" rx="61" ry="21" fill="#523ac7" filter="url(#shadow)" />
        <g transform="translate(0 -48) rotate(-6)">
          <use href="#cloud" x="11" y="12" fill="#8c84ee" />
          <use href="#cloud" x="6" y="7" fill="#b0aafa" />
          <use href="#cloud" fill="url(#face)" stroke="white" strokeWidth="3" />
          <path
            d="M-37 -12Q-4 14 42 -9M29 -12L44 -12L38 2"
            fill="none"
            stroke="#ff9d28"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <g transform="translate(-175 -78)">
          <path d="M-30 0v45a30 12 0 0 0 60 0V0" fill="url(#side)" />
          <g fill="none" stroke="#d0caff" strokeWidth="3">
            <path d="M-30 14a30 12 0 0 0 60 0M-30 29a30 12 0 0 0 60 0" />
          </g>
          <ellipse
            rx="30"
            ry="12"
            fill="url(#face)"
            stroke="white"
            strokeWidth="2"
          />
        </g>
        <g transform="translate(175 -70) rotate(10)">
          <path
            d="M0 -36L33 -22V1Q32 28 0 44Q-32 28 -33 1V-22Z"
            fill="url(#side)"
            stroke="#b7a9ff"
            strokeWidth="5"
          />
          <path
            d="M-14 0l10 10 18-22"
            stroke="white"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />
        </g>
        <g transform="translate(170 81)">
          <path d="M-25 -13L0 -26L25 -13V14L0 28L-25 14Z" fill="#ff9936" />
          <path d="M-25 -13L0 -26L25 -13L0 1Z" fill="#ffd380" />
          <path d="M0 1L25 -13V14L0 28" fill="#f17c25" />
        </g>
        <use href="#star" x="-134" y="76" fill="#ff9d28" />
        <use href="#star" x="108" y="-110" fill="#8766ff" />
        <use href="#star" x="-115" y="-101" fill="white" />
        <circle cx="-202" cy="41" r="6" fill="#9382ff" />
        <circle cx="122" cy="-40" r="5" fill="#ffab36" />
      </g>
    </svg>
  );
}
