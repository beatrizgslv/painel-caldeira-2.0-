export function getBoilerSVG() {
    return `
<svg width="100%" height="100%" viewBox="-200 -50 1400 1100" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fire" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stop-color="#FF7B72"/>
        <stop offset="50%" stop-color="#F27D26"/>
        <stop offset="100%" stop-color="#D29922" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="smelt" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#F27D26"/>
        <stop offset="100%" stop-color="#FF7B72"/>
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
        <feDropShadow dx="2" dy="2" stdDeviation="3" flood-color="#000" flood-opacity="0.8"/>
      </filter>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2D333B" stroke-width="0.5"/>
      </pattern>
    </defs>

    <!-- Background Grid -->
    <rect x="-200" y="-50" width="1400" height="1100" fill="url(#grid)"/>

    <!-- CHAMINÉ (Stack) -->
    <path d="M 1060 400 L 1060 -20 L 1110 -20 L 1110 400 Z" fill="#161B22" stroke="#444C56" stroke-width="4"/>
    <path d="M 1050 400 L 1120 400 L 1120 620 L 1050 620 Z" fill="#161B22" stroke="#444C56" stroke-width="4"/>

    <!-- PRECIPITADOR E EXAUSTOR -->
    <path d="M 850 500 L 1050 500 L 1050 620 L 850 620 Z" fill="#21262D" stroke="#444C56" stroke-width="4"/>
    <circle cx="1000" cy="560" r="30" fill="#0D1117" stroke="#444C56" stroke-width="4"/>
    <path d="M 1000 560 L 1020 540" stroke="#8B949E" stroke-width="4"/>
    <path d="M 1000 560 L 980 540" stroke="#8B949E" stroke-width="4"/>
    <path d="M 1000 560 L 1000 590" stroke="#8B949E" stroke-width="4"/>
    <text x="1000" y="610" text-anchor="middle" fill="#8B949E" font-size="10" font-weight="bold">ID FAN</text>

    <!-- PRÉ-AQUECEDOR DE AR (Air Preheater) -->
    <rect x="750" y="550" width="80" height="150" fill="#161B22" stroke="#3FB950" stroke-width="3"/>
    <line x1="750" y1="625" x2="830" y2="625" stroke="#3FB950" stroke-width="2" stroke-dasharray="4 2"/>
    <text x="790" y="720" text-anchor="middle" fill="#3FB950" font-size="10" font-weight="bold">PRÉ-AQUEC. AR</text>

    <!-- CALDEIRA - CORPO PRINCIPAL -->
    <!-- Fornalha (Furnace) -->
    <path d="M 200 800 L 200 200 L 450 200 L 450 800 Z" fill="#0D1117" stroke="#444C56" stroke-width="8"/>
    <!-- Nariz (Bullnose) -->
    <path d="M 450 400 L 350 300 L 450 200 Z" fill="#161B22" stroke="#444C56" stroke-width="4"/>
    <!-- Canal de Convecção (Convection Pass) -->
    <path d="M 450 200 L 800 200 L 800 500 L 600 500 L 600 400 L 450 400 Z" fill="#0D1117" stroke="#444C56" stroke-width="8"/>

    <!-- Fogo (Fire) -->
    <path d="M 210 800 L 210 500 Q 325 350 440 500 L 440 800 Z" fill="url(#fire)" opacity="0.8" filter="url(#glow)"/>
    <path d="M 230 800 L 230 600 Q 325 450 420 600 L 420 800 Z" fill="url(#fire)" opacity="0.9"/>

    <!-- TAMBOR DE VAPOR (Steam Drum) -->
    <circle cx="450" cy="100" r="50" fill="#161B22" stroke="#444C56" stroke-width="8"/>
    <path d="M 400 100 A 50 50 0 0 0 500 100 Z" fill="#58A6FF" opacity="0.4"/>
    <line x1="400" y1="100" x2="500" y2="100" stroke="#58A6FF" stroke-width="2"/>

    <!-- INTERNAL TUBES / BANKS -->
    <!-- Superaquecedores (Superheaters) -->
    <g stroke="#8B949E" stroke-width="8" stroke-linecap="round">
       <line x1="480" y1="160" x2="480" y2="350"/>
       <line x1="510" y1="160" x2="510" y2="380"/>
       <line x1="540" y1="160" x2="540" y2="320"/>
    </g>
    <!-- Banco Gerador (Boiler Bank) -->
    <g stroke="#3FB950" stroke-width="4">
       <line x1="620" y1="260" x2="620" y2="500"/>
       <line x1="640" y1="260" x2="640" y2="500"/>
       <line x1="660" y1="260" x2="660" y2="500"/>
       <line x1="680" y1="260" x2="680" y2="500"/>
    </g>
    <!-- Economizador (Economizer) -->
    <g stroke="#58A6FF" stroke-width="4">
       <line x1="720" y1="260" x2="720" y2="500"/>
       <line x1="750" y1="260" x2="750" y2="500"/>
       <line x1="780" y1="260" x2="780" y2="500"/>
    </g>

    <!-- EQUIPAMENTOS AUXILIARES -->
    <!-- Tanque de Licor (Liquor Tank) -->
    <rect x="-150" y="450" width="80" height="150" fill="#21262D" stroke="#A371F7" stroke-width="4"/>
    <rect x="-150" y="500" width="80" height="100" fill="#A371F7" opacity="0.4"/>
    <text x="-110" y="440" text-anchor="middle" fill="#A371F7" font-size="10" font-weight="bold">TANQUE LICOR</text>

    <!-- Bomba de Licor (Liquor Pump) -->
    <circle cx="-20" cy="580" r="15" fill="#161B22" stroke="#A371F7" stroke-width="3"/>
    <text x="-20" y="584" text-anchor="middle" fill="#8B949E" font-size="10">P</text>

    <!-- Tanque de Dissolução (Dissolving Tank) -->
    <rect x="250" y="900" width="150" height="100" fill="#21262D" stroke="#3FB950" stroke-width="4"/>
    <rect x="250" y="940" width="150" height="60" fill="#3FB950" opacity="0.4"/>
    <text x="325" y="1020" text-anchor="middle" fill="#3FB950" font-size="10" font-weight="bold">TANQUE DE DISSOLUÇÃO</text>
    <circle cx="430" cy="980" r="15" fill="#161B22" stroke="#3FB950" stroke-width="3"/>
    <text x="430" y="984" text-anchor="middle" fill="#8B949E" font-size="10">P</text>

    <!-- Bomba de Água (Feedwater Pump) -->
    <circle cx="850" cy="800" r="20" fill="#161B22" stroke="#58A6FF" stroke-width="4"/>
    <text x="850" y="805" text-anchor="middle" fill="#8B949E" font-size="12">P</text>
    <text x="850" y="840" text-anchor="middle" fill="#58A6FF" font-size="10" font-weight="bold">BOMBA ÁGUA</text>

    <!-- FLUXOS ANIMADOS (Flow Lines) -->
    <!-- Água (Water) -->
    <path d="M 950 800 L 870 800" fill="none" stroke="#58A6FF" stroke-width="6" stroke-dasharray="10 5">
      <animate attributeName="stroke-dashoffset" from="15" to="0" dur="1s" repeatCount="indefinite"/>
    </path>
    <path d="M 830 800 L 765 800 L 765 500" fill="none" stroke="#58A6FF" stroke-width="6" stroke-dasharray="10 5">
      <animate attributeName="stroke-dashoffset" from="15" to="0" dur="1s" repeatCount="indefinite"/>
    </path>
    <path d="M 765 250 L 765 120 L 470 120 L 470 90" fill="none" stroke="#58A6FF" stroke-width="6" stroke-dasharray="10 5">
      <animate attributeName="stroke-dashoffset" from="15" to="0" dur="1s" repeatCount="indefinite"/>
    </path>
    
    <!-- Licor (Liquor) -->
    <path d="M -70 580 L -35 580" fill="none" stroke="#A371F7" stroke-width="6" stroke-dasharray="10 5">
      <animate attributeName="stroke-dashoffset" from="15" to="0" dur="0.8s" repeatCount="indefinite"/>
    </path>
    <path d="M -5 580 L 30 580 L 30 550 L 180 550 C 200 550, 220 570, 230 600" fill="none" stroke="#A371F7" stroke-width="6" stroke-dasharray="10 5">
      <animate attributeName="stroke-dashoffset" from="15" to="0" dur="0.8s" repeatCount="indefinite"/>
    </path>

    <!-- Smelt (Smelt) -->
    <path d="M 325 800 L 325 900" fill="none" stroke="url(#smelt)" stroke-width="12" stroke-dasharray="20 10">
      <animate attributeName="stroke-dashoffset" from="30" to="0" dur="1.5s" repeatCount="indefinite"/>
    </path>

    <!-- Vapor (Steam) -->
    <path d="M 390 90 L 390 120 L 510 120 L 510 160" fill="none" stroke="#E6EDF3" stroke-width="6" stroke-dasharray="10 5">
      <animate attributeName="stroke-dashoffset" from="15" to="0" dur="1s" repeatCount="indefinite"/>
    </path>
    <path d="M 540 160 L 540 50 L 950 50" fill="none" stroke="#E6EDF3" stroke-width="8" stroke-dasharray="15 8">
      <animate attributeName="stroke-dashoffset" from="23" to="0" dur="0.8s" repeatCount="indefinite"/>
    </path>
    
    <!-- Gases (Flue Gas) -->
    <path d="M 325 400 C 325 250, 480 200, 580 200 C 650 200, 650 250, 650 500 L 765 500 C 765 480, 850 480, 850 530 L 1050 530 L 1085 530 L 1085 -20" fill="none" stroke="#8B949E" stroke-width="20" stroke-dasharray="30 15" opacity="0.4">
      <animate attributeName="stroke-dashoffset" from="45" to="0" dur="2s" repeatCount="indefinite"/>
    </path>

    <!-- ENTRADAS DE AR (Air Inputs) -->
    <g stroke="#3FB950" stroke-width="6">
      <path d="M 120 730 L 190 730" />
      <path d="M 530 730 L 460 730" />
      <path d="M 120 660 L 190 660" />
      <path d="M 530 660 L 460 660" />
      <path d="M 120 480 L 190 480" />
      <path d="M 530 480 L 460 480" />
    </g>

    <g font-family="sans-serif" font-size="10" fill="#8B949E" font-weight="bold">
       <text x="110" y="735" text-anchor="end">AR PRIMÁRIO</text>
       <text x="110" y="665" text-anchor="end">AR SECUNDÁRIO</text>
       <text x="110" y="485" text-anchor="end">AR TERCIÁRIO</text>
       <text x="540" y="735" text-anchor="start">AR PRIMÁRIO</text>
       <text x="540" y="665" text-anchor="start">AR SECUNDÁRIO</text>
       <text x="540" y="485" text-anchor="start">AR TERCIÁRIO</text>
       
       <text x="960" y="40" text-anchor="start" fill="#E6EDF3">VAPOR ALTA PRESSÃO</text>
       <text x="960" y="790" text-anchor="start" fill="#58A6FF">ÁGUA ALIMENTAÇÃO</text>
       <text x="925" y="520" text-anchor="middle">PRECIPITADOR</text>
       <text x="1085" y="100" text-anchor="middle" transform="rotate(-90 1085 100)">CHAMINÉ</text>
    </g>

    <!-- PAINEIS DE SENSORES (Sensor Panels) -->
    
    <!-- SENSOR: Nível e Pressão Tambor -->
    <g transform="translate(360, -20)" filter="url(#shadow)">
       <rect width="180" height="60" rx="4" fill="#161B22" stroke="#2D333B" stroke-width="2"/>
       <circle cx="10" cy="10" r="4" id="svgi-drum" fill="#3FB950"/>
       <text x="20" y="14" fill="#8B949E" font-size="10" font-weight="bold">NÍVEL TAMBOR</text>
       <text x="10" y="35" fill="#58A6FF" font-family="monospace" font-size="14" font-weight="bold" id="svgt-drum">0 mm</text>
       
       <circle cx="100" cy="10" r="4" id="svgi-drum-press" fill="#3FB950"/>
       <text x="110" y="14" fill="#8B949E" font-size="10" font-weight="bold">PRESSÃO</text>
       <text x="100" y="35" fill="#E6EDF3" font-family="monospace" font-size="14" font-weight="bold" id="svgt-drum-press">105 bar</text>
    </g>

    <!-- SENSOR: Vapor Saída -->
    <g transform="translate(680, 0)" filter="url(#shadow)">
       <rect width="180" height="60" rx="4" fill="#161B22" stroke="#2D333B" stroke-width="2"/>
       <circle cx="10" cy="10" r="4" id="svgi-vapor" fill="#3FB950"/>
       <text x="20" y="14" fill="#8B949E" font-size="10" font-weight="bold">VAZÃO VAPOR</text>
       <text x="10" y="35" fill="#E6EDF3" font-family="monospace" font-size="14" font-weight="bold" id="svgt-vapor">250 t/h</text>
       
       <circle cx="100" cy="10" r="4" id="svgi-vapor-press" fill="#3FB950"/>
       <text x="110" y="14" fill="#8B949E" font-size="10" font-weight="bold">PRESSÃO</text>
       <text x="100" y="35" fill="#E6EDF3" font-family="monospace" font-size="14" font-weight="bold" id="svgt-vapor-press">100 bar</text>
    </g>

    <!-- SENSOR: Água Alimentação -->
    <g transform="translate(800, 850)" filter="url(#shadow)">
       <rect width="180" height="60" rx="4" fill="#161B22" stroke="#2D333B" stroke-width="2"/>
       <circle cx="10" cy="10" r="4" id="svgi-fw-flow" fill="#3FB950"/>
       <text x="20" y="14" fill="#8B949E" font-size="10" font-weight="bold">VAZÃO ÁGUA</text>
       <text x="10" y="35" fill="#58A6FF" font-family="monospace" font-size="14" font-weight="bold" id="svgt-fw-flow">260 t/h</text>
       
       <circle cx="100" cy="10" r="4" id="svgi-fw-temp" fill="#3FB950"/>
       <text x="110" y="14" fill="#8B949E" font-size="10" font-weight="bold">TEMP.</text>
       <text x="100" y="35" fill="#58A6FF" font-family="monospace" font-size="14" font-weight="bold" id="svgt-fw-temp">150 °C</text>
    </g>

    <!-- SENSOR: Fornalha -->
    <g transform="translate(240, 250)" filter="url(#shadow)">
       <rect width="120" height="40" rx="4" fill="#161B22" stroke="#2D333B" stroke-width="2"/>
       <circle cx="10" cy="10" r="4" id="svgi-furnace" fill="#3FB950"/>
       <text x="20" y="14" fill="#8B949E" font-size="10" font-weight="bold">TEMP FORNALHA</text>
       <text x="60" y="32" text-anchor="middle" fill="#FF7B72" font-family="monospace" font-size="16" font-weight="bold" id="svgt-furnace">1200 °C</text>
    </g>

    <!-- SENSOR: Leito -->
    <g transform="translate(240, 740)" filter="url(#shadow)">
       <rect width="120" height="40" rx="4" fill="#161B22" stroke="#2D333B" stroke-width="2"/>
       <circle cx="10" cy="10" r="4" id="svgi-bed" fill="#3FB950"/>
       <text x="20" y="14" fill="#8B949E" font-size="10" font-weight="bold">TEMP LEITO</text>
       <text x="60" y="32" text-anchor="middle" fill="#D29922" font-family="monospace" font-size="16" font-weight="bold" id="svgt-bed">1050 °C</text>
    </g>

    <!-- SENSOR: Smelt -->
    <g transform="translate(420, 880)" filter="url(#shadow)">
       <rect width="130" height="40" rx="4" fill="#161B22" stroke="#2D333B" stroke-width="2"/>
       <circle cx="10" cy="10" r="4" id="svgi-smelt" fill="#3FB950"/>
       <text x="20" y="14" fill="#8B949E" font-size="10" font-weight="bold">PRODUÇÃO SMELT</text>
       <text x="65" y="32" text-anchor="middle" fill="#F27D26" font-family="monospace" font-size="14" font-weight="bold" id="svgt-smelt">65.0 t/h</text>
    </g>

    <!-- SENSOR: Convecção e Economizador -->
    <g transform="translate(680, 150)" filter="url(#shadow)">
       <rect width="180" height="60" rx="4" fill="#161B22" stroke="#2D333B" stroke-width="2"/>
       <circle cx="10" cy="10" r="4" id="svgi-conv" fill="#3FB950"/>
       <text x="20" y="14" fill="#8B949E" font-size="10" font-weight="bold">TEMP CONVEC</text>
       <text x="10" y="35" fill="#F27D26" font-family="monospace" font-size="14" font-weight="bold" id="svgt-conv">600 °C</text>
       
       <circle cx="100" cy="10" r="4" id="svgi-eco-temp" fill="#3FB950"/>
       <text x="110" y="14" fill="#8B949E" font-size="10" font-weight="bold">TEMP ECO.</text>
       <text x="100" y="35" fill="#F27D26" font-family="monospace" font-size="14" font-weight="bold" id="svgt-eco-temp">350 °C</text>
    </g>

    <!-- SENSOR: Gases e Chaminé -->
    <g transform="translate(860, 360)" filter="url(#shadow)">
       <rect width="180" height="100" rx="4" fill="#161B22" stroke="#2D333B" stroke-width="2"/>
       
       <!-- Gases Temp & Chaminé -->
       <circle cx="10" cy="10" r="4" id="svgi-gas-temp" fill="#3FB950"/>
       <text x="20" y="14" fill="#8B949E" font-size="10" font-weight="bold">GASES ID FAN</text>
       <text x="10" y="35" fill="#E6EDF3" font-family="monospace" font-size="14" font-weight="bold" id="svgt-gas-temp">180 °C</text>
       
       <circle cx="100" cy="10" r="4" id="svgi-stack-temp" fill="#3FB950"/>
       <text x="110" y="14" fill="#8B949E" font-size="10" font-weight="bold">CHAMINÉ</text>
       <text x="100" y="35" fill="#E6EDF3" font-family="monospace" font-size="14" font-weight="bold" id="svgt-stack-temp">160 °C</text>
       
       <line x1="10" y1="45" x2="170" y2="45" stroke="#30363D" stroke-width="1"/>
       
       <!-- O2, CO, TRS -->
       <text x="10" y="60" fill="#8B949E" font-size="10">O₂:</text>
       <text x="30" y="60" fill="#E6EDF3" font-family="monospace" font-size="12" font-weight="bold" id="svgt-o2">2.5%</text>
       
       <text x="70" y="60" fill="#8B949E" font-size="10">CO:</text>
       <text x="90" y="60" fill="#E6EDF3" font-family="monospace" font-size="12" font-weight="bold" id="svgt-co">150ppm</text>
       
       <text x="10" y="80" fill="#8B949E" font-size="10">TRS:</text>
       <text x="35" y="80" fill="#E6EDF3" font-family="monospace" font-size="12" font-weight="bold" id="svgt-trs">2.0ppm</text>
       
       <circle cx="150" cy="70" r="6" id="svgi-o2" fill="#3FB950"/>
    </g>

</svg>
  `;
}
