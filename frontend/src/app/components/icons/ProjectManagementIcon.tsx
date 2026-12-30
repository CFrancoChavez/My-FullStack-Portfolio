"use client"

import { useId } from "react"

export default function ProjectManagementIcon({ className = "w-full h-full" }: { className?: string }) {
  const gradient = useId()
  const paint = `url(#${gradient})`

  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true"
      stroke={paint} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1" gradientUnits="userSpaceOnUse"
          gradientTransform="translate(22 25) scale(150)">
          <stop stopColor="#0ea5e9" />
          <stop offset=".52" stopColor="#2563eb" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          @keyframes planPoint { 0%, 65%, 100% { opacity: .28 } 18%, 40% { opacity: 1 } }
          @keyframes planComment { 0%, 12%, 100% { opacity: .45; transform: translateY(3px) }
            28%, 88% { opacity: 1; transform: translateY(0) } }
          @keyframes planApproved { 0%, 40% { stroke-dashoffset: 1 } 65%, 90% { stroke-dashoffset: 0 }
            100% { stroke-dashoffset: 1 } }
          .plan-point { animation: planPoint 4s ease-in-out infinite }
          .plan-comment { animation: planComment 4s ease-in-out infinite }
          .plan-approved { animation: planApproved 4s ease-in-out infinite }
        }
      `}</style>

      {/* Floor plan and the location referenced by the conversation. */}
      <path d="M110 35H30a7 7 0 0 0-7 7v108a7 7 0 0 0 7 7h95M157 86v41"
        strokeWidth="3" />
      <path d="M112 49H37v94h85M143 86v41M83 49v29m0 18v47M37 105h28m18-17h21m19 0h20" />
      <path d="M83 78a18 18 0 0 1 18 18H83M65 105a18 18 0 0 1 18 18" opacity=".45" strokeWidth="1.5" />
      <g stroke="currentColor" className="text-blue-600 dark:text-blue-400" strokeWidth="2.5">
        {[[48, 125], [93, 125], [48, 51]].map(([x, y], index) => (
          <path key={x + "-" + y} transform={`translate(${x} ${y}) scale(.72) ${index === 2 ? "rotate(180 16 12)" : ""}`}
            d="M3 17h26M6 17a10 10 0 0 1 20 0M13 10v6m6-6v6m-3 1v6" />
        ))}
      </g>
      <path d="M71 62h37l6-6" strokeDasharray="3 5" strokeWidth="2" />
      <circle cx="60" cy="61" r="14" className="plan-point" strokeWidth="1.5" />
      <g className="plan-comment">
        <path d="M126 23h44a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8h-28l-15 12V67h-1a8 8 0 0 1-8-8V31a8 8 0 0 1 8-8Z"
          fill={paint} fillOpacity=".08" strokeWidth="3" />
        <path d="M131 39h34m-34 12h21" />
      </g>
      <path d="M111 101v12h40v12" strokeDasharray="3 5" strokeWidth="2" />
      <circle cx="151" cy="151" r="23" strokeWidth="3" fill={paint} fillOpacity=".08" />
      <path d="m139 151 8 8 16-17" strokeWidth="4" pathLength="1" strokeDasharray="1" className="plan-approved" />
    </svg>
  )
}
