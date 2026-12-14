import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH14_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch14-waves';

export const CLASS11_CH14_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH14_REFLECTION_BOUNDARIES: {
    caption:
      'Figure 14.1: Boundary reflection of a travelling crest pulse — a rigid fixed wall enforces a π rad (180°) phase reversal (inverted trough, Node), whereas an open free ring enforces zero phase change (upright crest, Antinode).',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Comparison of wave pulse reflection at a rigid fixed wall inverting by pi radians versus a frictionless free ring reflecting upright with zero phase shift">
        <defs>
          <marker id="xi11-c14-rb" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
          <marker id="xi11-c14-rr" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Wave Reflection at Boundaries: Rigid Wall (Δφ = π) vs. Free Ring (Δφ = 0)</text>

        <!-- LEFT: Rigid Fixed Boundary -->
        <rect x="18" y="40" width="314" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="32" y="50" width="234" height="22" rx="7" fill="#fff1f2" stroke="#fda4af" />
        <text x="149" y="65" text-anchor="middle" fill="#9f1239" font-size="9.6" font-weight="800">RIGID WALL: CREST → TROUGH (Δφ = π)</text>

        <!-- Incident upper pulse going right -->
        <line x1="36" y1="126" x2="296" y2="126" stroke="#94a3b8" stroke-width="1.5" />
        <rect x="296" y="92" width="12" height="122" fill="#334155" rx="2" />
        <path d="M 52 126 L 116 126 Q 152 82 188 126 L 296 126" fill="none" stroke="#0284c7" stroke-width="2.8" />
        <line x1="152" y1="100" x2="212" y2="100" stroke="#0284c7" stroke-width="2" marker-end="url(#xi11-c14-rb)" />
        <text x="96" y="106" fill="#0369a1" font-size="9" font-weight="800">Incident</text>

        <!-- Reflected inverted trough going left -->
        <line x1="36" y1="194" x2="296" y2="194" stroke="#94a3b8" stroke-width="1.5" />
        <path d="M 52 194 L 116 194 Q 152 238 188 194 L 296 194" fill="none" stroke="#e11d48" stroke-width="2.8" />
        <line x1="208" y1="218" x2="148" y2="218" stroke="#e11d48" stroke-width="2" marker-end="url(#xi11-c14-rr)" />
        <text x="234" y="218" fill="#be123c" font-size="9" font-weight="800">Reflected</text>

        <circle cx="296" cy="194" r="4.5" fill="#e11d48" />
        <text x="288" y="184" text-anchor="end" fill="#9f1239" font-size="8.6" font-weight="800">NODE (y=0)</text>
        <text x="175" y="252" text-anchor="middle" fill="#9f1239" font-size="9" font-weight="800" font-family="JetBrains Mono, monospace">y_r = −a sin(kx + ωt)  [Wall F exerts −F]</text>

        <!-- RIGHT: Open / Free Ring Boundary -->
        <rect x="348" y="40" width="314" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="362" y="50" width="234" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
        <text x="479" y="65" text-anchor="middle" fill="#155e75" font-size="9.6" font-weight="800">FREE RING: CREST → CREST (Δφ = 0)</text>

        <!-- Vertical smooth rod + free ring -->
        <line x1="628" y1="88" x2="628" y2="224" stroke="#475569" stroke-width="3" />
        <line x1="366" y1="126" x2="624" y2="126" stroke="#94a3b8" stroke-width="1.5" />
        <circle cx="628" cy="126" r="5.5" fill="#ffffff" stroke="#0284c7" stroke-width="2.4" />
        <path d="M 382 126 L 446 126 Q 482 82 518 126 L 622 126" fill="none" stroke="#0284c7" stroke-width="2.8" />
        <line x1="482" y1="100" x2="542" y2="100" stroke="#0284c7" stroke-width="2" marker-end="url(#xi11-c14-rb)" />

        <!-- Reflected upright crest going left -->
        <line x1="366" y1="204" x2="624" y2="204" stroke="#94a3b8" stroke-width="1.5" />
        <circle cx="628" cy="204" r="5.5" fill="#ffffff" stroke="#059669" stroke-width="2.4" />
        <path d="M 382 204 L 446 204 Q 482 160 518 204 L 622 204" fill="none" stroke="#059669" stroke-width="2.8" />
        <line x1="538" y1="178" x2="478" y2="178" stroke="#059669" stroke-width="2" marker-end="url(#xi11-c14-rb)" />

        <text x="616" y="190" text-anchor="end" fill="#065f46" font-size="8.6" font-weight="800">ANTINODE</text>
        <text x="505" y="252" text-anchor="middle" fill="#155e75" font-size="9" font-weight="800" font-family="JetBrains Mono, monospace">y_r = +a sin(kx + ωt)  [Free End Peaks 2a]</text>
      </svg>
    `,
  },

  XI11_CH14_ORGAN_PIPES_MODES: {
    caption:
      'Figure 14.2: First three standing-wave normal modes compared across Stretched Strings (N–N, 1:2:3), Open Organ Pipes (A–A, 1:2:3), and Closed Organ Pipes (N–A, odd harmonics only 1:3:5).',
    svg: `
      <svg viewBox="0 0 680 288" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="First three normal modes for stretched string, open organ pipe, and closed organ pipe with nodes N and antinodes A marked">
        <rect width="680" height="288" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Normal Modes: Stretched String vs. Open Pipe vs. Closed Pipe</text>

        <!-- Column 1: Stretched String (all harmonics 1:2:3) -->
        <rect x="16" y="40" width="208" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <text x="120" y="60" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">STRING (N–N) • 1:2:3</text>

        <!-- Mode 1 String (ν₁) -->
        <text x="26" y="101" fill="#334155" font-size="9" font-weight="800">ν₁</text>
        <line x1="48" y1="98" x2="192" y2="98" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
        <path d="M48 98 L51 97 L54 96 L57 95 L60 94 L63 93 L66 92.1 L69 91.1 L72 90.3 L75 89.4 L78 88.6 L81 87.8 L84 87 L87 86.3 L90 85.7 L93 85.1 L96 84.6 L99 84.1 L102 83.7 L105 83.3 L108 83 L111 82.8 L114 82.6 L117 82.5 L120 82.5 L123 82.5 L126 82.6 L129 82.8 L132 83 L135 83.3 L138 83.7 L141 84.1 L144 84.6 L147 85.1 L150 85.7 L153 86.3 L156 87 L159 87.8 L162 88.6 L165 89.4 L168 90.3 L171 91.1 L174 92.1 L177 93 L180 94 L183 95 L186 96 L189 97 L192 98" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M48 98 L51 99 L54 100 L57 101 L60 102 L63 103 L66 103.9 L69 104.9 L72 105.8 L75 106.6 L78 107.4 L81 108.2 L84 109 L87 109.7 L90 110.3 L93 110.9 L96 111.4 L99 111.9 L102 112.3 L105 112.7 L108 113 L111 113.2 L114 113.4 L117 113.5 L120 113.5 L123 113.5 L126 113.4 L129 113.2 L132 113 L135 112.7 L138 112.3 L141 111.9 L144 111.4 L147 110.9 L150 110.3 L153 109.7 L156 109 L159 108.2 L162 107.4 L165 106.6 L168 105.8 L171 104.9 L174 103.9 L177 103 L180 102 L183 101 L186 100 L189 99 L192 98" fill="none" stroke="#0284c7" stroke-width="1.7" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="48" cy="98" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <circle cx="192" cy="98" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />

        <!-- Mode 2 String (2ν₁) -->
        <text x="26" y="157" fill="#334155" font-size="9" font-weight="800">2ν₁</text>
        <line x1="48" y1="154" x2="192" y2="154" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
        <path d="M48 154 L51 152 L54 150 L57 148.1 L60 146.3 L63 144.6 L66 143 L69 141.7 L72 140.6 L75 139.7 L78 139 L81 138.6 L84 138.5 L87 138.6 L90 139 L93 139.7 L96 140.6 L99 141.7 L102 143 L105 144.6 L108 146.3 L111 148.1 L114 150 L117 152 L120 154 L123 156 L126 158 L129 159.9 L132 161.8 L135 163.4 L138 165 L141 166.3 L144 167.4 L147 168.3 L150 169 L153 169.4 L156 169.5 L159 169.4 L162 169 L165 168.3 L168 167.4 L171 166.3 L174 165 L177 163.4 L180 161.8 L183 159.9 L186 158 L189 156 L192 154" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M48 154 L51 156 L54 158 L57 159.9 L60 161.8 L63 163.4 L66 165 L69 166.3 L72 167.4 L75 168.3 L78 169 L81 169.4 L84 169.5 L87 169.4 L90 169 L93 168.3 L96 167.4 L99 166.3 L102 165 L105 163.4 L108 161.8 L111 159.9 L114 158 L117 156 L120 154 L123 152 L126 150 L129 148.1 L132 146.3 L135 144.6 L138 143 L141 141.7 L144 140.6 L147 139.7 L150 139 L153 138.6 L156 138.5 L159 138.6 L162 139 L165 139.7 L168 140.6 L171 141.7 L174 143 L177 144.6 L180 146.3 L183 148.1 L186 150 L189 152 L192 154" fill="none" stroke="#0284c7" stroke-width="1.7" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="48" cy="154" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <circle cx="120" cy="154" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <circle cx="192" cy="154" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />

        <!-- Mode 3 String (3ν₁) -->
        <text x="26" y="213" fill="#334155" font-size="9" font-weight="800">3ν₁</text>
        <line x1="48" y1="210" x2="192" y2="210" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
        <path d="M48 210 L51 207 L54 204.1 L57 201.4 L60 199 L63 197.1 L66 195.7 L69 194.8 L72 194.5 L75 194.8 L78 195.7 L81 197.1 L84 199 L87 201.4 L90 204.1 L93 207 L96 210 L99 213 L102 215.9 L105 218.6 L108 221 L111 222.9 L114 224.3 L117 225.2 L120 225.5 L123 225.2 L126 224.3 L129 222.9 L132 221 L135 218.6 L138 215.9 L141 213 L144 210 L147 207 L150 204.1 L153 201.4 L156 199 L159 197.1 L162 195.7 L165 194.8 L168 194.5 L171 194.8 L174 195.7 L177 197.1 L180 199 L183 201.4 L186 204.1 L189 207 L192 210" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M48 210 L51 213 L54 215.9 L57 218.6 L60 221 L63 222.9 L66 224.3 L69 225.2 L72 225.5 L75 225.2 L78 224.3 L81 222.9 L84 221 L87 218.6 L90 215.9 L93 213 L96 210 L99 207 L102 204.1 L105 201.4 L108 199 L111 197.1 L114 195.7 L117 194.8 L120 194.5 L123 194.8 L126 195.7 L129 197.1 L132 199 L135 201.4 L138 204.1 L141 207 L144 210 L147 213 L150 215.9 L153 218.6 L156 221 L159 222.9 L162 224.3 L165 225.2 L168 225.5 L171 225.2 L174 224.3 L177 222.9 L180 221 L183 218.6 L186 215.9 L189 213 L192 210" fill="none" stroke="#0284c7" stroke-width="1.7" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="48" cy="210" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <circle cx="96" cy="210" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <circle cx="144" cy="210" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <circle cx="192" cy="210" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <text x="120" y="248" text-anchor="middle" fill="#0369a1" font-size="9" font-weight="800">ν₁ = v / 2L (All)</text>

        <!-- Column 2: Open Pipe (A-A, all harmonics 1:2:3) -->
        <rect x="236" y="40" width="208" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <text x="340" y="60" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">OPEN PIPE (A–A) • 1:2:3</text>

        <!-- Mode 1 Open (ν₁) -->
        <text x="246" y="101" fill="#334155" font-size="9" font-weight="800">ν₁</text>
        <line x1="268" y1="80" x2="412" y2="80" stroke="#64748b" stroke-width="1.6" />
        <line x1="268" y1="116" x2="412" y2="116" stroke="#64748b" stroke-width="1.6" />
        <line x1="268" y1="98" x2="412" y2="98" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
        <path d="M268 82.5 L271 82.5 L274 82.6 L277 82.8 L280 83 L283 83.3 L286 83.7 L289 84.1 L292 84.6 L295 85.1 L298 85.7 L301 86.3 L304 87 L307 87.8 L310 88.6 L313 89.4 L316 90.3 L319 91.1 L322 92.1 L325 93 L328 94 L331 95 L334 96 L337 97 L340 98 L343 99 L346 100 L349 101 L352 102 L355 103 L358 103.9 L361 104.9 L364 105.8 L367 106.6 L370 107.4 L373 108.2 L376 109 L379 109.7 L382 110.3 L385 110.9 L388 111.4 L391 111.9 L394 112.3 L397 112.7 L400 113 L403 113.2 L406 113.4 L409 113.5 L412 113.5" fill="none" stroke="#059669" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M268 113.5 L271 113.5 L274 113.4 L277 113.2 L280 113 L283 112.7 L286 112.3 L289 111.9 L292 111.4 L295 110.9 L298 110.3 L301 109.7 L304 109 L307 108.2 L310 107.4 L313 106.6 L316 105.8 L319 104.9 L322 103.9 L325 103 L328 102 L331 101 L334 100 L337 99 L340 98 L343 97 L346 96 L349 95 L352 94 L355 93 L358 92.1 L361 91.1 L364 90.3 L367 89.4 L370 88.6 L373 87.8 L376 87 L379 86.3 L382 85.7 L385 85.1 L388 84.6 L391 84.1 L394 83.7 L397 83.3 L400 83 L403 82.8 L406 82.6 L409 82.5 L412 82.5" fill="none" stroke="#059669" stroke-width="1.7" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="340" cy="98" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />

        <!-- Mode 2 Open (2ν₁) -->
        <text x="246" y="157" fill="#334155" font-size="9" font-weight="800">2ν₁</text>
        <line x1="268" y1="136" x2="412" y2="136" stroke="#64748b" stroke-width="1.6" />
        <line x1="268" y1="172" x2="412" y2="172" stroke="#64748b" stroke-width="1.6" />
        <line x1="268" y1="154" x2="412" y2="154" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
        <path d="M268 138.5 L271 138.6 L274 139 L277 139.7 L280 140.6 L283 141.7 L286 143 L289 144.6 L292 146.3 L295 148.1 L298 150 L301 152 L304 154 L307 156 L310 158 L313 159.9 L316 161.8 L319 163.4 L322 165 L325 166.3 L328 167.4 L331 168.3 L334 169 L337 169.4 L340 169.5 L343 169.4 L346 169 L349 168.3 L352 167.4 L355 166.3 L358 165 L361 163.4 L364 161.8 L367 159.9 L370 158 L373 156 L376 154 L379 152 L382 150 L385 148.1 L388 146.3 L391 144.6 L394 143 L397 141.7 L400 140.6 L403 139.7 L406 139 L409 138.6 L412 138.5" fill="none" stroke="#059669" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M268 169.5 L271 169.4 L274 169 L277 168.3 L280 167.4 L283 166.3 L286 165 L289 163.4 L292 161.8 L295 159.9 L298 158 L301 156 L304 154 L307 152 L310 150 L313 148.1 L316 146.3 L319 144.6 L322 143 L325 141.7 L328 140.6 L331 139.7 L334 139 L337 138.6 L340 138.5 L343 138.6 L346 139 L349 139.7 L352 140.6 L355 141.7 L358 143 L361 144.6 L364 146.3 L367 148.1 L370 150 L373 152 L376 154 L379 156 L382 158 L385 159.9 L388 161.8 L391 163.4 L394 165 L397 166.3 L400 167.4 L403 168.3 L406 169 L409 169.4 L412 169.5" fill="none" stroke="#059669" stroke-width="1.7" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="304" cy="154" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <circle cx="376" cy="154" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />

        <!-- Mode 3 Open (3ν₁) -->
        <text x="246" y="213" fill="#334155" font-size="9" font-weight="800">3ν₁</text>
        <line x1="268" y1="192" x2="412" y2="192" stroke="#64748b" stroke-width="1.6" />
        <line x1="268" y1="228" x2="412" y2="228" stroke="#64748b" stroke-width="1.6" />
        <line x1="268" y1="210" x2="412" y2="210" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
        <path d="M268 194.5 L271 194.8 L274 195.7 L277 197.1 L280 199 L283 201.4 L286 204.1 L289 207 L292 210 L295 213 L298 215.9 L301 218.6 L304 221 L307 222.9 L310 224.3 L313 225.2 L316 225.5 L319 225.2 L322 224.3 L325 222.9 L328 221 L331 218.6 L334 215.9 L337 213 L340 210 L343 207 L346 204.1 L349 201.4 L352 199 L355 197.1 L358 195.7 L361 194.8 L364 194.5 L367 194.8 L370 195.7 L373 197.1 L376 199 L379 201.4 L382 204.1 L385 207 L388 210 L391 213 L394 215.9 L397 218.6 L400 221 L403 222.9 L406 224.3 L409 225.2 L412 225.5" fill="none" stroke="#059669" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M268 225.5 L271 225.2 L274 224.3 L277 222.9 L280 221 L283 218.6 L286 215.9 L289 213 L292 210 L295 207 L298 204.1 L301 201.4 L304 199 L307 197.1 L310 195.7 L313 194.8 L316 194.5 L319 194.8 L322 195.7 L325 197.1 L328 199 L331 201.4 L334 204.1 L337 207 L340 210 L343 213 L346 215.9 L349 218.6 L352 221 L355 222.9 L358 224.3 L361 225.2 L364 225.5 L367 225.2 L370 224.3 L373 222.9 L376 221 L379 218.6 L382 215.9 L385 213 L388 210 L391 207 L394 204.1 L397 201.4 L400 199 L403 197.1 L406 195.7 L409 194.8 L412 194.5" fill="none" stroke="#059669" stroke-width="1.7" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="292" cy="210" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <circle cx="340" cy="210" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <circle cx="388" cy="210" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <text x="340" y="248" text-anchor="middle" fill="#065f46" font-size="9" font-weight="800">ν₁ = v / 2L (All: 1,2,3)</text>

        <!-- Column 3: Closed Pipe (N-A, odd harmonics 1:3:5 only) -->
        <rect x="456" y="40" width="208" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <text x="560" y="60" text-anchor="middle" fill="#be123c" font-size="10" font-weight="800">CLOSED (N–A) • 1:3:5</text>

        <!-- Mode 1 Closed (ν₁, left wall sealed) -->
        <text x="466" y="101" fill="#334155" font-size="9" font-weight="800">ν₁</text>
        <polyline points="632,80 488,80 488,116 632,116" fill="none" stroke="#64748b" stroke-width="1.8" />
        <line x1="488" y1="80" x2="488" y2="116" stroke="#0f172a" stroke-width="3" />
        <line x1="488" y1="98" x2="632" y2="98" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
        <path d="M488 98 L491 97.5 L494 97 L497 96.5 L500 96 L503 95.5 L506 95 L509 94.5 L512 94 L515 93.5 L518 93 L521 92.5 L524 92.1 L527 91.6 L530 91.1 L533 90.7 L536 90.3 L539 89.8 L542 89.4 L545 89 L548 88.6 L551 88.2 L554 87.8 L557 87.4 L560 87 L563 86.7 L566 86.3 L569 86 L572 85.7 L575 85.4 L578 85.1 L581 84.8 L584 84.6 L587 84.3 L590 84.1 L593 83.9 L596 83.7 L599 83.5 L602 83.3 L605 83.2 L608 83 L611 82.9 L614 82.8 L617 82.7 L620 82.6 L623 82.6 L626 82.5 L629 82.5 L632 82.5" fill="none" stroke="#e11d48" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M488 98 L491 98.5 L494 99 L497 99.5 L500 100 L503 100.5 L506 101 L509 101.5 L512 102 L515 102.5 L518 103 L521 103.5 L524 103.9 L527 104.4 L530 104.9 L533 105.3 L536 105.8 L539 106.2 L542 106.6 L545 107 L548 107.4 L551 107.8 L554 108.2 L557 108.6 L560 109 L563 109.3 L566 109.7 L569 110 L572 110.3 L575 110.6 L578 110.9 L581 111.2 L584 111.4 L587 111.7 L590 111.9 L593 112.1 L596 112.3 L599 112.5 L602 112.7 L605 112.8 L608 113 L611 113.1 L614 113.2 L617 113.3 L620 113.4 L623 113.4 L626 113.5 L629 113.5 L632 113.5" fill="none" stroke="#e11d48" stroke-width="1.7" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="488" cy="98" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />

        <!-- Mode 2 Closed (3ν₁) -->
        <text x="466" y="157" fill="#334155" font-size="9" font-weight="800">3ν₁</text>
        <polyline points="632,136 488,136 488,172 632,172" fill="none" stroke="#64748b" stroke-width="1.8" />
        <line x1="488" y1="136" x2="488" y2="172" stroke="#0f172a" stroke-width="3" />
        <line x1="488" y1="154" x2="632" y2="154" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
        <path d="M488 154 L491 152.5 L494 151 L497 149.5 L500 148.1 L503 146.7 L506 145.4 L509 144.2 L512 143 L515 142 L518 141.1 L521 140.3 L524 139.7 L527 139.2 L530 138.8 L533 138.6 L536 138.5 L539 138.6 L542 138.8 L545 139.2 L548 139.7 L551 140.3 L554 141.1 L557 142 L560 143 L563 144.2 L566 145.4 L569 146.7 L572 148.1 L575 149.5 L578 151 L581 152.5 L584 154 L587 155.5 L590 157 L593 158.5 L596 159.9 L599 161.3 L602 162.6 L605 163.8 L608 165 L611 166 L614 166.9 L617 167.7 L620 168.3 L623 168.8 L626 169.2 L629 169.4 L632 169.5" fill="none" stroke="#e11d48" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M488 154 L491 155.5 L494 157 L497 158.5 L500 159.9 L503 161.3 L506 162.6 L509 163.8 L512 165 L515 166 L518 166.9 L521 167.7 L524 168.3 L527 168.8 L530 169.2 L533 169.4 L536 169.5 L539 169.4 L542 169.2 L545 168.8 L548 168.3 L551 167.7 L554 166.9 L557 166 L560 165 L563 163.8 L566 162.6 L569 161.3 L572 159.9 L575 158.5 L578 157 L581 155.5 L584 154 L587 152.5 L590 151 L593 149.5 L596 148.1 L599 146.7 L602 145.4 L605 144.2 L608 143 L611 142 L614 141.1 L617 140.3 L620 139.7 L623 139.2 L626 138.8 L629 138.6 L632 138.5" fill="none" stroke="#e11d48" stroke-width="1.7" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="488" cy="154" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <circle cx="584" cy="154" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />

        <!-- Mode 3 Closed (5ν₁) -->
        <text x="466" y="213" fill="#334155" font-size="9" font-weight="800">5ν₁</text>
        <polyline points="632,192 488,192 488,228 632,228" fill="none" stroke="#64748b" stroke-width="1.8" />
        <line x1="488" y1="192" x2="488" y2="228" stroke="#0f172a" stroke-width="3" />
        <line x1="488" y1="210" x2="632" y2="210" stroke="#94a3b8" stroke-opacity="0.35" stroke-width="1" />
        <path d="M488 210 L491 207.5 L494 205 L497 202.7 L500 200.6 L503 198.7 L506 197.1 L509 195.9 L512 195 L515 194.6 L518 194.5 L521 194.9 L524 195.7 L527 196.8 L530 198.3 L533 200.2 L536 202.3 L539 204.5 L542 207 L545 209.5 L548 212 L551 214.5 L554 216.9 L557 219 L560 221 L563 222.6 L566 223.9 L569 224.8 L572 225.4 L575 225.5 L578 225.2 L581 224.5 L584 223.4 L587 222 L590 220.2 L593 218.2 L596 215.9 L599 213.5 L602 211 L605 208.5 L608 206 L611 203.6 L614 201.4 L617 199.4 L620 197.7 L623 196.3 L626 195.3 L629 194.7 L632 194.5" fill="none" stroke="#e11d48" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M488 210 L491 212.5 L494 215 L497 217.3 L500 219.4 L503 221.3 L506 222.9 L509 224.1 L512 225 L515 225.4 L518 225.5 L521 225.1 L524 224.3 L527 223.2 L530 221.7 L533 219.8 L536 217.8 L539 215.5 L542 213 L545 210.5 L548 208 L551 205.5 L554 203.1 L557 201 L560 199 L563 197.4 L566 196.1 L569 195.2 L572 194.6 L575 194.5 L578 194.8 L581 195.5 L584 196.6 L587 198 L590 199.8 L593 201.8 L596 204.1 L599 206.5 L602 209 L605 211.5 L608 214 L611 216.4 L614 218.6 L617 220.6 L620 222.3 L623 223.7 L626 224.7 L629 225.3 L632 225.5" fill="none" stroke="#e11d48" stroke-width="1.7" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="488" cy="210" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <circle cx="545.6" cy="210" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <circle cx="603.2" cy="210" r="3.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <text x="560" y="248" text-anchor="middle" fill="#be123c" font-size="9" font-weight="800">ν₁ = v / 4L (Odd Only!)</text>

        <!-- Footer Legend -->
        <circle cx="176" cy="274" r="3.6" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <text x="184" y="277" fill="#334155" font-size="9.2" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Node (N): Zero Displacement</text>
        <line x1="336" y1="274" x2="356" y2="274" stroke="#475569" stroke-width="2" stroke-linecap="round" />
        <text x="361" y="277" fill="#334155" font-size="9.2" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">t = 0 Envelope</text>
        <line x1="436" y1="274" x2="456" y2="274" stroke="#475569" stroke-width="1.7" stroke-dasharray="4 3" stroke-linecap="round" />
        <text x="461" y="277" fill="#334155" font-size="9.2" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">t = T/2 Mirror</text>
      </svg>
    `,
  },

  XI11_CH14_BEATS_ENVELOPE: {
    caption:
      'Figure 14.3: Superposition of two sound waves of close frequencies ν₁ and ν₂ producing amplitude modulation (Beats) with Waxing (2a), Waning (0), and Beat Frequency ν_beat = |ν₁ − ν₂|.',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Waveform of acoustic beats showing modulated envelope with waxing maxima, waning nodes, and beat period T_b equals 1 over absolute nu1 minus nu2">
        <defs>
          <marker id="xi11-c14-bax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#475569" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Acoustic Beats: Periodic Waxing &amp; Waning (ν_beat = |ν₁ − ν₂|)</text>

        <rect x="20" y="40" width="640" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />

        <!-- Axes -->
        <line x1="56" y1="148" x2="636" y2="148" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c14-bax)" />
        <line x1="56" y1="214" x2="56" y2="74" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c14-bax)" />
        <text x="640" y="152" fill="#0f172a" font-size="10" font-weight="800">t</text>
        <text x="48" y="84" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">s(t)</text>

        <!-- Modulated Beat Envelope (2 beats across x=70..590) -->
        <!-- Peak at 70, zero at 200, peak at 330, zero at 460, peak at 590 -->
        <path d="M 70 92 Q 135 92 200 148 Q 265 92 330 92 Q 395 92 460 148 Q 525 92 590 92" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5 3" />
        <path d="M 70 204 Q 135 204 200 148 Q 265 204 330 204 Q 395 204 460 148 Q 525 204 590 204" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5 3" />

        <!-- Fast carrier inside envelope -->
        <path d="M 70 94 L 84 198 L 98 100 L 114 192 L 130 108 L 146 184 L 164 118 L 182 168 L 200 148 L 218 128 L 236 178 L 254 112 L 272 188 L 290 102 L 310 198 L 330 94 L 348 198 L 368 102 L 386 188 L 404 114 L 422 178 L 442 128 L 460 148 L 478 168 L 498 118 L 516 184 L 534 108 L 552 192 L 570 100 L 590 198" fill="none" stroke="#0284c7" stroke-width="2" stroke-linejoin="round" />

        <!-- Waxing & Waning Callouts -->
        <rect x="272" y="54" width="116" height="22" rx="6" fill="#ecfdf5" stroke="#34d399" />
        <text x="330" y="69" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">WAXING (Max 2a)</text>

        <rect x="406" y="198" width="108" height="22" rx="6" fill="#fff1f2" stroke="#fda4af" />
        <text x="460" y="213" text-anchor="middle" fill="#9f1239" font-size="9.5" font-weight="800">WANING (Min 0)</text>

        <!-- Caliper for T_beat between peaks 70 and 330 -->
        <line x1="70" y1="68" x2="70" y2="90" stroke="#4f46e5" stroke-width="1.6" />
        <line x1="330" y1="68" x2="330" y2="90" stroke="#4f46e5" stroke-width="1.6" />
        <line x1="70" y1="74" x2="266" y2="74" stroke="#4f46e5" stroke-width="1.8" />
        <text x="168" y="66" text-anchor="middle" fill="#312e81" font-size="9.4" font-weight="800">T_beat = 1 / |ν₁ − ν₂|</text>

        <text x="340" y="246" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800" font-family="JetBrains Mono, monospace">Envelope Frequency = |ν₁ − ν₂|/2   ⇒   2 Maxima Per Envelope Cycle   ⇒   ν_beat = |ν₁ − ν₂| ✓</text>
      </svg>
    `,
  },
};

