import { kpis, updateSimulation, alarms, equipments, setScenario, diagnostics, healthIndexes, currentScenario } from './simulation.js';
import { getBoilerSVG } from './boiler-svg.js';
function getSeverityColor(status) {
    if (status === 'critical')
        return 'text-[#FF7B72]'; // Red
    if (status === 'warning')
        return 'text-[#D29922]'; // Yellow
    if (status === 'info')
        return 'text-[#58A6FF]'; // Blue
    return 'text-[#3FB950]'; // Green
}
function getSeverityBg(status) {
    if (status === 'critical')
        return 'bg-red-900/10 border-red-900/50';
    if (status === 'warning')
        return 'bg-yellow-900/10 border-yellow-900/50';
    return 'bg-[#161B22] border-[#30363D]';
}
function getTrendIcon(trend) {
    if (trend === 'up')
        return '↑';
    if (trend === 'down')
        return '↓';
    return '→';
}
function renderKPICard(kpi) {
    return `
    <div id="kpi-${kpi.id}" class="p-3 border flex flex-col transition-colors duration-300 ${getSeverityBg(kpi.status)} rounded-sm shadow-sm h-full">
      <div class="flex justify-between items-center mb-1">
        <div class="text-[10px] text-[#8B949E] tracking-widest uppercase font-bold truncate pr-2">${kpi.name}</div>
      </div>
      <div class="flex items-end justify-between mt-1">
        <div class="flex items-baseline">
          <span class="text-xl md:text-2xl font-bold text-white tracking-tight" id="val-${kpi.id}">${kpi.format(kpi.value)}</span>
          <span class="text-[10px] text-[#8B949E] font-mono ml-1">${kpi.unit}</span>
        </div>
        <div class="font-mono text-xs ${getSeverityColor(kpi.status)}" id="trend-${kpi.id}">
           ${getTrendIcon(kpi.trend)}
        </div>
      </div>
    </div>
  `;
}
function renderMiniKPICard(kpi) {
    return `
    <div id="mkpi-${kpi.id}" class="p-2 border flex flex-col transition-colors duration-300 ${getSeverityBg(kpi.status)} rounded-sm h-full">
      <div class="text-[9px] text-[#8B949E] tracking-widest uppercase font-bold truncate mb-1">${kpi.name}</div>
      <div class="flex items-baseline">
        <span class="text-lg font-bold text-white tracking-tight" id="mval-${kpi.id}">${kpi.format(kpi.value)}</span>
        <span class="text-[9px] text-[#8B949E] font-mono ml-1">${kpi.unit}</span>
      </div>
    </div>
  `;
}
function renderEquipmentRow(eq) {
    let color = 'text-[#8B949E]';
    let dotColor = 'bg-[#8B949E]';
    let label = 'Desconhecido';
    if (eq.state === 'running') {
        color = 'text-[#3FB950]';
        dotColor = 'bg-[#3FB950]';
        label = 'Operando';
    }
    else if (eq.state === 'warning') {
        color = 'text-[#D29922]';
        dotColor = 'bg-[#D29922]';
        label = 'Atenção';
    }
    else if (eq.state === 'stopped') {
        color = 'text-[#8B949E]';
        dotColor = 'bg-[#8B949E]';
        label = 'Parado';
    }
    else if (eq.state === 'failed') {
        color = 'text-[#FF7B72]';
        dotColor = 'bg-[#FF7B72]';
        label = 'Falha';
    }
    return `
    <div class="flex items-center justify-between p-2 border-b border-[#30363D] bg-[#161B22] hover:bg-[#21262D] transition-colors">
      <div class="text-[10px] font-bold text-[#C9D1D9] uppercase">${eq.name}</div>
      <div class="flex items-center gap-2">
        <div class="w-1.5 h-1.5 rounded-full ${dotColor} ${eq.state === 'running' || eq.state === 'warning' ? 'animate-pulse' : ''}"></div>
        <div class="text-[9px] font-mono ${color} uppercase w-14 text-right">${label}</div>
      </div>
    </div>
  `;
}
function setupTabs() {
    const btns = document.querySelectorAll('.tab-btn');
    const panes = document.querySelectorAll('.tab-pane');
    btns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = e.currentTarget;
            const tabId = target.getAttribute('data-tab');
            btns.forEach(b => {
                b.classList.remove('active', 'border-[#58A6FF]', 'text-[#E6EDF3]');
                b.classList.add('border-transparent', 'text-[#8B949E]');
            });
            target.classList.remove('border-transparent', 'text-[#8B949E]');
            target.classList.add('active', 'border-[#58A6FF]', 'text-[#E6EDF3]');
            panes.forEach(p => p.classList.remove('active'));
            const pane = document.getElementById(tabId);
            if (pane)
                pane.classList.add('active');
        });
    });
}
const groups = [
    { name: 'Licor & Smelt', keys: ['liquor_flow', 'solids', 'liquor_cons', 'smelt_prod'] },
    { name: 'Vapor', keys: ['vapor_prod', 'vapor_press', 'vapor_temp'] },
    { name: 'Água', keys: ['feedwater_flow', 'feedwater_temp', 'feedwater_press', 'drum_level', 'drum_press'] },
    { name: 'Ar de Combustão', keys: ['air_pri', 'air_sec', 'air_ter', 'excess_air'] },
    { name: 'Gases', keys: ['gas_temp', 'eco_temp', 'stack_temp'] },
    { name: 'Performance & Eficiência', keys: ['efficiency', 'comb_eff', 'temp_furnace', 'temp_bed'] }
];
const envKeys = ['o2', 'co', 'trs', 'gas_temp', 'stack_temp'];
const topKpiKeys = ['vapor_prod', 'vapor_press', 'drum_level', 'temp_furnace', 'o2', 'comb_eff'];
const engMassKeys = {
    inputs: ['liquor_flow', 'solids', 'liquor_water', 'air_pri', 'air_sec', 'air_ter', 'air_total', 'feedwater_flow'],
    outputs: ['vapor_prod', 'smelt_prod', 'gas_flow', 'ash_flow', 'pm_flow'],
    calculated: ['mass_balance_closure', 'mass_error', 'air_liquor_ratio', 'vapor_liquor_ratio', 'spec_liquor_cons']
};
const engEnergyKeys = {
    inputs: ['energy_liquor', 'energy_air', 'energy_fw'],
    outputs: ['energy_vapor', 'loss_gas', 'loss_rad', 'loss_incomb'],
    calculated: ['thermal_eff', 'boiler_eff', 'heat_recovered', 'heat_lost', 'energy_balance_closure', 'energy_error', 'spec_energy_cons']
};
export function initUI() {
    setupTabs();
    const diagramContainer = document.getElementById('boiler-diagram-container');
    if (diagramContainer) {
        diagramContainer.innerHTML = getBoilerSVG();
    }
    // Mini diagram for overview (just scale it, but replace IDs to avoid conflict)
    const overviewDiagram = document.getElementById('overview-diagram-container');
    if (overviewDiagram) {
        const rawSvg = getBoilerSVG();
        overviewDiagram.innerHTML = rawSvg
            .replace(/id="(.*?)"/g, 'id="ov-$1"')
            .replace(/url\\(#(.*?)\\)/g, 'url(#ov-$1)');
    }
    // Populate KPIs
    const kpiGroupsContainer = document.getElementById('kpi-groups-container');
    if (kpiGroupsContainer) {
        groups.forEach(g => {
            let html = `<div class="bg-[#161B22] border border-[#2D333B] p-4 rounded-lg shadow-sm">
                    <h3 class="text-xs font-bold text-white tracking-widest uppercase mb-3 border-b border-[#30363D] pb-1">${g.name}</h3>
                    <div class="grid grid-cols-2 gap-3">`;
            g.keys.forEach(k => {
                if (kpis[k])
                    html += renderKPICard(kpis[k]);
            });
            html += `</div></div>`;
            kpiGroupsContainer.innerHTML += html;
        });
    }
    const envKpisContainer = document.getElementById('env-kpis-container');
    if (envKpisContainer) {
        envKeys.forEach(k => {
            if (kpis[k])
                envKpisContainer.innerHTML += renderKPICard(kpis[k]);
        });
    }
    const topKpisContainer = document.getElementById('overview-kpis-top');
    if (topKpisContainer) {
        topKpiKeys.forEach(k => {
            if (kpis[k])
                topKpisContainer.innerHTML += renderMiniKPICard(kpis[k]);
        });
    }
    // Populate Engineering KPIs
    const populateSection = (id, keys) => {
        const el = document.getElementById(id);
        if (el)
            keys.forEach(k => { if (kpis[k])
                el.innerHTML += renderMiniKPICard(kpis[k]); });
    };
    populateSection('eng-mass-in', engMassKeys.inputs);
    populateSection('eng-mass-out', engMassKeys.outputs);
    populateSection('eng-mass-calc', engMassKeys.calculated);
    populateSection('eng-energy-in', engEnergyKeys.inputs);
    populateSection('eng-energy-out', engEnergyKeys.outputs);
    populateSection('eng-energy-calc', engEnergyKeys.calculated);
    // Scenario Buttons Setup
    const scenarioBtns = document.querySelectorAll('#scenario-buttons button');
    scenarioBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = e.currentTarget;
            setScenario(target.getAttribute('data-scenario'));
            scenarioBtns.forEach(b => {
                b.classList.remove('bg-[#2D333B]', 'text-white', 'border-[#58A6FF]', 'ring-1', 'ring-[#58A6FF]');
            });
            target.classList.add('bg-[#2D333B]', 'text-white', 'border-[#58A6FF]', 'ring-1', 'ring-[#58A6FF]');
        });
    });
    // set initial active
    const initialBtn = document.querySelector(`[data-scenario="normal"]`);
    if (initialBtn)
        initialBtn.classList.add('bg-[#2D333B]', 'text-white', 'border-[#58A6FF]', 'ring-1', 'ring-[#58A6FF]');
    // Report Modal Setup
    const btnReport = document.getElementById('btn-generate-report');
    const modalReport = document.getElementById('report-modal');
    const btnCloseReport = document.getElementById('btn-close-report');
    const btnPrint = document.getElementById('btn-print-report');
    if (btnReport && modalReport && btnCloseReport) {
        btnReport.addEventListener('click', () => {
            generateReportContent();
            modalReport.classList.remove('hidden');
        });
        btnCloseReport.addEventListener('click', () => {
            modalReport.classList.add('hidden');
        });
    }
    if (btnPrint) {
        btnPrint.addEventListener('click', () => {
            const content = document.getElementById('report-content');
            if (content) {
                const printWindow = window.open('', '_blank');
                if (printWindow) {
                    printWindow.document.write(`
            <html>
              <head>
                <title>Relatório Operacional - Caldeira de Recuperação</title>
                <style>
                  body { font-family: system-ui, -apple-system, sans-serif; padding: 20px; line-height: 1.5; color: #000; }
                  h1, h2, h3 { color: #1a1a1a; }
                  .section { margin-bottom: 20px; padding-bottom: 15px; border-bottom: 1px solid #ddd; }
                  table { width: 100%; border-collapse: collapse; margin-top: 10px; }
                  th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                  th { background-color: #f5f5f5; }
                  .critical { color: #d32f2f; font-weight: bold; }
                  .warning { color: #f57c00; font-weight: bold; }
                  .normal { color: #388e3c; }
                </style>
              </head>
              <body>
                <h1>Relatório Operacional - Caldeira de Recuperação</h1>
                <p>Data de Geração: ${new Date().toLocaleString('pt-BR')}</p>
                ${content.innerHTML}
              </body>
            </html>
          `);
                    printWindow.document.close();
                    printWindow.print();
                }
            }
        });
    }
    setInterval(tick, 1000);
    setInterval(updateClock, 1000);
    updateClock();
}
function updateClock() {
    const dt = document.getElementById('sys-datetime');
    const dtMob = document.getElementById('sys-datetime-mobile');
    const str = new Date().toLocaleString('pt-BR');
    if (dt)
        dt.innerText = str;
    if (dtMob)
        dtMob.innerText = str;
}
function drawSVGChart(containerId, history, min, max, color) {
    const container = document.getElementById(containerId);
    if (!container)
        return;
    const w = container.clientWidth || 200;
    const h = container.clientHeight || 100;
    const pts = history.map((val, i) => {
        const x = (i / (history.length - 1)) * w;
        const normalized = Math.max(0, Math.min(1, (val - min) / (max - min)));
        const y = h - (normalized * h);
        return `${x},${y}`;
    }).join(' ');
    container.innerHTML = `
    <svg width="100%" height="100%" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
      <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>
  `;
}
function updateSVGIndicator(id, status, prefix = '') {
    const el = document.getElementById(`${prefix}svgi-${id}`);
    if (!el)
        return;
    if (status === 'critical')
        el.setAttribute('fill', '#FF7B72');
    else if (status === 'warning')
        el.setAttribute('fill', '#D29922');
    else
        el.setAttribute('fill', '#3FB950');
}
function updateSVGText(id, text, prefix = '') {
    const el = document.getElementById(`${prefix}svgt-${id}`);
    if (el)
        el.textContent = text;
}
function renderAlarmRow(a) {
    const color = a.severity === 'critical' ? 'text-[#FF7B72]' : a.severity === 'warning' ? 'text-[#D29922]' : 'text-[#58A6FF]';
    const bg = a.active
        ? (a.severity === 'critical' ? 'bg-red-900/10' : a.severity === 'warning' ? 'bg-yellow-900/10' : 'bg-[#161B22]')
        : 'bg-transparent text-[#8B949E]';
    const time = a.timestamp.toLocaleTimeString('pt-BR');
    return `
    <div class="p-2 border-b border-[#30363D] ${bg} transition-colors hover:bg-[#21262D]">
      <div class="flex justify-between ${a.active ? color : 'text-[#8B949E]'} font-bold mb-1 items-center">
         <div class="flex items-center gap-2">
           <span class="text-[9px] px-1 py-0.5 border border-current rounded uppercase opacity-80">${a.category}</span>
           <span>${a.active ? a.severity.toUpperCase() : 'CLEARED'}</span>
         </div>
         <span class="font-mono text-[10px] opacity-80">${time}</span>
      </div>
      <div class="${a.active ? 'text-white' : 'text-[#8B949E]'} truncate text-xs">${a.message}</div>
    </div>
  `;
}
function tick() {
    updateSimulation();
    updateDiagnosticsUI();
    // Update KPI DOMs dynamically
    Object.values(kpis).forEach(kpi => {
        // Normal Cards
        const valEl = document.getElementById(`val-${kpi.id}`);
        const trendEl = document.getElementById(`trend-${kpi.id}`);
        const cardEl = document.getElementById(`kpi-${kpi.id}`);
        if (valEl)
            valEl.innerText = kpi.format(kpi.value);
        if (trendEl) {
            trendEl.innerText = getTrendIcon(kpi.trend);
            trendEl.className = `font-mono text-xs ${getSeverityColor(kpi.status)}`;
        }
        if (cardEl) {
            cardEl.className = `p-3 border flex flex-col transition-colors duration-300 ${getSeverityBg(kpi.status)} rounded-sm shadow-sm h-full`;
        }
        // Mini Cards
        const mValEl = document.getElementById(`mval-${kpi.id}`);
        const mCardEl = document.getElementById(`mkpi-${kpi.id}`);
        if (mValEl)
            mValEl.innerText = kpi.format(kpi.value);
        if (mCardEl) {
            mCardEl.className = `p-2 border flex flex-col transition-colors duration-300 ${getSeverityBg(kpi.status)} rounded-sm h-full`;
        }
    });
    // Equipments update
    const eqList = document.getElementById('equipments-list');
    if (eqList) {
        eqList.innerHTML = equipments.map(e => renderEquipmentRow(e)).join('');
    }
    // Determine global status
    let hasCritical = false;
    let hasWarning = false;
    Object.values(kpis).forEach(kpi => {
        if (kpi.status === 'critical')
            hasCritical = true;
        else if (kpi.status === 'warning')
            hasWarning = true;
    });
    const simStatusInd = document.getElementById('sim-status-indicator');
    const simStatusText = document.getElementById('global-status-text');
    const simStatusTitle = document.getElementById('global-status-title');
    if (simStatusInd && simStatusText && simStatusTitle) {
        if (hasCritical) {
            simStatusInd.className = 'w-2 h-2 rounded-full bg-[#FF7B72] animate-pulse';
            simStatusText.className = 'text-[11px] font-bold text-[#FF7B72]';
            simStatusText.innerText = 'CRÍTICO';
            simStatusTitle.className = 'text-[9px] text-[#FF7B72] uppercase font-bold';
        }
        else if (hasWarning) {
            simStatusInd.className = 'w-2 h-2 rounded-full bg-[#D29922] animate-pulse';
            simStatusText.className = 'text-[11px] font-bold text-[#D29922]';
            simStatusText.innerText = 'ATENÇÃO';
            simStatusTitle.className = 'text-[9px] text-[#D29922] uppercase font-bold';
        }
        else {
            simStatusInd.className = 'w-2 h-2 rounded-full bg-[#3FB950] animate-pulse';
            simStatusText.className = 'text-[11px] font-bold text-white';
            simStatusText.innerText = 'OPERACIONAL';
            simStatusTitle.className = 'text-[9px] text-[#3FB950] uppercase font-bold';
        }
    }
    // Update Alarms
    const ovAlarmsList = document.getElementById('overview-alarms-list');
    const fullAlarmsList = document.getElementById('full-alarms-list');
    const alarmsCount = document.getElementById('alarm-count-badge');
    const activeAlarms = alarms.filter(a => a.active);
    if (alarmsCount)
        alarmsCount.innerText = `${activeAlarms.length} ATIVOS`;
    if (ovAlarmsList) {
        ovAlarmsList.innerHTML = alarms.slice(0, 8).map(a => renderAlarmRow(a)).join('');
    }
    if (fullAlarmsList) {
        fullAlarmsList.innerHTML = alarms.map(a => renderAlarmRow(a)).join('');
    }
    // Draw Charts
    drawSVGChart('chart-vapor', kpis.vapor_prod.history, 0, 300, '#58A6FF'); // blue
    drawSVGChart('chart-temp', kpis.temp_bed.history, 800, 1200, '#F27D26'); // orange
    drawSVGChart('chart-o2', kpis.o2.history, 0, 5, '#D29922'); // yellow
    drawSVGChart('chart-liquor', kpis.liquor_flow.history, 0, 200, '#A371F7'); // purple
    drawSVGChart('chart-drum', kpis.drum_level.history, -150, 150, '#3FB950'); // green
    // Eng Charts
    drawSVGChart('chart-mass-closure', kpis.mass_balance_closure.history, 95, 105, '#58A6FF');
    drawSVGChart('chart-thermal-eff', kpis.thermal_eff.history, 75, 95, '#FF7B72');
    // Update Diagram texts (Main)
    updateDiagramValues('');
    // Update Diagram texts (Overview)
    updateDiagramValues('ov-');
    // Update Overview floating badges
    const ovDrumLvl = document.getElementById('ov-badge-drum-level');
    if (ovDrumLvl) {
        ovDrumLvl.innerText = kpis.drum_level.format(kpis.drum_level.value);
        ovDrumLvl.className = `text-xs font-bold ${getSeverityColor(kpis.drum_level.status)}`;
    }
    const ovDrumPress = document.getElementById('ov-badge-drum-press');
    if (ovDrumPress) {
        ovDrumPress.innerText = kpis.drum_press.format(kpis.drum_press.value);
        ovDrumPress.className = `text-xs font-bold ${getSeverityColor(kpis.drum_press.status)}`;
    }
    const ovGasTemp = document.getElementById('ov-badge-gas-temp');
    if (ovGasTemp) {
        ovGasTemp.innerText = kpis.gas_temp.format(kpis.gas_temp.value);
        ovGasTemp.className = `text-xs font-bold ${getSeverityColor(kpis.gas_temp.status)}`;
    }
    const ovO2 = document.getElementById('ov-badge-o2');
    if (ovO2) {
        ovO2.innerText = kpis.o2.format(kpis.o2.value);
        ovO2.className = `text-xs font-bold ${getSeverityColor(kpis.o2.status)}`;
    }
    const ovLiquor = document.getElementById('ov-badge-liquor');
    if (ovLiquor) {
        ovLiquor.innerText = kpis.liquor_flow.format(kpis.liquor_flow.value);
        ovLiquor.className = `text-xs font-bold ${getSeverityColor(kpis.liquor_flow.status)}`;
    }
    const ovSmelt = document.getElementById('ov-badge-smelt');
    if (ovSmelt) {
        ovSmelt.innerText = kpis.smelt_prod.format(kpis.smelt_prod.value);
        ovSmelt.className = `text-xs font-bold ${getSeverityColor(kpis.smelt_prod.status)}`;
    }
    const ovBed = document.getElementById('ov-badge-bed');
    if (ovBed) {
        ovBed.innerText = kpis.temp_bed.format(kpis.temp_bed.value);
        ovBed.className = `text-xs font-bold ${getSeverityColor(kpis.temp_bed.status)}`;
    }
}
function updateDiagramValues(prefix) {
    updateSVGText('vapor', kpis.vapor_prod.format(kpis.vapor_prod.value) + ' t/h', prefix);
    updateSVGText('vapor-press', kpis.vapor_press.format(kpis.vapor_press.value) + ' bar', prefix);
    updateSVGText('drum', kpis.drum_level.format(kpis.drum_level.value) + ' mm', prefix);
    updateSVGText('furnace', kpis.temp_furnace.format(kpis.temp_furnace.value) + ' °C', prefix);
    updateSVGText('bed', kpis.temp_bed.format(kpis.temp_bed.value) + ' °C', prefix);
    updateSVGText('conv', kpis.temp_conv.format(kpis.temp_conv.value) + ' °C', prefix);
    updateSVGText('o2', kpis.o2.format(kpis.o2.value) + ' %', prefix);
    updateSVGText('co', kpis.co.format(kpis.co.value) + ' ppm', prefix);
    updateSVGText('trs', kpis.trs.format(kpis.trs.value) + ' ppm', prefix);
    updateSVGText('fw-flow', kpis.feedwater_flow.format(kpis.feedwater_flow.value) + ' t/h', prefix);
    updateSVGText('fw-temp', kpis.feedwater_temp.format(kpis.feedwater_temp.value) + ' °C', prefix);
    updateSVGText('drum-press', kpis.drum_press.format(kpis.drum_press.value) + ' bar', prefix);
    updateSVGText('gas-temp', kpis.gas_temp.format(kpis.gas_temp.value) + ' °C', prefix);
    updateSVGText('eco-temp', kpis.eco_temp.format(kpis.eco_temp.value) + ' °C', prefix);
    updateSVGText('stack-temp', kpis.stack_temp.format(kpis.stack_temp.value) + ' °C', prefix);
    updateSVGText('smelt', kpis.smelt_prod.format(kpis.smelt_prod.value) + ' t/h', prefix);
    updateSVGIndicator('vapor', kpis.vapor_prod.status, prefix);
    updateSVGIndicator('vapor-press', kpis.vapor_press.status, prefix);
    updateSVGIndicator('drum', kpis.drum_level.status, prefix);
    updateSVGIndicator('furnace', kpis.temp_furnace.status, prefix);
    updateSVGIndicator('bed', kpis.temp_bed.status, prefix);
    updateSVGIndicator('conv', kpis.temp_conv.status, prefix);
    updateSVGIndicator('o2', kpis.o2.status, prefix);
    updateSVGIndicator('co', kpis.co.status, prefix);
    updateSVGIndicator('trs', kpis.trs.status, prefix);
    updateSVGIndicator('fw-flow', kpis.feedwater_flow.status, prefix);
    updateSVGIndicator('fw-temp', kpis.feedwater_temp.status, prefix);
    updateSVGIndicator('drum-press', kpis.drum_press.status, prefix);
    updateSVGIndicator('gas-temp', kpis.gas_temp.status, prefix);
    updateSVGIndicator('eco-temp', kpis.eco_temp.status, prefix);
    updateSVGIndicator('stack-temp', kpis.stack_temp.status, prefix);
    updateSVGIndicator('smelt', kpis.smelt_prod.status, prefix);
}
function renderDiagnostic(diag) {
    const isCrit = diag.severity === 'critical';
    const color = isCrit ? 'text-[#FF7B72]' : 'text-[#D29922]';
    const border = isCrit ? 'border-[#FF7B72]/30' : 'border-[#D29922]/30';
    const bg = isCrit ? 'bg-[#FF7B72]/10' : 'bg-[#D29922]/10';
    return `
    <div class="p-3 border rounded ${border} ${bg}">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs font-bold ${color}">${diag.issue}</span>
        <span class="text-[9px] uppercase px-1.5 py-0.5 rounded border border-current ${color}">${diag.severity}</span>
      </div>
      <div class="flex flex-col gap-1 text-[10px] text-[#C9D1D9]">
        <p><strong class="text-[#8B949E]">Causa:</strong> ${diag.cause}</p>
        <p><strong class="text-[#8B949E]">Impacto:</strong> ${diag.impact}</p>
        <p><strong class="text-[#8B949E]">Recomendação:</strong> ${diag.recommendation}</p>
      </div>
    </div>
  `;
}
function updateDiagnosticsUI() {
    const diagList = document.getElementById('diag-list');
    const diagCount = document.getElementById('diag-count');
    if (diagList && diagCount) {
        if (diagnostics.length === 0) {
            diagList.innerHTML = `<div class="p-4 text-center text-xs text-[#8B949E] italic border border-dashed border-[#30363D] rounded">Nenhum desvio identificado no momento. Processo operando dentro da normalidade.</div>`;
            diagCount.innerText = '0 encontrados';
        }
        else {
            diagList.innerHTML = diagnostics.map(renderDiagnostic).join('');
            diagCount.innerText = `${diagnostics.length} encontrado${diagnostics.length > 1 ? 's' : ''}`;
        }
    }
    const indexes = document.getElementById('diag-health-indexes');
    if (indexes) {
        const renderIndex = (name, value) => {
            let c = '#3FB950';
            if (value < 85)
                c = '#FF7B72';
            else if (value < 95)
                c = '#D29922';
            return `
        <div class="flex flex-col gap-1">
          <div class="flex justify-between text-[10px] font-bold uppercase tracking-wider">
            <span class="text-[#C9D1D9]">${name}</span>
            <span style="color: ${c}">${value.toFixed(0)}%</span>
          </div>
          <div class="w-full bg-[#21262D] rounded-full h-1.5 overflow-hidden">
            <div class="h-full rounded-full transition-all duration-500" style="width: ${Math.min(100, Math.max(0, value))}%; background-color: ${c}"></div>
          </div>
        </div>
      `;
        };
        indexes.innerHTML = `
      ${renderIndex('Eficiência Global', healthIndexes.global)}
      ${renderIndex('Combustão', healthIndexes.combustion)}
      ${renderIndex('Sistema de Ar', healthIndexes.air)}
      ${renderIndex('Sistema de Água', healthIndexes.water)}
      ${renderIndex('Sistema de Vapor', healthIndexes.vapor)}
    `;
    }
    const exec = document.getElementById('diag-exec-summary');
    if (exec) {
        let globalStatus = 'Normal';
        let globalColor = 'text-[#3FB950]';
        if (diagnostics.some(d => d.severity === 'critical')) {
            globalStatus = 'Crítico';
            globalColor = 'text-[#FF7B72]';
        }
        else if (diagnostics.length > 0) {
            globalStatus = 'Atenção';
            globalColor = 'text-[#D29922]';
        }
        exec.innerHTML = `
      <div class="flex items-center justify-between py-1.5 border-b border-[#30363D]">
         <span class="text-[10px] text-[#8B949E] uppercase font-bold">Situação Geral</span>
         <span class="text-xs font-bold uppercase ${globalColor}">${globalStatus}</span>
      </div>
      <div class="flex items-center justify-between py-1.5 border-b border-[#30363D]">
         <span class="text-[10px] text-[#8B949E] uppercase font-bold">Produção Atual</span>
         <span class="text-xs font-bold text-white font-mono">${kpis.vapor_prod.format(kpis.vapor_prod.value)} t/h</span>
      </div>
      <div class="flex items-center justify-between py-1.5 border-b border-[#30363D]">
         <span class="text-[10px] text-[#8B949E] uppercase font-bold">Eficiência Térm.</span>
         <span class="text-xs font-bold text-[#58A6FF] font-mono">${kpis.thermal_eff.format(kpis.thermal_eff.value)}%</span>
      </div>
      <div class="flex items-center justify-between py-1.5 border-b border-[#30363D]">
         <span class="text-[10px] text-[#8B949E] uppercase font-bold">Alarmes Ativos</span>
         <span class="text-xs font-bold text-[#FF7B72] font-mono">${alarms.filter(a => a.active).length}</span>
      </div>
      <div class="flex items-center justify-between py-1.5 border-b border-[#30363D]">
         <span class="text-[10px] text-[#8B949E] uppercase font-bold">Estabilidade</span>
         <span class="text-[10px] font-bold text-[#C9D1D9] uppercase">${currentScenario === 'normal' ? 'Alta' : (currentScenario === 'instability' ? 'Baixa' : 'Média')}</span>
      </div>
    `;
    }
    const trends = document.getElementById('diag-trends');
    if (trends) {
        const renderTrend = (name, history) => {
            const cur = history[history.length - 1];
            const prev = history[history.length - 15] || cur;
            const diff = cur - prev;
            let trendText = 'Estável';
            let tCol = 'text-[#8B949E]';
            if (diff > Math.abs(cur) * 0.02) {
                trendText = 'Em Alta ↗';
                tCol = 'text-[#58A6FF]';
            }
            else if (diff < -Math.abs(cur) * 0.02) {
                trendText = 'Em Baixa ↘';
                tCol = 'text-[#A371F7]';
            }
            return `
        <div class="flex items-center justify-between py-1 border-b border-[#30363D] last:border-0">
           <span class="text-[10px] font-bold text-[#C9D1D9]">${name}</span>
           <span class="text-[9px] font-bold uppercase ${tCol}">${trendText}</span>
        </div>
       `;
        };
        trends.innerHTML = `
      ${renderTrend('O₂ nos Gases', kpis.o2.history)}
      ${renderTrend('Temp. Fornalha', kpis.temp_furnace.history)}
      ${renderTrend('Eficiência Térmica', kpis.thermal_eff.history)}
      ${renderTrend('Vazão de Licor', kpis.liquor_flow.history)}
      ${renderTrend('Erro Balanço de Massa', kpis.mass_error.history)}
    `;
    }
}
function generateReportContent() {
    const content = document.getElementById('report-content');
    const dateStr = document.getElementById('report-date');
    if (dateStr)
        dateStr.innerText = new Date().toLocaleString('pt-BR');
    if (!content)
        return;
    const activeAlarms = alarms.filter(a => a.active);
    content.innerHTML = `
    <div class="section">
      <h3>Resumo de Performance (KPIs Principais)</h3>
      <table>
        <tr><th>Indicador</th><th>Valor Atual</th><th>Unidade</th><th>Status</th></tr>
        ${['vapor_prod', 'vapor_press', 'drum_level', 'comb_eff', 'liquor_flow', 'o2', 'co', 'trs']
        .map(k => {
        const kpi = kpis[k];
        return `<tr>
               <td>${kpi.name}</td>
               <td>${kpi.format(kpi.value)}</td>
               <td>${kpi.unit}</td>
               <td class="${kpi.status === 'critical' ? 'critical' : kpi.status === 'warning' ? 'warning' : 'normal'}">${kpi.status.toUpperCase()}</td>
             </tr>`;
    }).join('')}
      </table>
    </div>

    <div class="section">
      <h3>Balanço de Massa e Energia (Visão Geral)</h3>
      <table>
        <tr><th>Parâmetro</th><th>Massa</th><th>Energia</th></tr>
        <tr><td>Fechamento (%)</td><td>${kpis.mass_balance_closure.format(kpis.mass_balance_closure.value)}%</td><td>${kpis.energy_balance_closure.format(kpis.energy_balance_closure.value)}%</td></tr>
        <tr><td>Erro de Fechamento</td><td>${kpis.mass_error.format(kpis.mass_error.value)}%</td><td>${kpis.energy_error.format(kpis.energy_error.value)}%</td></tr>
        <tr><td>Consumo Específico</td><td>${kpis.spec_liquor_cons.format(kpis.spec_liquor_cons.value)} t/t Vapor</td><td>${kpis.spec_energy_cons.format(kpis.spec_energy_cons.value)} GJ/t Vapor</td></tr>
      </table>
    </div>

    <div class="section">
      <h3>Diagnósticos e Recomendações</h3>
      ${diagnostics.length > 0 ? diagnostics.map(d => `
        <div style="margin-bottom: 10px; padding: 10px; border-left: 4px solid ${d.severity === 'critical' ? '#d32f2f' : '#f57c00'}; background: #f9f9f9;">
          <strong class="${d.severity === 'critical' ? 'critical' : 'warning'}">${d.issue}</strong>
          <p style="margin: 4px 0; font-size: 0.9em;"><strong>Causa:</strong> ${d.cause}</p>
          <p style="margin: 4px 0; font-size: 0.9em;"><strong>Recomendação:</strong> ${d.recommendation}</p>
        </div>
      `).join('') : '<p>Nenhum desvio identificado no momento.</p>'}
    </div>

    <div class="section">
      <h3>Alarmes Ativos</h3>
      ${activeAlarms.length > 0 ? `
        <table>
          <tr><th>Severidade</th><th>Categoria</th><th>Mensagem</th></tr>
          ${activeAlarms.map(a => `
            <tr>
              <td class="${a.severity === 'critical' ? 'critical' : a.severity === 'warning' ? 'warning' : 'normal'}">${a.severity.toUpperCase()}</td>
              <td>${a.category}</td>
              <td>${a.message}</td>
            </tr>
          `).join('')}
        </table>
      ` : '<p>Nenhum alarme ativo no momento.</p>'}
    </div>
  `;
}