export const CLASS11_CH14_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (5 High-Yield Short-Notes Cards)
     ========================================================================== */
  {
    id: 'xi-14-not-1',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'derivations',
    title: '14.1 Wave Types & Progressive Harmonic Wave',
    sourceBadge: 'NCERT Ch 14 §14.1–14.3',
    pyqTag: 'NCERT Ch 14 • Wave Types & Progressive Wave Equation',
    content: `[STATEMENT]
- **Core Concept:** Mechanical waves propagate **energy and momentum** sequentially without net transport of medium matter *(requiring both medium elasticity and inertia)*.
- **Progressive Wave Equation:** Use **$-$** for $+x$ propagation and **$+$** for $-x$ propagation:
$$y(x,t) = a\\sin(kx \\mp \\omega t + \\phi) \\qquad \\left(k = \\frac{2\\pi}{\\lambda},\\; \\omega = 2\\pi\\nu = \\frac{2\\pi}{T},\\; v = \\frac{\\omega}{k} = \\nu\\lambda\\right)$$
[/STATEMENT]

[DERIVATION]
| Wave Property | Transverse Waves | Longitudinal Waves |
| :--- | :--- | :--- |
| **Oscillation vs. Travel** | **Perpendicular ($\\perp$)** to propagation; Crests &amp; Troughs | **Parallel ($\\parallel$)** to propagation; Compressions &amp; Rarefactions |
| **Modulus &amp; Media** | Requires shear modulus **$G$** (solids &amp; liquid surfaces) | Requires bulk modulus **$B$** (solids, liquids &amp; gases) |

* **Phase–Path &amp; Phase–Time Bridge:** $\\Delta\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta x = \\dfrac{2\\pi}{T}\\Delta t$.

**Exam Trap:** Wave speed $v = \\nu\\lambda$ stays constant in a uniform medium, whereas **particle speed** $v_p = \\dfrac{\\partial y}{\\partial t} = -v\\left(\\dfrac{\\partial y}{\\partial x}\\right)$ oscillates with maximum speed **$v_{p,\\max} = \\omega a$**!
[/DERIVATION]

[RESULT]
$$y(x,t) = a\\sin(kx \\mp \\omega t + \\phi) \\qquad v = \\frac{\\omega}{k} = \\nu\\lambda \\qquad v_p = -v\\frac{\\partial y}{\\partial x} \\qquad \\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$$
[/RESULT]`,
  },
  {
    id: 'xi-14-not-2',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'derivations',
    title: "14.2 Wave Speed, Newton's Formula & Laplace's Correction",
    sourceBadge: 'NCERT Ch 14 §14.4',
    pyqTag: 'NCERT Ch 14 • String Speed & Laplace Sound Formula',
    content: `[STATEMENT]
- **Stretched String (Transverse):** $v = \\sqrt{\\dfrac{T}{\\mu}}$ *(where linear mass density $\\mu = \\dfrac{m}{L}$)*.
- **Fluids &amp; Solid Rod (Longitudinal):** $v = \\sqrt{\\dfrac{B}{\\rho}}$ in fluids; $v = \\sqrt{\\dfrac{Y}{\\rho}}$ along a thin solid rod.
[/STATEMENT]

[DERIVATION]
| Sound Speed Model (STP Air) | Thermodynamic Assumption | Bulk Modulus $B$ | Speed Value |
| :--- | :--- | :--- | :--- |
| **Newton's Formula** | Isothermal ($PV = \\text{const}$) | $B_{\\text{iso}} = P$ | $v = \\sqrt{\\dfrac{P}{\\rho}} \\approx 280\\text{ m s}^{-1}$ *(~16% error)* |
| **Laplace's Correction** | Adiabatic ($PV^\\gamma = \\text{const}$, $\\gamma = 1.4$) | $B_{\\text{adi}} = \\gamma P$ | $v = \\sqrt{\\dfrac{\\gamma P}{\\rho}} = \\sqrt{\\dfrac{\\gamma R T}{M}} \\approx 331.3\\text{ m s}^{-1}$ *(exact)* |

* **Pressure ($P$):** **No effect** on speed at constant $T$ (since $P/\\rho = RT/M = \\text{constant}$).
* **Temperature ($T$):** $v \\propto \\sqrt{T}$ in Kelvin ($\\approx +0.61\\text{ m s}^{-1}$ per $^\\circ\\text{C}$ near $0^\\circ\\text{C}$).
* **Humidity:** Sound travels **faster in moist air** because lighter water vapour lowers air density ($\\rho_{\\text{moist}} < \\rho_{\\text{dry}}$).

<details class="flux-derivation-box" id="deriv-ch14-laplace-sound">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Laplace Adiabatic Bulk Modulus Proof ($B_{\\text{adi}} = \\gamma P \\implies v = \\sqrt{\\gamma P / \\rho}$)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-deriv-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 236" width="100%" role="img" aria-label="Longitudinal sound compressions and rarefactions in air showing rapid adiabatic pressure-temperature pulses and Laplace vs Newton comparison">
<defs>
<marker id="deriv-c14-lp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
</defs>
<rect x="6" y="6" width="320" height="224" rx="10" class="ds-panel"/>
<rect x="334" y="6" width="200" height="224" rx="10" class="ds-panel"/>
<text x="166" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Adiabatic Compressions &amp; Rarefactions in Air</text>
<rect x="24" y="96" width="284" height="72" rx="6" class="ds-bg" stroke-width="1.5"/>
<g class="ds-indigo-s" stroke-width="1.8">
<line x1="58" y1="104" x2="58" y2="160"/>
<line x1="65" y1="104" x2="65" y2="160"/>
<line x1="72" y1="104" x2="72" y2="160"/>
<line x1="79" y1="104" x2="79" y2="160"/>
<line x1="86" y1="104" x2="86" y2="160"/>
</g>
<g class="ds-sky-s" stroke-width="1.4" opacity="0.65">
<line x1="120" y1="104" x2="120" y2="160"/>
<line x1="146" y1="104" x2="146" y2="160"/>
<line x1="172" y1="104" x2="172" y2="160"/>
</g>
<g class="ds-indigo-s" stroke-width="1.8">
<line x1="208" y1="104" x2="208" y2="160"/>
<line x1="215" y1="104" x2="215" y2="160"/>
<line x1="222" y1="104" x2="222" y2="160"/>
<line x1="229" y1="104" x2="229" y2="160"/>
<line x1="236" y1="104" x2="236" y2="160"/>
</g>
<g class="ds-sky-s" stroke-width="1.4" opacity="0.65">
<line x1="268" y1="104" x2="268" y2="160"/>
<line x1="292" y1="104" x2="292" y2="160"/>
</g>
<text x="72" y="88" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">C (+ΔP, +ΔT)</text>
<text x="146" y="180" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-muted">R (−ΔP, −ΔT)</text>
<text x="222" y="88" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">C (+ΔP, +ΔT)</text>
<path d="M 72 64 Q 109 36 146 64 T 222 64" fill="none" class="ds-rose-s" stroke-width="2"/>
<line x1="146" y1="198" x2="218" y2="198" class="ds-axis" stroke-width="1.5" marker-end="url(#deriv-c14-lp-arr)"/>
<text x="136" y="202" text-anchor="end" font-size="10" font-weight="700" class="ds-ink">Sound Travel (v)</text>
<text x="166" y="220" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">Rapid cycles + low air conductivity ⇒ ΔQ = 0</text>
<text x="434" y="24" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Bulk Modulus Proof</text>
<rect x="348" y="46" width="172" height="72" rx="8" class="ds-bg" stroke-width="1"/>
<text x="434" y="66" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">Newton (Isothermal):</text>
<text x="434" y="84" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-muted">PV = c ⇒ B_iso = P</text>
<text x="434" y="102" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">v = √(P/ρ) ≈ 280 m/s</text>
<rect x="348" y="132" width="172" height="82" rx="8" class="ds-bg" stroke-width="1"/>
<text x="434" y="152" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">Laplace (Adiabatic):</text>
<text x="434" y="170" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">PV^γ = c ⇒ B_adi = γP</text>
<text x="434" y="190" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">v = √(γP/ρ) ≈ 331.3 m/s</text>
<text x="434" y="206" text-anchor="middle" font-size="9.5" font-weight="600" class="ds-muted">(Matches air γ = 1.40 ✓)</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Isothermal vs. Adiabatic Derivation</h4>
<ol class="flux-deriv-steps">
<li>Sound speed in any compressible gas is $v = \\sqrt{B/\\rho}$, where bulk modulus is defined as $B = -V\\frac{dP}{dV}$.</li>
<li><strong>Newton's Isothermal Differentiation ($PV = \\text{const}$):</strong>
$$P\\,dV + V\\,dP = 0 \\implies -V\\frac{dP}{dV} = P \\implies B_{\\text{iso}} = P \\implies v_N = \\sqrt{\\frac{P}{\\rho}} \\approx 280\\text{ m s}^{-1}$$</li>
<li><strong>Laplace's Adiabatic Correction ($PV^\\gamma = \\text{const}$):</strong> Differentiate cleanly since rapid acoustic oscillations allow zero heat exchange ($\\Delta Q = 0$):
$$V^\\gamma dP + P(\\gamma V^{\\gamma - 1})dV = 0$$</li>
<li>Divide every term by $V^{\\gamma - 1}$ and solve for $-V\\frac{dP}{dV}$:
$$V\\,dP + \\gamma P\\,dV = 0 \\implies B_{\\text{adi}} = -V\\frac{dP}{dV} = \\gamma P$$</li>
<li>Substitute $B_{\\text{adi}} = \\gamma P$ and ideal gas density $\\frac{P}{\\rho} = \\frac{RT}{M}$ into $v = \\sqrt{B/\\rho}$:
$$v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma R T}{M}} = \\sqrt{1.4} \\times 280 \\approx 331.3\\text{ m s}^{-1}$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$v_{\\text{string}} = \\sqrt{\\frac{T}{\\mu}} \\qquad v_{\\text{sound}} = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma R T}{M}} \\propto \\sqrt{T}$$
[/RESULT]`,
  },
  {
    id: 'xi-14-not-3',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'derivations',
    title: '14.3 Superposition, Boundary Reflection & Standing Waves (Interactive Studio)',
    sourceBadge: 'NCERT Ch 14 §14.5–14.7 (Interactive Studio)',
    pyqTag: 'NCERT Ch 14 • Reflection, Superposition & Standing Waves',
    content: `[STATEMENT]
- **Superposition Principle:** Total displacement at any overlap point equals the algebraic sum $y(x,t) = y_1(x,t) + y_2(x,t)$ for linear media.
- **Standing Wave Equation:** Oppositely travelling identical waves superpose into stationary loops with **zero net energy flow** past nodes:
$$y(x,t) = [2a\\sin(kx)]\\cos(\\omega t) \\qquad \\left(\\Delta x_{NN} = \\Delta x_{AA} = \\frac{\\lambda}{2},\\; \\Delta x_{NA} = \\frac{\\lambda}{4}\\right)$$
[/STATEMENT]

[DIAGRAM:XI11_CH14_REFLECTION_BOUNDARIES]

[DERIVATION]
| Reflection Boundary | Phase Shift on Reflection | Condition &amp; Feature Formed |
| :--- | :---: | :--- |
| **Rigid / Fixed End** | **$\\Delta\\phi = \\pi$** ($180^\\circ$, crest $\\to$ trough) | Net displacement pinned at zero $\\implies$ **Node ($N$)** |
| **Open / Free End** | **$\\Delta\\phi = 0$** (upright, crest $\\to$ crest) | Free boundary peaks at $2a$ $\\implies$ **Antinode ($A$)** |

<details class="flux-derivation-box" id="deriv-ch14-standing-wave">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Standing Wave Superposition ($y = [2a\\sin kx]\\cos\\omega t$) &amp; Node/Antinode Coordinates</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-deriv-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 236" width="100%" role="img" aria-label="Counter-propagating waves y1 and y2 forming a two-loop standing wave with nodes N at half wavelength spacing and antinodes A at quarter wavelength spacing">
<defs>
<marker id="deriv-c14-sw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
<marker id="deriv-c14-sw-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-sky-f"/></marker>
<marker id="deriv-c14-sw-i" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-indigo-f"/></marker>
</defs>
<rect x="6" y="6" width="528" height="224" rx="10" class="ds-panel"/>
<text x="270" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Standing Wave Loops: y(x,t) = [2a sin(kx)] cos(ωt)</text>
<line x1="100" y1="48" x2="176" y2="48" class="ds-sky-s" stroke-width="2" marker-end="url(#deriv-c14-sw-b)"/>
<text x="138" y="41" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">y₁ = a sin(kx − ωt)</text>
<line x1="428" y1="48" x2="352" y2="48" class="ds-indigo-s" stroke-width="2" marker-end="url(#deriv-c14-sw-i)"/>
<text x="390" y="41" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">y₂ = a sin(kx + ωt)</text>
<line x1="56" y1="128" x2="438" y2="128" class="ds-muted" stroke-width="1.2"/>
<path d="M 64 128 L 79 116.6 L 94 106 L 109 96.9 L 124 89.9 L 139 85.5 L 154 84 L 169 85.5 L 184 89.9 L 199 96.9 L 214 106 L 229 116.6 L 244 128 L 259 139.4 L 274 150 L 289 159.1 L 304 166.1 L 319 170.5 L 334 172 L 349 170.5 L 364 166.1 L 379 159.1 L 394 150 L 409 139.4 L 424 128" fill="none" class="ds-sky-s" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M 64 128 L 79 139.4 L 94 150 L 109 159.1 L 124 166.1 L 139 170.5 L 154 172 L 169 170.5 L 184 166.1 L 199 159.1 L 214 150 L 229 139.4 L 244 128 L 259 116.6 L 274 106 L 289 96.9 L 304 89.9 L 319 85.5 L 334 84 L 349 85.5 L 364 89.9 L 379 96.9 L 394 106 L 409 116.6 L 424 128" fill="none" class="ds-indigo-s" stroke-width="1.8" stroke-dasharray="5 3" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="64" cy="128" r="4" class="ds-rose-f"/>
<circle cx="244" cy="128" r="4" class="ds-rose-f"/>
<circle cx="424" cy="128" r="4" class="ds-rose-f"/>
<text x="64" y="146" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">N</text>
<text x="244" y="146" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">N</text>
<text x="424" y="146" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">N</text>
<line x1="154" y1="84" x2="154" y2="172" class="ds-emerald-s" stroke-width="1.2" stroke-dasharray="3 2"/>
<circle cx="154" cy="84" r="3.4" class="ds-emerald-f"/>
<circle cx="334" cy="84" r="3.4" class="ds-emerald-f"/>
<text x="154" y="74" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">A (2a)</text>
<text x="334" y="74" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">A (2a)</text>
<line x1="66" y1="194" x2="242" y2="194" class="ds-axis" stroke-width="1.3" marker-start="url(#deriv-c14-sw-arr)" marker-end="url(#deriv-c14-sw-arr)"/>
<text x="154" y="212" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">N–N = λ/2</text>
<line x1="246" y1="194" x2="332" y2="194" class="ds-axis" stroke-width="1.3" marker-start="url(#deriv-c14-sw-arr)" marker-end="url(#deriv-c14-sw-arr)"/>
<text x="289" y="212" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">N–A = λ/4</text>
<text x="468" y="114" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">Max Amp = 2a</text>
<text x="468" y="132" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">Node Amp = 0</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Superposition &amp; Boundary Proof</h4>
<ol class="flux-deriv-steps">
<li>Consider two waves of equal amplitude $a$ and frequency travelling in opposite directions:
$$y_1(x,t) = a\\sin(kx - \\omega t), \\qquad y_2(x,t) = a\\sin(kx + \\omega t)$$</li>
<li>Sum them using the identity $\\sin A + \\sin B = 2\\sin\\!\\left(\\frac{A+B}{2}\\right)\\cos\\!\\left(\\frac{A-B}{2}\\right)$:
$$y(x,t) = 2a\\sin\\!\\left(\\frac{2kx}{2}\\right)\\cos\\!\\left(\\frac{-2\\omega t}{2}\\right) = [2a\\sin(kx)]\\cos(\\omega t)$$</li>
<li><strong>Nodes (Permanent Zero Amplitude):</strong> Set $\\sin(kx) = 0 \\implies kx = n\\pi \\implies \\frac{2\\pi}{\\lambda}x = n\\pi$:
$$x_N = \\frac{n\\lambda}{2} \\; (n = 0, 1, 2, \\dots) \\implies \\text{Adjacent Nodes: } \\Delta x_{NN} = \\frac{\\lambda}{2}$$</li>
<li><strong>Antinodes (Maximum Amplitude $2a$):</strong> Set $|\\sin(kx)| = 1 \\implies kx = \\left(n + \\frac{1}{2}\\right)\\pi$:
$$x_A = \\left(n + \\frac{1}{2}\\right)\\frac{\\lambda}{2} \\implies \\text{Node–Antinode Spacing: } \\Delta x_{NA} = \\frac{\\lambda}{4}$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$y = [2a\\sin(kx)]\\cos(\\omega t) \\qquad \\Delta x_{NN} = \\frac{\\lambda}{2} \\qquad \\Delta x_{NA} = \\frac{\\lambda}{4} \\qquad \\text{Fixed: } \\Delta\\phi = \\pi,\\; \\text{Free: } \\Delta\\phi = 0$$
[/RESULT]`,
  },
  {
    id: 'xi-14-not-4',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'derivations',
    title: '14.4 Normal Modes: Stretched String vs. Organ Pipes',
    sourceBadge: 'NCERT Ch 14 §14.7 (Normal Modes)',
    pyqTag: 'NCERT Ch 14 • Stretched String vs. Open & Closed Organ Pipes',
    content: `[STATEMENT]
- **String ($N\\text{–}N$) &amp; Open Organ Pipe ($A\\text{–}A$):** Both support **ALL harmonics ($1:2:3$)**; an open pipe's fundamental frequency is **$2\\times$** a closed pipe of equal length $L$.
- **Closed Organ Pipe ($N\\text{–}A$):** Supports **ONLY odd harmonics ($1:3:5$)**; even harmonics are missing, so its 1st overtone is the **3rd harmonic ($3\\nu_1$)**.
[/STATEMENT]

[DERIVATION]
| System &amp; Boundaries | Allowed Frequencies ($n = 1, 2, 3\\dots$) | Harmonics Present | 1st Overtone |
| :--- | :--- | :---: | :---: |
| **Stretched String ($N\\text{–}N$)** | $\\nu_n = \\dfrac{n}{2L}\\sqrt{\\dfrac{T}{\\mu}}$ | **All ($1:2:3$)** | $2\\nu_1$ (2nd harmonic) |
| **Open Organ Pipe ($A\\text{–}A$)** | $\\nu_n = \\dfrac{n v}{2L}$ | **All ($1:2:3$)** | $2\\nu_1$ (2nd harmonic) |
| **Closed Organ Pipe ($N\\text{–}A$)** | $\\nu_n = \\dfrac{(2n - 1)v}{4L}$ | **Odd ONLY ($1:3:5$)** | $3\\nu_1$ (3rd harmonic) |

[DIAGRAM:XI11_CH14_ORGAN_PIPES_MODES]

**Board Tip:** End correction at an open mouth is $e \\approx 0.6 r$ ($L_{\\text{eff}} = L + e$ closed, $L + 2e$ open); eliminated in the resonance-tube lab via **$v = 2\\nu(L_2 - L_1)$**.

<details class="flux-derivation-box" id="deriv-ch14-organ-pipes">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Normal Modes Boundary Conditions Proof (String, Open Pipe &amp; Closed Pipe)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-deriv-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 232" width="100%" role="img" aria-label="First two standing wave modes for stretched string, open organ pipe, and closed organ pipe showing boundary wavelength conditions">
<rect x="6" y="6" width="170" height="220" rx="10" class="ds-panel"/>
<rect x="184" y="6" width="172" height="220" rx="10" class="ds-panel"/>
<rect x="364" y="6" width="170" height="220" rx="10" class="ds-panel"/>
<text x="91" y="24" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">String (N–N): 1:2:3</text>
<line x1="34" y1="84" x2="154" y2="84" class="ds-muted" stroke-width="1"/>
<path d="M 34 84 L 44 79.9 L 54 76 L 64 72.7 L 74 70.1 L 84 68.5 L 94 68 L 104 68.5 L 114 70.1 L 124 72.7 L 134 76 L 144 79.9 L 154 84" fill="none" class="ds-sky-s" stroke-width="2" stroke-linecap="round"/>
<path d="M 34 84 L 44 88.1 L 54 92 L 64 95.3 L 74 97.9 L 84 99.5 L 94 100 L 104 99.5 L 114 97.9 L 124 95.3 L 134 92 L 144 88.1 L 154 84" fill="none" class="ds-sky-s" stroke-width="1.5" stroke-dasharray="4 3" stroke-linecap="round"/>
<circle cx="34" cy="84" r="3" class="ds-rose-f"/><circle cx="154" cy="84" r="3" class="ds-rose-f"/>
<text x="94" y="58" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">n=1: L = λ₁/2</text>
<line x1="34" y1="154" x2="154" y2="154" class="ds-muted" stroke-width="1"/>
<path d="M 34 154 L 39 150.4 L 44 147 L 49 144.1 L 54 141.9 L 59 140.5 L 64 140 L 69 140.5 L 74 141.9 L 79 144.1 L 84 147 L 89 150.4 L 94 154 L 99 157.6 L 104 161 L 109 163.9 L 114 166.1 L 119 167.5 L 124 168 L 129 167.5 L 134 166.1 L 139 163.9 L 144 161 L 149 157.6 L 154 154" fill="none" class="ds-sky-s" stroke-width="2" stroke-linecap="round"/>
<path d="M 34 154 L 39 157.6 L 44 161 L 49 163.9 L 54 166.1 L 59 167.5 L 64 168 L 69 167.5 L 74 166.1 L 79 163.9 L 84 161 L 89 157.6 L 94 154 L 99 150.4 L 104 147 L 109 144.1 L 114 141.9 L 119 140.5 L 124 140 L 129 140.5 L 134 141.9 L 139 144.1 L 144 147 L 149 150.4 L 154 154" fill="none" class="ds-sky-s" stroke-width="1.5" stroke-dasharray="4 3" stroke-linecap="round"/>
<circle cx="34" cy="154" r="3" class="ds-rose-f"/><circle cx="94" cy="154" r="3" class="ds-rose-f"/><circle cx="154" cy="154" r="3" class="ds-rose-f"/>
<text x="94" y="130" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">n=2: L = λ₂</text>
<text x="91" y="206" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">ν_n = (n/2L)√(T/μ)</text>
<text x="270" y="24" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Open Pipe (A–A): 1:2:3</text>
<line x1="210" y1="68" x2="330" y2="68" class="ds-ink-s" stroke-width="1.5"/>
<line x1="210" y1="100" x2="330" y2="100" class="ds-ink-s" stroke-width="1.5"/>
<path d="M 210 68 L 220 68.5 L 230 70.1 L 240 72.7 L 250 76 L 260 79.9 L 270 84 L 280 88.1 L 290 92 L 300 95.3 L 310 97.9 L 320 99.5 L 330 100" fill="none" class="ds-emerald-s" stroke-width="2" stroke-linecap="round"/>
<path d="M 210 100 L 220 99.5 L 230 97.9 L 240 95.3 L 250 92 L 260 88.1 L 270 84 L 280 79.9 L 290 76 L 300 72.7 L 310 70.1 L 320 68.5 L 330 68" fill="none" class="ds-emerald-s" stroke-width="1.5" stroke-dasharray="4 3" stroke-linecap="round"/>
<circle cx="270" cy="84" r="3" class="ds-rose-f"/>
<text x="270" y="58" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">n=1: L = λ₁/2</text>
<line x1="210" y1="140" x2="330" y2="140" class="ds-ink-s" stroke-width="1.5"/>
<line x1="210" y1="168" x2="330" y2="168" class="ds-ink-s" stroke-width="1.5"/>
<path d="M 210 140 L 215 140.5 L 220 141.9 L 225 144.1 L 230 147 L 235 150.4 L 240 154 L 245 157.6 L 250 161 L 255 163.9 L 260 166.1 L 265 167.5 L 270 168 L 275 167.5 L 280 166.1 L 285 163.9 L 290 161 L 295 157.6 L 300 154 L 305 150.4 L 310 147 L 315 144.1 L 320 141.9 L 325 140.5 L 330 140" fill="none" class="ds-emerald-s" stroke-width="2" stroke-linecap="round"/>
<path d="M 210 168 L 215 167.5 L 220 166.1 L 225 163.9 L 230 161 L 235 157.6 L 240 154 L 245 150.4 L 250 147 L 255 144.1 L 260 141.9 L 265 140.5 L 270 140 L 275 140.5 L 280 141.9 L 285 144.1 L 290 147 L 295 150.4 L 300 154 L 305 157.6 L 310 161 L 315 163.9 L 320 166.1 L 325 167.5 L 330 168" fill="none" class="ds-emerald-s" stroke-width="1.5" stroke-dasharray="4 3" stroke-linecap="round"/>
<circle cx="240" cy="154" r="3" class="ds-rose-f"/><circle cx="300" cy="154" r="3" class="ds-rose-f"/>
<text x="270" y="130" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">n=2: L = λ₂</text>
<text x="270" y="206" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">ν_n = nv / 2L</text>
<text x="449" y="24" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Closed Pipe (N–A): 1:3:5</text>
<polyline points="512,68 392,68 392,100 512,100" fill="none" class="ds-ink-s" stroke-width="1.6"/>
<path d="M 392 84 L 412 79.9 L 432 76 L 452 72.7 L 472 70.1 L 492 68.5 L 512 68" fill="none" class="ds-rose-s" stroke-width="2" stroke-linecap="round"/>
<path d="M 392 84 L 412 88.1 L 432 92 L 452 95.3 L 472 97.9 L 492 99.5 L 512 100" fill="none" class="ds-rose-s" stroke-width="1.5" stroke-dasharray="4 3" stroke-linecap="round"/>
<circle cx="392" cy="84" r="3" class="ds-rose-f"/>
<text x="452" y="58" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">n=1: L = λ₁/4</text>
<polyline points="512,140 392,140 392,168 512,168" fill="none" class="ds-ink-s" stroke-width="1.6"/>
<path d="M 392 154 L 405.3 147 L 418.7 141.9 L 432 140 L 445.3 141.9 L 458.7 147 L 472 154 L 485.3 161 L 498.7 166.1 L 512 168" fill="none" class="ds-rose-s" stroke-width="2" stroke-linecap="round"/>
<path d="M 392 154 L 405.3 161 L 418.7 166.1 L 432 168 L 445.3 166.1 L 458.7 161 L 472 154 L 485.3 147 L 498.7 141.9 L 512 140" fill="none" class="ds-rose-s" stroke-width="1.5" stroke-dasharray="4 3" stroke-linecap="round"/>
<circle cx="392" cy="154" r="3" class="ds-rose-f"/><circle cx="472" cy="154" r="3" class="ds-rose-f"/>
<text x="452" y="130" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">n=2: L = 3λ₃/4</text>
<text x="449" y="206" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">ν_n = (2n−1)v / 4L</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Boundary Condition Proofs</h4>
<ol class="flux-deriv-steps">
<li><strong>Stretched String ($N\\text{–}N$):</strong> Fixed ends at $x=0$ and $x=L$ enforce nodes ($\\sin kL = 0 \\implies kL = n\\pi$), so length $L = n\\frac{\\lambda_n}{2}$ gives:
$$\\lambda_n = \\frac{2L}{n} \\implies \\nu_n = \\frac{v}{\\lambda_n} = \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}} \\qquad (n = 1, 2, 3, \\dots \\implies 1:2:3)$$</li>
<li><strong>Open Organ Pipe ($A\\text{–}A$):</strong> Both mouths form displacement antinodes separated by $n$ half-waves ($L = n\\frac{\\lambda_n}{2}$):
$$\\lambda_n = \\frac{2L}{n} \\implies \\nu_n = \\frac{nv}{2L} \\qquad (n = 1, 2, 3, \\dots \\implies 1:2:3)$$</li>
<li><strong>Closed Organ Pipe ($N\\text{–}A$):</strong> Closed base forces a node and open mouth forces an antinode, so $L$ spans an odd number of quarter-wavelengths:
$$L = (2n - 1)\\frac{\\lambda_n}{4} \\implies \\lambda_n = \\frac{4L}{2n - 1} \\implies \\nu_n = \\frac{(2n - 1)v}{4L} \\qquad (1:3:5 \\text{ only!})$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$\\nu_{\\text{string}} = \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}} \\qquad \\nu_{\\text{open}} = \\frac{nv}{2L} \\; (1:2:3) \\qquad \\nu_{\\text{closed}} = \\frac{(2n-1)v}{4L} \\; (1:3:5)$$
[/RESULT]`,
  },
  {
    id: 'xi-14-not-5',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'derivations',
    title: '14.5 Beats & Tuning-Fork Applications',
    sourceBadge: 'NCERT Ch 14 §14.8',
    pyqTag: 'NCERT Ch 14 • Beats Frequency & Tuning-Fork Rule',
    content: `[STATEMENT]
- **Acoustic Beats:** Periodic waxing and waning of intensity when two sound waves of nearly equal frequencies ($\\nu_1 \\approx \\nu_2$, audible for $|\\nu_1 - \\nu_2| \\lesssim 10\\text{ Hz}$) superpose:
$$\\nu_{\\text{beat}} = |\\nu_1 - \\nu_2| \\qquad T_{\\text{beat}} = \\frac{1}{|\\nu_1 - \\nu_2|}$$
[/STATEMENT]

[DIAGRAM:XI11_CH14_BEATS_ENVELOPE]

[DERIVATION]
* **Wax-Loading Prongs ($\\uparrow m$):** Frequency **decreases** ($\\nu \\downarrow$).
* **Filing Prongs ($\\downarrow m$):** Frequency **increases** ($\\nu \\uparrow$).
* **Identifying Unknown Frequency ($\\nu_x = \\nu_0 \\pm b$):** Compare the new beat count after waxing or filing — if **beats drop**, the two frequencies moved **closer**; if **beats rise**, they moved **farther apart**!

<details class="flux-derivation-box" id="deriv-ch14-beats">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Acoustic Beats Envelope Proof ($\\nu_{\\text{beat}} = |\\nu_1 - \\nu_2|$)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-deriv-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 235" width="100%" role="img" aria-label="Modulated acoustic beat waveform showing cosine envelope maxima MAX, waning nodes MIN, and beat period T_b equals 1 over absolute nu1 minus nu2">
<defs>
<marker id="deriv-c14-bt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
</defs>
<rect x="6" y="6" width="528" height="223" rx="10" class="ds-panel"/>
<text x="270" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Modulated Beat Envelope (2 Loud Maxima per Envelope Cycle)</text>
<line x1="48" y1="126" x2="504" y2="126" class="ds-axis" stroke-width="1.4" marker-end="url(#deriv-c14-bt-arr)"/>
<line x1="48" y1="194" x2="48" y2="48" class="ds-axis" stroke-width="1.4" marker-end="url(#deriv-c14-bt-arr)"/>
<text x="508" y="130" font-size="10.5" font-weight="700" class="ds-ink">t</text>
<text x="38" y="56" text-anchor="end" font-size="10.5" font-weight="700" class="ds-ink">s(t)</text>
<path d="M 72 78 L 89 79.6 L 106 84.4 L 123 92.1 L 140 102 L 157 113.6 L 174 126 L 191 113.6 L 208 102 L 225 92.1 L 242 84.4 L 259 79.6 L 276 78 L 293 79.6 L 310 84.4 L 327 92.1 L 344 102 L 361 113.6 L 378 126 L 395 113.6 L 412 102 L 429 92.1 L 446 84.4 L 463 79.6 L 480 78" fill="none" class="ds-amber-s" stroke-width="2" stroke-dasharray="5 3"/>
<path d="M 72 174 L 89 172.4 L 106 167.6 L 123 159.9 L 140 150 L 157 138.4 L 174 126 L 191 138.4 L 208 150 L 225 159.9 L 242 167.6 L 259 172.4 L 276 174 L 293 172.4 L 310 167.6 L 327 159.9 L 344 150 L 361 138.4 L 378 126 L 395 138.4 L 412 150 L 429 159.9 L 446 167.6 L 463 172.4 L 480 174" fill="none" class="ds-amber-s" stroke-width="2" stroke-dasharray="5 3"/>
<path d="M 72 80 L 82 170 L 92 84 L 104 166 L 116 90 L 128 158 L 142 102 L 156 144 L 174 126 L 190 108 L 204 150 L 218 92 L 232 162 L 246 84 L 260 170 L 276 80 L 290 170 L 304 84 L 318 162 L 332 92 L 346 150 L 360 108 L 378 126 L 394 144 L 408 102 L 422 158 L 434 90 L 446 166 L 458 84 L 470 170 L 480 80" fill="none" class="ds-sky-s" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="72" cy="78" r="3.4" class="ds-emerald-f"/><circle cx="276" cy="78" r="3.4" class="ds-emerald-f"/><circle cx="480" cy="78" r="3.4" class="ds-emerald-f"/>
<circle cx="174" cy="126" r="3.4" class="ds-rose-f"/><circle cx="378" cy="126" r="3.4" class="ds-rose-f"/>
<text x="276" y="68" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">MAX (2a)</text>
<text x="174" y="186" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">MIN (0)</text>
<text x="378" y="186" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">MIN (0)</text>
<line x1="74" y1="54" x2="274" y2="54" class="ds-indigo-s" stroke-width="1.5" marker-start="url(#deriv-c14-bt-arr)" marker-end="url(#deriv-c14-bt-arr)"/>
<text x="174" y="46" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">T_b = 1 / |ν₁ − ν₂|</text>
<text x="276" y="212" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">Maxima occur when |cos(π Δν t)| = 1  ⇒  ν_beat = |ν₁ − ν₂|</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Cosine Sum &amp; Beat Frequency Proof</h4>
<ol class="flux-deriv-steps">
<li>Consider two sound waves of equal amplitude $a$ and close frequencies $\\omega_1 = 2\\pi\\nu_1$ and $\\omega_2 = 2\\pi\\nu_2$ superposing at $x = 0$:
$$s_1 = a\\cos(\\omega_1 t), \\qquad s_2 = a\\cos(\\omega_2 t)$$</li>
<li>Apply the trigonometric sum identity $\\cos A + \\cos B = 2\\cos\\!\\left(\\frac{A-B}{2}\\right)\\cos\\!\\left(\\frac{A+B}{2}\\right)$:
$$s = s_1 + s_2 = \\left[2a\\cos\\!\\left(\\frac{\\omega_1 - \\omega_2}{2}t\\right)\\right]\\cos\\!\\left(\\frac{\\omega_1 + \\omega_2}{2}t\\right)$$</li>
<li>Identify the modulated amplitude $A(t) = 2a\\cos\\!\\left(\\pi(\\nu_1 - \\nu_2)t\\right)$. Intensity $I \\propto A(t)^2$ peaks whenever $|\\cos(\\pi(\\nu_1 - \\nu_2)t)| = 1$:
$$\\pi(\\nu_1 - \\nu_2)t = n\\pi \\implies t_n = \\frac{n}{|\\nu_1 - \\nu_2|} \\quad (n = 0, 1, 2, \\dots)$$</li>
<li>Subtract consecutive waxing instants to get beat period and beat frequency:
$$T_{\\text{beat}} = t_{n+1} - t_n = \\frac{1}{|\\nu_1 - \\nu_2|} \\implies \\nu_{\\text{beat}} = \\frac{1}{T_{\\text{beat}}} = |\\nu_1 - \\nu_2|$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$\\nu_{\\text{beat}} = |\\nu_1 - \\nu_2| \\qquad T_{\\text{beat}} = \\frac{1}{|\\nu_1 - \\nu_2|} \\qquad \\text{Wax Load} \\implies \\nu \\downarrow,\\; \\text{Filing} \\implies \\nu \\uparrow$$
[/RESULT]`,
  },

  /* ==========================================================================
     2. WORKED NCERT EXAMPLES & EXERCISES (6 Rationalised Problems)
     ========================================================================== */
  {
    id: 'xi-14-ex-1',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'examples',
    title: 'NCERT Example 14.1: Extracting All Parameters From a Travelling Harmonic Wave',
    sourceBadge: 'NCERT Ch 14 Example (Progressive Wave)',
    pyqTag: 'NCERT Solved Example • Wave Equation Parameter Extraction',
    content: `
[STATEMENT]
A wave travelling along a string is described by $y(x,t) = 0.005\\sin(80.0\\,x - 3.0\\,t)$, where numerical constants are in SI units ($0.005\\text{ m}, 80.0\\text{ rad m}^{-1}, 3.0\\text{ rad s}^{-1}$). Calculate: (a) **Amplitude**, (b) **Wavelength**, (c) **Time Period & Frequency**, (d) **Wave Speed**, and (e) **Displacement $y$ at $x = 30.0\\text{ cm}, \\; t = 20\\text{ s}$**.
[\/STATEMENT]

[DERIVATION]
Compare directly with $y(x,t) = a\\sin(k x - \\omega t)$:
1. **(a) Amplitude:** **$a = 0.005\\text{ m} = 5.0\\text{ mm}$**.
2. **(b) Wavelength ($k = 80.0\\text{ m}^{-1}$):**
   $$\\lambda = \\frac{2\\pi}{k} = \\frac{2\\pi}{80.0} = \\mathbf{0.0785\\text{ m} = 7.85\\text{ cm}}$$
3. **(c) Period & Frequency ($\\omega = 3.0\\text{ rad s}^{-1}$):**
   $$T = \\frac{2\\pi}{\\omega} = \\frac{2\\pi}{3.0} = \\mathbf{2.09\\text{ s}}, \\qquad \\nu = \\frac{1}{T} = \\mathbf{0.48\\text{ Hz}}$$
4. **(d) Wave Speed:** $v = \\dfrac{\\omega}{k} = \\dfrac{3.0}{80.0} = \\mathbf{0.0375\\text{ m s}^{-1}}$ (along $+x$).
5. **(e) Displacement at $x = 0.30\\text{ m}, \\; t = 20\\text{ s}$:**
   $$y = 0.005\\sin(80.0 \\times 0.30 - 3.0 \\times 20) = 0.005\\sin(-36.0\\text{ rad}) = \\mathbf{+4.96\\text{ mm} \\approx 5.0\\text{ mm}}$$
[\/DERIVATION]

[RESULT]
$$a = 5.0\\text{ mm} \\quad \\lambda = 7.85\\text{ cm} \\quad T = 2.09\\text{ s} \\quad \\nu = 0.48\\text{ Hz} \\quad v = 0.0375\\text{ m s}^{-1} \\quad y \\approx 5.0\\text{ mm}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-14-ex-2',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'examples',
    title: 'NCERT Example 14.2: Speed of Transverse Wave on a 0.72 m Steel Wire',
    sourceBadge: 'NCERT Ch 14 Example (String Wave Speed)',
    pyqTag: 'NCERT Solved Example • Tension & Linear Density Speed',
    content: `
[STATEMENT]
A steel wire has length **$0.72\\text{ m}$** and total mass **$5.0 \\times 10^{-3}\\text{ kg}$**. If the wire is under tension **$T = 60\\text{ N}$**, calculate the **speed of transverse waves** on the wire.
[\/STATEMENT]

[DERIVATION]
1. **Linear Mass Density ($\\mu = m / L$):**
   $$\\mu = \\frac{5.0 \\times 10^{-3}\\text{ kg}}{0.72\\text{ m}} = 6.944 \\times 10^{-3}\\text{ kg m}^{-1}$$
2. **Transverse Wave Speed ($v = \\sqrt{T / \\mu}$):**
   $$v = \\sqrt{\\frac{60}{6.944 \\times 10^{-3}}} = \\sqrt{8640} = \\mathbf{92.95\\text{ m s}^{-1} \\approx 93\\text{ m s}^{-1}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{v \\approx 93\\text{ m s}^{-1}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-14-ex-3',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'examples',
    title: "NCERT Example 14.3: Newton's Isothermal vs. Laplace's Adiabatic Speed of Sound at STP",
    sourceBadge: 'NCERT Ch 14 Example (Laplace Sound)',
    pyqTag: 'NCERT Solved Example • Speed of Sound at STP',
    content: `
[STATEMENT]
Estimate the speed of sound in dry air at STP ($T = 273\\text{ K}, \\; P = 1.013 \\times 10^5\\text{ Pa}$, density $\\rho = 1.29\\text{ kg m}^{-3}$, air $\\gamma = 1.40$) using **(a) Newton's isothermal formula**, and **(b) Laplace's adiabatic correction**.
[\/STATEMENT]

[DERIVATION]
1. **(a) Newton's Isothermal Speed ($v_{\\text{N}} = \\sqrt{P / \\rho}$):**
   $$v_{\\text{N}} = \\sqrt{\\frac{1.013 \\times 10^5}{1.29}} = \\sqrt{78527} = \\mathbf{280.2\\text{ m s}^{-1}}$$
   *(Shows a systematic $15.5\\%$ shortfall relative to measured $331.3\\text{ m s}^{-1}$!)*
2. **(b) Laplace's Adiabatic Correction ($v_{\\text{L}} = \\sqrt{\\gamma P / \\rho}$):**
   $$v_{\\text{L}} = \\sqrt{1.40} \\times 280.2 = 1.1832 \\times 280.2 = \\mathbf{331.5\\text{ m s}^{-1}}$$
[\/DERIVATION]

[RESULT]
$$v_{\\text{Newton}} = 280.2\\text{ m s}^{-1} \\qquad v_{\\text{Laplace}} = 331.5\\text{ m s}^{-1}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-14-exc-1',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'exercises',
    title: 'NCERT Exercise 14.1: Stationary Wave Wavelength, Speed & Tension on a 1.5 m String',
    sourceBadge: 'NCERT Ch 14 Exercise (Stationary String)',
    pyqTag: 'NCERT Exercise • Standing Wave Tension Calculation',
    content: `
[STATEMENT]
A transverse harmonic wave on a string is described by $y(x,t) = 0.06\\sin\\!\\left(\\frac{2\\pi}{3}x\\right)\\cos(120\\pi t)$, where $x$ and $y$ are in metres and $t$ in seconds. Length of the string is **$1.5\\text{ m}$** and its mass is **$3.0 \\times 10^{-2}\\text{ kg}$**. (a) Does this represent a **travelling or stationary wave**? (b) Find **wavelength, frequency, wave speed**, and **string tension $T$**.
[\/STATEMENT]

[DERIVATION]
1. **(a) Wave Identification:** Because the space factor $\\sin(kx)$ is strictly **separated** from the time factor $\\cos(\\omega t)$, this represents a **Stationary (Standing) Wave** clamped at $x = 0$ and $x = 1.5\\text{ m}$.
2. **(b) Wavelength, Frequency & Speed:**
   - $k = \\dfrac{2\\pi}{3}\\text{ m}^{-1} = \\dfrac{2\\pi}{\\lambda} \\implies \\mathbf{\\lambda = 3.0\\text{ m}}$ *(Notice $L = 1.5\\text{ m} = \\lambda/2$ — Fundamental 1st harmonic!)*.
   - $\\omega = 120\\pi\\text{ rad s}^{-1} = 2\\pi\\nu \\implies \\mathbf{\\nu = 60\\text{ Hz}}$.
   - Wave speed: $v = \\nu\\lambda = 60 \\times 3.0 = \\mathbf{180\\text{ m s}^{-1}}$.
3. **String Tension ($T = \\mu v^2$):**
   $$\\mu = \\frac{m}{L} = \\frac{3.0 \\times 10^{-2}}{1.5} = 0.02\\text{ kg m}^{-1} \\implies T = (0.02)(180)^2 = \\mathbf{648\\text{ N}}$$
[\/DERIVATION]

[RESULT]
* **Stationary Wave** | $\\lambda = 3.0\\text{ m}$ | $\\nu = 60\\text{ Hz}$ | $v = 180\\text{ m s}^{-1}$ | **$T = 648\\text{ N}$**
[\/RESULT]
    `,
  },
  {
    id: 'xi-14-exc-2',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'exercises',
    title: 'NCERT Exercise 14.2: Open vs. Closed 30 cm Pipe Resonance With a 1.1 kHz Source',
    sourceBadge: 'NCERT Ch 14 Exercise (Organ Pipes)',
    pyqTag: 'NCERT Exercise • Open vs. Closed Resonance Check',
    content: `
[STATEMENT]
A pipe **$30.0\\text{ cm}$ long** is **open at both ends**. Which harmonic mode of the pipe resonates a **$1.1\\text{ kHz}$** sound source? Will resonance with the same source still be observed if **one end of the pipe is closed**? *(Take speed of sound in air $v = 330\\text{ m s}^{-1}$).*
[\/STATEMENT]

[DERIVATION]
Given $L = 0.30\\text{ m}$, $\\; \\nu = 1100\\text{ Hz}$, $\\; v = 330\\text{ m s}^{-1}$:
1. **Open Organ Pipe ($\\nu_n = \\dfrac{n\\,v}{2L}, \\; n = 1, 2, 3, \\dots$):**
   $$\\nu_1 = \\frac{330}{2(0.30)} = 550\\text{ Hz} \\implies n = \\frac{1100}{550} = \\mathbf{2}$$
   The **2nd harmonic (1st overtone)** of the open pipe resonates cleanly with $1.1\\text{ kHz}$!
2. **Same Pipe Closed at One End ($\\nu_{\\text{closed}} = \\dfrac{(2k - 1)v}{4L}$):**
   $$\\nu_1 = \\frac{330}{4(0.30)} = 275\\text{ Hz}$$
   Since only **odd harmonics** exist:
   - $k = 1 \\implies 275\\text{ Hz}$, $\\; k = 2 \\implies 825\\text{ Hz}$, $\\; k = 3 \\implies 1375\\text{ Hz}$.
   Since $1100\\text{ Hz} = 4 \\times 275\\text{ Hz}$ (an **even** multiple!), **NO resonance** is observed when one end is closed!
[\/DERIVATION]

[RESULT]
* **Open Pipe:** **2nd Harmonic** resonates cleanly | **Closed Pipe:** **NO Resonance** ($1100\\text{ Hz}$ is an absent 4th harmonic)
[\/RESULT]
    `,
  },
  {
    id: 'xi-14-exc-3',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'exercises',
    title: 'NCERT Exercise 14.3: Beats & Tuning Tension Deduction for Sitar Strings A & B',
    sourceBadge: 'NCERT Ch 14 Exercise (Beats & Tension)',
    pyqTag: 'NCERT Exercise • Beat Frequency Tension Reasoning',
    content: `
[STATEMENT]
Two sitar strings $A$ and $B$ playing note 'Ga' are slightly out of tune and produce **$6\\text{ beats per second}$**. Tension in string **$A$ is slightly reduced**, and the beat frequency drops to **$3\\text{ beats per second}$**. If the original frequency of string $B$ is **$324\\text{ Hz}$**, find the **original frequency of string $A$**.
[\/STATEMENT]

[DERIVATION]
1. **Two Possible Initial Frequencies for $A$ ($|\\nu_A - 324| = 6$):**
   $$\\nu_A = 324 + 6 = 330\\text{ Hz} \\qquad \\text{OR} \\qquad \\nu_A = 324 - 6 = 318\\text{ Hz}$$
2. **Effect of Lowering String Tension ($\\nu \\propto \\sqrt{T}$):**
   Reducing tension in string $A$ strictly **lowers** its frequency $\\nu_A$:
   - If $\\nu_A = 318\\text{ Hz}$, lowering it pushes it further away from $324\\text{ Hz}$ $\\implies$ beats would **rise** ($> 6\\text{ Hz}$). ❌
   - If $\\nu_A = 330\\text{ Hz}$, lowering it brings it closer toward $324\\text{ Hz}$ (e.g. $327\\text{ Hz}$) $\\implies$ beats drop to **$3\\text{ Hz}$**! ✓
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\nu_A = 330\\text{ Hz}}$$
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. HIGH-YIELD COMPETENCY & JEE/NEET EDGE QUESTIONS (10 CBQs)
     ========================================================================== */
  {
    id: 'xi-14-cbq-1',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason): Pressure Independence & Humidity Boost of Sound Speed',
    sourceBadge: 'CBSE Assertion–Reason Dual Statement',
    pyqTag: 'CBQ • Laplace Factors ($P$ vs. Humidity)',
    content: `
Evaluate both classical CBSE acoustics assertions at constant air temperature:
1. **Statement I:** Compressing dry air inside an enclosed tank from $1\\text{ atm}$ to $3\\text{ atm}$ at fixed temperature $300\\text{ K}$ leaves the **speed of sound strictly unchanged**.
2. **Statement II:** Sound travels **faster on a humid rainy day** than on a dry summer day at identical temperature and pressure.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Both Statement I and Statement II are TRUE!</strong></p>
    <ol>
      <li>From $P = \\frac{\\rho R T}{M}$, at fixed $T$, $\\frac{P}{\\rho} = \\frac{R T}{M} = \\text{const}$ — so $v = \\sqrt{\\gamma P / \\rho} = \\sqrt{\\gamma R T / M}$ is completely independent of pressure!</li>
      <li>Water vapour ($M = 18\\text{ g mol}^{-1}$) replaces heavier dry air ($\\text{N}_2/\\text{O}_2, M \\approx 29\\text{ g mol}^{-1}$), lowering moist-air density $\\rho_{\\text{moist}} < \\rho_{\\text{dry}}$ and raising $v = \\sqrt{\\gamma P / \\rho}$!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-14-cbq-2',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'competitive',
    title: 'CBQ 2 (Assertion–Reason): Musical Richness of Open vs. Closed Organ Pipes',
    sourceBadge: 'CBSE Assertion–Reason',
    pyqTag: 'CBQ • Harmonics & Musical Quality (Timbre)',
    content: `
**Assertion (A):** An open organ pipe sounds noticeably richer in musical quality than a closed organ pipe producing the exact same fundamental pitch.  
**Reason (R):** An open organ pipe generates **ALL harmonics** ($1, 2, 3, 4\\dots$), whereas a closed organ pipe allows **ONLY ODD harmonics** ($1, 3, 5\\dots$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Correct Option: Both (A) and (R) are true, and (R) correctly explains (A).</strong></p>
    <p>Richer overtone spectra (including even harmonics like the octave $2\\nu_1$ and $4\\nu_1$) give flutes/open organ pipes a fuller musical timbre compared to closed clarinets!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-14-cbq-3',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'competitive',
    title: 'CBQ 3 (Case-Study): Resonance Tube Water-Column Experiment & End Correction',
    sourceBadge: 'CBSE Lab Practical Case Study',
    pyqTag: 'CBQ • Resonance Tube Sound Speed & Room Heating',
    content: `
In a physics lab resonance-tube experiment driven by a **$512\\text{ Hz}$** tuning fork:
- The 1st resonance (fundamental) occurs at water depth **$L_1 = 16.0\\text{ cm}$**.
- The 2nd resonance (3rd harmonic) occurs at water depth **$L_2 = 50.0\\text{ cm}$**.
1. Calculate the **speed of sound in lab air** eliminating end correction completely, and find the **end correction $e$**.
2. How does the required resonance column depth $L_1$ change if a room heater warms the lab significantly?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Sound Speed Eliminating $e$ ($L_2 - L_1 = \\lambda/2$):</strong>
        $$\\lambda = 2(50.0 - 16.0)\\text{ cm} = 68.0\\text{ cm} = 0.68\\text{ m}$$
        $$v = \\nu\\lambda = 512 \\times 0.68 = \\mathbf{348.2\\text{ m s}^{-1}}$$
      </li>
      <li><strong>End Correction ($L_1 + e = \\lambda/4 = 17.0\\text{ cm}$):</strong> $e = 17.0 - 16.0 = \\mathbf{1.0\\text{ cm}}$.</li>
      <li><strong>Heating the Room:</strong> Warmer air raises $v \\propto \\sqrt{T} \\implies \\lambda = v/\\nu$ increases, so resonance requires a **slightly longer** air column $L_1$!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-14-cbq-4',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'competitive',
    title: 'CBQ 4 (Graph-Based): Reading Particle Velocity Sign & Beat Envelope Period',
    sourceBadge: 'CBSE Competency Graph Analysis',
    pyqTag: 'CBQ • Slope Rule v_p = −v(∂y/∂x) & Beat Graph',
    content: `
1. A sinusoidal wave $y(x)$ travels toward **$+x$**. At an instant $t$, point $P$ sits on a **downward-sloping** segment ($\\frac{\\partial y}{\\partial x} < 0$) while point $Q$ sits on an **upward-sloping** segment ($\\frac{\\partial y}{\\partial x} > 0$). Determine the exact **direction of instantaneous particle velocity ($+y$ or $-y$)** at $P$ and $Q$.
2. On a modulated acoustic beat-envelope plot, **6 loud waxing maxima** are recorded strictly between $t = 0.25\\text{ s}$ and $t = 1.50\\text{ s}$ (inclusive: $5$ complete intervals). Compute the **beat period $T_b$** and **beat frequency**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Apply $v_p = -v\\left(\\frac{\\partial y}{\\partial x}\\right)$ with $v > 0$:</strong>
        - At **$P$** (negative slope $< 0$): $v_p = -(+v)(-) > 0 \\implies$ moving **upward ($+y$)**.
        - At **$Q$** (positive slope $> 0$): $v_p = -(+v)(+) < 0 \\implies$ moving **downward ($-y$)**.
      </li>
      <li><strong>Beat Period & Frequency From Envelope Peaks:</strong>
        $$T_b = \\frac{1.50 - 0.25}{5} = \\mathbf{0.25\\text{ s}} \\implies \\nu_{\\text{beat}} = \\frac{1}{0.25} = \\mathbf{4.0\\text{ Hz}}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-14-cbq-5',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'competitive',
    title: 'CBQ 5: Phase Difference ↔ Path Difference Bridge on a 500 Hz Sound Wave',
    sourceBadge: 'NEET / CBSE Foundation Numerical',
    pyqTag: 'CBQ • Δφ = (2π/λ)Δx Calculation',
    content: `
A plane harmonic sound wave of frequency **$500\\text{ Hz}$** propagates through air at **$360\\text{ m s}^{-1}$**. Find:
1. The **phase difference** between two points separated by **$0.24\\text{ m}$** along propagation.
2. The minimum **distance between two particles** oscillating **$60^\\circ$ ($\\pi/3\\text{ rad}$) out of phase**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Wavelength ($\\lambda = v / \\nu$):</strong> $\\lambda = \\frac{360}{500} = 0.72\\text{ m}$.</li>
      <li><strong>Phase Difference ($\\Delta x = 0.24\\text{ m}$):</strong>
        $$\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x = \\frac{2\\pi}{0.72}(0.24) = \\mathbf{\\frac{2\\pi}{3}\\text{ rad} \\; (120^\\circ)}$$
      </li>
      <li><strong>Distance for $\\Delta\\phi = \\pi/3$:</strong> $\\Delta x = \\frac{\\lambda}{2\\pi}\\Delta\\phi = \\frac{0.72}{2\\pi}\\left(\\frac{\\pi}{3}\\right) = \\mathbf{0.12\\text{ m} \\; (12\\text{ cm})}$.</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-14-cbq-6',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'competitive',
    title: 'CBQ 6: Speed of Sound Ratio in H₂ vs. O₂ + Temperature to Double Air Sound Speed',
    sourceBadge: 'JEE Main / NEET Sound Ratios',
    pyqTag: 'CBQ • Molar Mass & Kelvin Sound Scaling',
    content: `
1. Calculate the exact ratio **$v_{\\text{H}_2} / v_{\\text{O}_2}$** of speed of sound in Hydrogen ($M = 2\\text{ g mol}^{-1}$) to Oxygen ($M = 32\\text{ g mol}^{-1}$) at identical temperature ($\\gamma = 1.4$ for both diatomic gases).
2. At what **Celsius temperature** will the speed of sound in air equal **double its speed at $0^\\circ\\text{C}$**?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Inverse Root-Mass Ratio ($v = \\sqrt{\\gamma RT/M}$):</strong>
        $$\\frac{v_{\\text{H}_2}}{v_{\\text{O}_2}} = \\sqrt{\\frac{M_{\\text{O}_2}}{M_{\\text{H}_2}}} = \\sqrt{\\frac{32}{2}} = \\mathbf{4 : 1}$$
      </li>
      <li><strong>Kelvin Temperature Trap ($T_0 = 273\\text{ K}$):</strong>
        $$v \\propto \\sqrt{T} \\implies \\frac{T}{273} = 2^2 = 4 \\implies T = 1092\\text{ K} = 1092 - 273 = \\mathbf{819^\\circ\\text{C}}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-14-cbq-7',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'competitive',
    title: 'CBQ 7 (Sonometer Percentage Jump): Increasing Wire Tension by 44%',
    sourceBadge: 'NEET Classic Sonometer Law',
    pyqTag: 'CBQ • Tension Percentage Frequency Shift',
    content: `
If the tension applied to a taut sonometer wire of fixed length and linear density is **increased by $44\\%$**, by what **percentage does its fundamental frequency increase**?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Since $\\nu_1 = \\frac{1}{2L}\\sqrt{T/\\mu} \\propto \\sqrt{T}$, setting $T' = 1.44\\,T$ gives:</p>
    $$\\frac{\\nu_1'}{\\nu_1} = \\sqrt{\\frac{T'}{T}} = \\sqrt{1.44} = 1.20$$
    <p>Percentage increase in frequency $= (1.20 - 1) \\times 100\\% = \\mathbf{20\\%}$!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-14-cbq-8',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'competitive',
    title: 'CBQ 8: Matching 2nd Overtone of a Closed Pipe With 1st Overtone of an Open Pipe',
    sourceBadge: 'JEE Main / NEET Pipe Overtones',
    pyqTag: 'CBQ • Pipe Length Ratio for Matching Overtones',
    content: `
The frequency of the **2nd overtone** of a closed organ pipe of length $L_c$ is equal to the frequency of the **1st overtone** of an open organ pipe of length $L_o$. Calculate the exact length ratio **$L_o / L_c$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Identify Exact Harmonic Labels Carefully!</strong>
        - Closed pipe 2nd overtone = **5th harmonic**: $\\nu_{c, 2\\text{nd ot}} = \\dfrac{5 v}{4 L_c}$.
        - Open pipe 1st overtone = **2nd harmonic**: $\\nu_{o, 1\\text{st ot}} = \\dfrac{2 v}{2 L_o} = \\dfrac{v}{L_o}$.
      </li>
      <li><strong>Equate Frequencies:</strong>
        $$\\frac{5 v}{4 L_c} = \\frac{v}{L_o} \\implies \\mathbf{\\frac{L_o}{L_c} = \\frac{4}{5} \\; (0.80)}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-14-cbq-9',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'competitive',
    title: 'CBQ 9 (Sonometer Segments): Bridges Splitting Wire Into Sub-Frequencies n₁, n₂, n₃',
    sourceBadge: 'JEE Main Classic String Bridges',
    pyqTag: 'CBQ • Sonometer Segment Reciprocal Sum',
    content: `
A stretched sonometer wire of total length $L$ under constant tension vibrates in its fundamental mode with frequency **$n$**. Two movable bridges divide it into three segments $l_1, l_2, l_3$ having individual fundamental frequencies **$n_1, n_2, n_3$**. Prove the universal bridge identity:
$$\\frac{1}{n} = \\frac{1}{n_1} + \\frac{1}{n_2} + \\frac{1}{n_3}$$

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Since tension $T$ and linear mass density $\\mu$ stay fixed, wave speed $v = \\sqrt{T/\\mu}$ is uniform everywhere ($n = \\frac{v}{2L} \\implies L = \\frac{v}{2n}$). Adding segment lengths $L = l_1 + l_2 + l_3$:</p>
    $$\\frac{v}{2n} = \\frac{v}{2n_1} + \\frac{v}{2n_2} + \\frac{v}{2n_3}$$
    <p>Cancel $v/2$ cleanly across all terms: $\\mathbf{\\dfrac{1}{n} = \\dfrac{1}{n_1} + \\dfrac{1}{n_2} + \\dfrac{1}{n_3}}$ ✓</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-14-cbq-10',
    classLevel: 'XI',
    chapterNum: 14,
    category: 'competitive',
    title: 'CBQ 10: Exact Wavelength Condition When Max Particle Speed Equals Wave Speed',
    sourceBadge: 'NEET / JEE Wave Criterion',
    pyqTag: 'CBQ • Maximum Particle Speed vs. Wave Speed',
    content: `
For a plane transverse harmonic wave $y(x,t) = a\\sin(kx - \\omega t)$ with amplitude $a$, find the exact **wavelength $\\lambda$** at which the **maximum transverse speed of medium particles** equals the **wave propagation speed**. *(Check how max wave slope behaves at this wavelength!)*

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Equate maximum particle speed $v_{p,\\max} = \\omega a$ to wave speed $v = \\dfrac{\\omega}{k}$:</p>
    $$\\omega\\,a = \\frac{\\omega}{k} \\implies k\\,a = 1 \\implies \\left(\\frac{2\\pi}{\\lambda}\\right)a = 1 \\implies \\mathbf{\\lambda = 2\\pi a}$$
    <p>Notice max string slope $(\\partial y/\\partial x)_{\\max} = k\\,a = 1$ ($45^\\circ$ inclination) at this exact limit!</p>
  </div>
</details>
    `,
  },
];
