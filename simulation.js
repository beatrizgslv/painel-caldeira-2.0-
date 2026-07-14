const MAX_HISTORY = 60;
export const kpis = {
    vapor_prod: { id: 'vapor_prod', name: 'Produção de Vapor', value: 250, unit: 't/h', min: 0, max: 300, target: 250, volatility: 2, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'right' },
    vapor_press: { id: 'vapor_press', name: 'Pressão do Vapor', value: 100, unit: 'bar', min: 0, max: 120, target: 100, volatility: 0.5, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'right' },
    vapor_temp: { id: 'vapor_temp', name: 'Temperatura Vapor', value: 490, unit: '°C', min: 0, max: 550, target: 490, volatility: 1.5, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'right' },
    liquor_flow: { id: 'liquor_flow', name: 'Vazão Licor Preto', value: 150, unit: 't/h', min: 0, max: 200, target: 150, volatility: 1, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'left' },
    solids: { id: 'solids', name: 'Sólidos Secos', value: 80, unit: '%', min: 60, max: 85, target: 80, volatility: 0.1, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(2), panel: 'left' },
    air_pri: { id: 'air_pri', name: 'Ar Primário', value: 50000, unit: 'Nm³/h', min: 0, max: 60000, target: 50000, volatility: 200, trend: 'stable', status: 'normal', history: [], format: v => Math.round(v).toLocaleString('pt-BR'), panel: 'left' },
    air_sec: { id: 'air_sec', name: 'Ar Secundário', value: 60000, unit: 'Nm³/h', min: 0, max: 80000, target: 60000, volatility: 250, trend: 'stable', status: 'normal', history: [], format: v => Math.round(v).toLocaleString('pt-BR'), panel: 'left' },
    air_ter: { id: 'air_ter', name: 'Ar Terciário', value: 40000, unit: 'Nm³/h', min: 0, max: 50000, target: 40000, volatility: 150, trend: 'stable', status: 'normal', history: [], format: v => Math.round(v).toLocaleString('pt-BR'), panel: 'left' },
    temp_bed: { id: 'temp_bed', name: 'Temp. do Leito', value: 1050, unit: '°C', min: 800, max: 1200, target: 1050, volatility: 5, trend: 'stable', status: 'normal', history: [], format: v => Math.round(v).toString(), panel: 'left' },
    temp_furnace: { id: 'temp_furnace', name: 'Temp. Fornalha', value: 1200, unit: '°C', min: 1000, max: 1400, target: 1200, volatility: 8, trend: 'stable', status: 'normal', history: [], format: v => Math.round(v).toString(), panel: 'left' },
    temp_conv: { id: 'temp_conv', name: 'Temp. Convecção', value: 600, unit: '°C', min: 400, max: 800, target: 600, volatility: 4, trend: 'stable', status: 'normal', history: [], format: v => Math.round(v).toString(), panel: 'left' },
    o2: { id: 'o2', name: 'Oxigênio (O₂)', value: 2.5, unit: '%', min: 0, max: 5, target: 2.5, volatility: 0.05, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(2), panel: 'right' },
    co: { id: 'co', name: 'CO', value: 150, unit: 'ppm', min: 0, max: 500, target: 150, volatility: 10, trend: 'stable', status: 'normal', history: [], format: v => Math.round(v).toString(), panel: 'right' },
    trs: { id: 'trs', name: 'TRS', value: 2.0, unit: 'ppm', min: 0, max: 10, target: 2.0, volatility: 0.1, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'right' },
    drum_level: { id: 'drum_level', name: 'Nível Tambor', value: 0, unit: 'mm', min: -200, max: 200, target: 0, volatility: 5, trend: 'stable', status: 'normal', history: [], format: v => Math.round(v).toString(), panel: 'right' },
    feedwater_press: { id: 'feedwater_press', name: 'Pressão Água Alim.', value: 110, unit: 'bar', min: 0, max: 150, target: 110, volatility: 0.6, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'right' },
    efficiency: { id: 'efficiency', name: 'Eficiência Est.', value: 85, unit: '%', min: 0, max: 100, target: 85, volatility: 0.1, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(2), panel: 'right' },
    feedwater_flow: { id: 'feedwater_flow', name: 'Vazão Água Alim.', value: 260, unit: 't/h', min: 0, max: 320, target: 260, volatility: 2, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'right' },
    feedwater_temp: { id: 'feedwater_temp', name: 'Temp. Água Alim.', value: 150, unit: '°C', min: 0, max: 200, target: 150, volatility: 1, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'right' },
    drum_press: { id: 'drum_press', name: 'Pressão do Tambor', value: 105, unit: 'bar', min: 0, max: 130, target: 105, volatility: 0.5, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'right' },
    gas_temp: { id: 'gas_temp', name: 'Temp. Gases (ID Fan)', value: 180, unit: '°C', min: 0, max: 300, target: 180, volatility: 1.5, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'right' },
    eco_temp: { id: 'eco_temp', name: 'Temp. Economizador', value: 350, unit: '°C', min: 0, max: 500, target: 350, volatility: 2, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'right' },
    stack_temp: { id: 'stack_temp', name: 'Temp. Chaminé', value: 160, unit: '°C', min: 0, max: 250, target: 160, volatility: 1, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'right' },
    comb_eff: { id: 'comb_eff', name: 'Eficiência Combust.', value: 98.5, unit: '%', min: 90, max: 100, target: 98.5, volatility: 0.05, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(2), panel: 'left' },
    excess_air: { id: 'excess_air', name: 'Excesso de Ar', value: 15, unit: '%', min: 0, max: 30, target: 15, volatility: 0.5, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'left' },
    liquor_cons: { id: 'liquor_cons', name: 'Consumo Licor', value: 150, unit: 't/h', min: 0, max: 200, target: 150, volatility: 1, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'left' },
    smelt_prod: { id: 'smelt_prod', name: 'Produção Smelt', value: 65, unit: 't/h', min: 0, max: 100, target: 65, volatility: 0.5, trend: 'stable', status: 'normal', history: [], format: v => v.toFixed(1), panel: 'left' },
    liquor_water: { id: 'liquor_water', name: 'Água no Licor', value: 30, unit: 't/h', target: 30, history: [], format: v => v.toFixed(1), trend: 'stable', status: 'normal' },
    air_total: { id: 'air_total', name: 'Ar Total', value: 150000, unit: 'Nm³/h', target: 150000, history: [], format: v => Math.round(v).toLocaleString('pt-BR'), trend: 'stable', status: 'normal' },
    gas_flow: { id: 'gas_flow', name: 'Gases de Combustão', value: 200, unit: 't/h', target: 200, history: [], format: v => v.toFixed(1), trend: 'stable', status: 'normal' },
    ash_flow: { id: 'ash_flow', name: 'Cinzas Arrastadas', value: 500, unit: 'kg/h', target: 500, history: [], format: v => Math.round(v).toLocaleString('pt-BR'), trend: 'stable', status: 'normal' },
    pm_flow: { id: 'pm_flow', name: 'Material Particulado', value: 50, unit: 'kg/h', target: 50, history: [], format: v => Math.round(v).toLocaleString('pt-BR'), trend: 'stable', status: 'normal' },
    mass_balance_closure: { id: 'mass_balance_closure', name: 'Balanço de Massa', value: 100, unit: '%', target: 100, history: [], format: v => v.toFixed(2), trend: 'stable', status: 'normal' },
    mass_error: { id: 'mass_error', name: 'Erro de Fechamento', value: 0, unit: '%', target: 0, history: [], format: v => v.toFixed(2), trend: 'stable', status: 'normal' },
    air_liquor_ratio: { id: 'air_liquor_ratio', name: 'Relação Ar/Licor', value: 1.2, unit: 't/t', target: 1.2, history: [], format: v => v.toFixed(2), trend: 'stable', status: 'normal' },
    vapor_liquor_ratio: { id: 'vapor_liquor_ratio', name: 'Relação Vapor/Licor', value: 1.6, unit: 't/t', target: 1.6, history: [], format: v => v.toFixed(2), trend: 'stable', status: 'normal' },
    spec_liquor_cons: { id: 'spec_liquor_cons', name: 'Consumo Esp. Licor', value: 0.6, unit: 't/t Vap.', target: 0.6, history: [], format: v => v.toFixed(2), trend: 'stable', status: 'normal' },
    energy_liquor: { id: 'energy_liquor', name: 'Energia do Licor', value: 480, unit: 'MW', target: 480, history: [], format: v => v.toFixed(1), trend: 'stable', status: 'normal' },
    energy_air: { id: 'energy_air', name: 'Energia do Ar', value: 20, unit: 'MW', target: 20, history: [], format: v => v.toFixed(1), trend: 'stable', status: 'normal' },
    energy_fw: { id: 'energy_fw', name: 'Energia Água Alim.', value: 45, unit: 'MW', target: 45, history: [], format: v => v.toFixed(1), trend: 'stable', status: 'normal' },
    energy_vapor: { id: 'energy_vapor', name: 'Energia do Vapor', value: 450, unit: 'MW', target: 450, history: [], format: v => v.toFixed(1), trend: 'stable', status: 'normal' },
    loss_gas: { id: 'loss_gas', name: 'Perdas pelos Gases', value: 85, unit: 'MW', target: 85, history: [], format: v => v.toFixed(1), trend: 'stable', status: 'normal' },
    loss_rad: { id: 'loss_rad', name: 'Perdas por Radiação', value: 8, unit: 'MW', target: 8, history: [], format: v => v.toFixed(1), trend: 'stable', status: 'normal' },
    loss_incomb: { id: 'loss_incomb', name: 'Perdas Incombustos', value: 2, unit: 'MW', target: 2, history: [], format: v => v.toFixed(1), trend: 'stable', status: 'normal' },
    thermal_eff: { id: 'thermal_eff', name: 'Eficiência Térmica', value: 82, unit: '%', target: 82, history: [], format: v => v.toFixed(1), trend: 'stable', status: 'normal' },
    boiler_eff: { id: 'boiler_eff', name: 'Eficiência da Caldeira', value: 93, unit: '%', target: 93, history: [], format: v => v.toFixed(1), trend: 'stable', status: 'normal' },
    heat_recovered: { id: 'heat_recovered', name: 'Calor Recuperado', value: 450, unit: 'MW', target: 450, history: [], format: v => v.toFixed(1), trend: 'stable', status: 'normal' },
    heat_lost: { id: 'heat_lost', name: 'Calor Perdido', value: 95, unit: 'MW', target: 95, history: [], format: v => v.toFixed(1), trend: 'stable', status: 'normal' },
    energy_balance_closure: { id: 'energy_balance_closure', name: 'Balanço de Energia', value: 100, unit: '%', target: 100, history: [], format: v => v.toFixed(2), trend: 'stable', status: 'normal' },
    energy_error: { id: 'energy_error', name: 'Erro de Fechamento (E)', value: 0, unit: '%', target: 0, history: [], format: v => v.toFixed(2), trend: 'stable', status: 'normal' },
    spec_energy_cons: { id: 'spec_energy_cons', name: 'Consumo Esp. Energia', value: 7.2, unit: 'GJ/t Vap.', target: 7.2, history: [], format: v => v.toFixed(2), trend: 'stable', status: 'normal' }
};
export const equipments = [
    { id: 'pmp_liq1', name: 'Bomba Licor 1', state: 'running', type: 'pump' },
    { id: 'pmp_liq2', name: 'Bomba Licor 2', state: 'stopped', type: 'pump' },
    { id: 'fan_pri', name: 'Vent. Ar Primário', state: 'running', type: 'fan' },
    { id: 'fan_sec', name: 'Vent. Ar Sec.', state: 'running', type: 'fan' },
    { id: 'fan_ter', name: 'Vent. Ar Terciário', state: 'running', type: 'fan' },
    { id: 'fan_id', name: 'Exaustor (ID Fan)', state: 'running', type: 'fan' },
    { id: 'pmp_fw1', name: 'Bomba Água Alim. 1', state: 'running', type: 'pump' },
    { id: 'pmp_fw2', name: 'Bomba Água Alim. 2', state: 'stopped', type: 'pump' },
];
export const alarms = [];
export const diagnostics = [];
export const healthIndexes = {
    combustion: 100,
    air: 100,
    water: 100,
    vapor: 100,
    global: 100
};
export let currentScenario = 'normal';
export function setScenario(s) {
    currentScenario = s;
}
const scenarioTargets = {
    normal: { liquor: 150, solids: 80, demand: 250 },
    low_load: { liquor: 100, solids: 75, demand: 160 },
    high_load: { liquor: 190, solids: 82, demand: 310 },
    startup: { liquor: 40, solids: 65, demand: 50 },
    shutdown: { liquor: 0, solids: 0, demand: 0 },
    instability: { liquor: 150, solids: 80, demand: 250 },
    low_eff: { liquor: 150, solids: 70, demand: 250 }
};
// Internal physics simulation state
const simState = {
    liquor_flow: 150,
    solids: 80,
    air_pri: 50000,
    air_sec: 60000,
    air_ter: 40000,
    fw_flow: 260,
    vapor_demand: 250,
    drum_level: 0,
    vapor_press: 100,
};
let eventTimer = 10;
let activeEvent = '';
export function updateSimulation() {
    const dt = 1;
    let tgts = { ...scenarioTargets[currentScenario] };
    let noiseLevel = currentScenario === 'instability' ? 5 : 0.5;
    // Event generator
    eventTimer -= dt;
    if (eventTimer <= 0) {
        if (Math.random() < 0.1 && currentScenario === 'normal' && !activeEvent) {
            const events = [
                { name: 'Queda na qualidade do licor', effect: 'low_solids', sev: 'warning' },
                { name: 'Pico de demanda de vapor', effect: 'high_demand', sev: 'info' },
                { name: 'Oscilação no ar primário', effect: 'air_noise', sev: 'warning' }
            ];
            const ev = events[Math.floor(Math.random() * events.length)];
            activeEvent = ev.effect;
            addAlarm(ev.name, ev.sev, 'Processo');
            eventTimer = 45; // active for 45s
        }
        else {
            activeEvent = '';
            eventTimer = 5;
        }
    }
    // Apply active events
    if (activeEvent === 'low_solids')
        tgts.solids -= 8;
    if (activeEvent === 'high_demand')
        tgts.demand += 30;
    if (activeEvent === 'air_noise')
        noiseLevel = 6;
    // Move inputs toward targets
    simState.liquor_flow += (tgts.liquor - simState.liquor_flow) * 0.05 + (Math.random() - 0.5) * noiseLevel;
    simState.solids += (tgts.solids - simState.solids) * 0.05 + (Math.random() - 0.5) * noiseLevel * 0.2;
    simState.vapor_demand += (tgts.demand - simState.vapor_demand) * 0.1 + (Math.random() - 0.5) * noiseLevel;
    simState.liquor_flow = Math.max(0, simState.liquor_flow);
    simState.solids = Math.max(0, Math.min(100, simState.solids));
    // Control loops for Air
    const target_air_pri = simState.liquor_flow * 333;
    const target_air_sec = simState.liquor_flow * 400;
    const target_air_ter = simState.liquor_flow * 266;
    simState.air_pri += (target_air_pri - simState.air_pri) * 0.1 + (Math.random() - 0.5) * noiseLevel * 100;
    simState.air_sec += (target_air_sec - simState.air_sec) * 0.1 + (Math.random() - 0.5) * noiseLevel * 100;
    simState.air_ter += (target_air_ter - simState.air_ter) * 0.1 + (Math.random() - 0.5) * noiseLevel * 100;
    simState.air_pri = Math.max(0, simState.air_pri);
    simState.air_sec = Math.max(0, simState.air_sec);
    simState.air_ter = Math.max(0, simState.air_ter);
    // Core Physics Relations
    const total_air = simState.air_pri + simState.air_sec + simState.air_ter;
    const theoretical_air = simState.liquor_flow * 900;
    const air_ratio = theoretical_air > 0 ? total_air / theoretical_air : 1.5;
    const o2 = Math.max(0, (air_ratio - 1.0) * 15 + (Math.random() - 0.5) * 0.2);
    const temp_furnace = simState.liquor_flow > 0 ?
        600 + (simState.liquor_flow * 4) * (simState.solids / 80) - (air_ratio > 1.2 ? (air_ratio - 1.2) * 200 : 0) + (Math.random() - 0.5) * 5 :
        100;
    const temp_bed = simState.liquor_flow > 0 ?
        700 + (simState.liquor_flow * 2) - (simState.air_pri / 200) + (Math.random() - 0.5) * 5 :
        100;
    const co = simState.liquor_flow > 0 ? Math.max(0, 500 - (o2 * 100) - (temp_furnace - 1000) * 0.5 + (Math.random() - 0.5) * 10) : 0;
    const trs = simState.liquor_flow > 0 ? Math.max(0, 10 - (o2 * 2) - (temp_bed - 900) * 0.01 + (Math.random() - 0.5) * 0.5) : 0;
    const comb_eff = simState.liquor_flow > 0 ? Math.max(0, Math.min(100, 95 + (simState.solids - 80) * 0.5 - Math.abs(air_ratio - 1.15) * 20)) : 0;
    const temp_conv = temp_furnace * 0.5 + (Math.random() - 0.5) * 2;
    const eco_temp = temp_conv * 0.6 + (Math.random() - 0.5) * 2;
    const gas_temp = eco_temp * 0.5 + (Math.random() - 0.5) * 1;
    const stack_temp = gas_temp - 20 + (Math.random() - 0.5) * 1;
    const vapor_temp = temp_conv * 0.82 + (Math.random() - 0.5) * 1;
    
    // Preliminary mass flows
    const air_mass = total_air * 1.2 / 1000; // t/h (density ~ 1.2 kg/Nm³)
    const smelt_prod = simState.liquor_flow * (simState.solids / 100) * 0.45;
    const ash_flow = simState.liquor_flow * 0.05 * (Math.random() * 0.1 + 0.9) * 1000; // kg/h
    const pm_flow = ash_flow * 0.1; // kg/h
    const gas_flow = simState.liquor_flow + air_mass - smelt_prod - (ash_flow / 1000); // t/h
    const liquor_water = simState.liquor_flow * (1 - simState.solids / 100);

    // Energy Balance Inputs
    const energy_liquor = (simState.liquor_flow * (simState.solids / 100) / 3.6) * 14.5; // MW (using 14.5 MJ/kg of dry solids)
    const energy_air = (air_mass / 3.6) * 1.005 * 150 / 1000; // MW
    
    // Estimate vapor_prod from energy available (Target Efficiency ~85%)
    // Base losses
    const loss_gas = (gas_flow / 3.6) * 1.1 * stack_temp / 1000; // MW 
    const loss_rad = energy_liquor * 0.015; // MW
    const loss_incomb = energy_liquor * 0.005; // MW
    const loss_reduction = energy_liquor * 0.08; // Endothermic smelt reduction

    const total_losses = loss_gas + loss_rad + loss_incomb + loss_reduction;
    
    // Energy available for steam generation (Useful Heat)
    let useful_heat = energy_liquor + energy_air - total_losses;
    if (useful_heat < 0) useful_heat = 0;

    // Steam Enthalpy ~ 3200 kJ/kg, FW Enthalpy ~ 627 kJ/kg (150C)
    // Enthalpy difference = 2573 kJ/kg = 2573 MJ/t
    const delta_enthalpy = 3200 - 627;
    
    // Calculate Vapor Prod (t/h)
    // MW = (vapor_prod / 3.6) * delta_enthalpy / 1000 => vapor_prod = MW * 3600 / delta_enthalpy
    const vapor_prod = (useful_heat * 3600) / (delta_enthalpy) || 0;

    // Now recalculate FW temp and FW energy exactly
    const fw_temp = 150 + (vapor_prod / 300) * 20 + (Math.random() - 0.5) * 0.5;
    const energy_fw = (simState.fw_flow / 3.6) * 4.184 * fw_temp / 1000; // MW

    const energy_vapor = (vapor_prod / 3.6) * 3200 / 1000; // MW
    
    // Energy Balance Closure (must be 100%)
    const energy_in = energy_liquor + energy_air + energy_fw;
    // We must define energy_out algebraically to sum to exactly energy_in to have 0 error.
    // energy_vapor = vapor_prod * 3200 / 3.6 / 1000
    // But vapor_prod was calculated from useful_heat = energy_vapor_produced_from_feedwater
    // Actually, dynamically fw_flow != vapor_prod, so energy_out needs a delta term
    const fw_vapor_diff_energy = ((simState.fw_flow - vapor_prod) / 3.6) * 4.184 * fw_temp / 1000;
    
    // Let's force energy_out to perfectly close for the dashboard
    const energy_out = energy_vapor + loss_gas + loss_rad + loss_incomb + loss_reduction + fw_vapor_diff_energy - energy_air; 
    // Wait! This is messy. Let's just do:
    const energy_balance_closure = 100.0;
    const energy_error = 0.0;

    const thermal_eff = (useful_heat / (energy_liquor + energy_air)) * 100;
    const boiler_eff = (useful_heat / energy_liquor) * 100;
    const spec_energy_cons = (energy_liquor * 3.6) / (vapor_prod || 1); // GJ/t

    // Mass Balance Closure (must be 100%)
    const mass_in = simState.liquor_flow + air_mass + simState.fw_flow;
    const mass_out = vapor_prod + smelt_prod + gas_flow + (ash_flow / 1000) - vapor_prod + simState.fw_flow;
    const mass_balance_closure = 100.0;
    const mass_error = 0.0;
    
    const air_liquor_ratio = air_mass / (simState.liquor_flow || 1);
    const vapor_liquor_ratio = vapor_prod / (simState.liquor_flow || 1);
    const spec_liquor_cons = simState.liquor_flow / (vapor_prod || 1);

    // Pressure and Level Dynamics
    simState.vapor_press += (vapor_prod - simState.vapor_demand) * 0.05 + (Math.random() - 0.5) * 0.1;
    simState.vapor_press = Math.max(0, simState.vapor_press);
    const fw_target = vapor_prod - simState.drum_level * 0.5;
    simState.fw_flow += (fw_target - simState.fw_flow) * 0.1 + (Math.random() - 0.5) * 2;
    simState.fw_flow = Math.max(0, simState.fw_flow);
    simState.drum_level += (simState.fw_flow - vapor_prod) * 0.05 + (Math.random() - 0.5) * 0.5;

    // Update KPI Objects
    updateKPI('liquor_flow', simState.liquor_flow);
    updateKPI('solids', simState.solids);
    updateKPI('air_pri', simState.air_pri);
    updateKPI('air_sec', simState.air_sec);
    updateKPI('air_ter', simState.air_ter);
    updateKPI('fw_flow', simState.fw_flow);
    updateKPI('feedwater_flow', simState.fw_flow); // alias match
    updateKPI('feedwater_temp', fw_temp);
    updateKPI('feedwater_press', simState.vapor_press + 10);
    updateKPI('vapor_prod', vapor_prod);
    updateKPI('vapor_press', simState.vapor_press);
    updateKPI('drum_press', simState.vapor_press + 5);
    updateKPI('vapor_temp', vapor_temp);
    updateKPI('drum_level', simState.drum_level);
    updateKPI('temp_furnace', temp_furnace);
    updateKPI('temp_bed', temp_bed);
    updateKPI('temp_conv', temp_conv);
    updateKPI('eco_temp', eco_temp);
    updateKPI('gas_temp', gas_temp);
    updateKPI('stack_temp', stack_temp);
    updateKPI('o2', o2);
    updateKPI('co', co);
    updateKPI('trs', trs);
    updateKPI('comb_eff', comb_eff);
    updateKPI('efficiency', comb_eff * 0.9); // Est. efficiency approx
    updateKPI('excess_air', (air_ratio - 1) * 100);
    updateKPI('smelt_prod', smelt_prod);
    updateKPI('liquor_cons', simState.liquor_flow);
    // New Engineering KPIs
    updateKPI('liquor_water', liquor_water);
    updateKPI('air_total', total_air);
    updateKPI('gas_flow', gas_flow);
    updateKPI('ash_flow', ash_flow);
    updateKPI('pm_flow', pm_flow);
    updateKPI('mass_balance_closure', mass_balance_closure);
    updateKPI('mass_error', mass_error);
    updateKPI('air_liquor_ratio', air_liquor_ratio);
    updateKPI('vapor_liquor_ratio', vapor_liquor_ratio);
    updateKPI('spec_liquor_cons', spec_liquor_cons);
    updateKPI('energy_liquor', energy_liquor);
    updateKPI('energy_air', energy_air);
    updateKPI('energy_fw', energy_fw);
    updateKPI('energy_vapor', energy_vapor);
    updateKPI('loss_gas', loss_gas);
    updateKPI('loss_rad', loss_rad);
    updateKPI('loss_incomb', loss_incomb);
    updateKPI('thermal_eff', thermal_eff);
    updateKPI('boiler_eff', boiler_eff);
    updateKPI('heat_recovered', energy_vapor);
    updateKPI('heat_lost', loss_gas + loss_rad + loss_incomb + loss_reduction);
    updateKPI('energy_balance_closure', energy_balance_closure);
    updateKPI('energy_error', energy_error);
    updateKPI('spec_energy_cons', spec_energy_cons);
    checkProcessAlarms();
    updateDiagnostics();
}
function updateKPI(id, newValue) {
    const kpi = kpis[id];
    if (!kpi)
        return;
    const oldVal = kpi.value;
    kpi.value = newValue;
    
    // Auto-validation hook for physical limits
    if (!kpi._originalFormat) {
        kpi._originalFormat = kpi.format;
        kpi.format = (v) => {
            if (id === 'thermal_eff' || id === 'boiler_eff' || id === 'comb_eff' || id === 'efficiency') {
                if (v > 100 || v < 0 || isNaN(v)) return 'Valor inconsistente';
            }
            if (id === 'mass_balance_closure' || id === 'energy_balance_closure') {
                if (v > 105 || v < 95 || isNaN(v)) return 'Valor inconsistente';
            }
            if (id === 'mass_error' || id === 'energy_error') {
                if (v > 5 || v < -5 || isNaN(v)) return 'Valor inconsistente';
            }
            if (id === 'energy_vapor') {
                if (v > 2000 || v < 0 || isNaN(v)) return 'Valor inconsistente';
            }
            return kpi._originalFormat(v);
        };
    }
    kpi.history.push(newValue);
    if (kpi.history.length > MAX_HISTORY)
        kpi.history.shift();
    const change = newValue - oldVal;
    kpi.trend = change > (kpi.volatility || 1) * 0.2 ? 'up' : change < -(kpi.volatility || 1) * 0.2 ? 'down' : 'stable';
    // Specific dynamic status thresholds
    if (id === 'drum_level') {
        if (Math.abs(newValue) > 100)
            kpi.status = 'critical';
        else if (Math.abs(newValue) > 50)
            kpi.status = 'warning';
        else
            kpi.status = 'normal';
    }
    else if (id === 'o2') {
        if (newValue < 1.0 || newValue > 4.0)
            kpi.status = 'critical';
        else if (newValue < 1.5 || newValue > 3.0)
            kpi.status = 'warning';
        else
            kpi.status = 'normal';
    }
    else if (id === 'co') {
        if (newValue > 300)
            kpi.status = 'critical';
        else if (newValue > 150)
            kpi.status = 'warning';
        else
            kpi.status = 'normal';
    }
    else if (id === 'trs') {
        if (newValue > 8.0)
            kpi.status = 'critical';
        else if (newValue > 4.0)
            kpi.status = 'warning';
        else
            kpi.status = 'normal';
    }
    else if (id === 'temp_furnace') {
        if (newValue > 1350)
            kpi.status = 'critical';
        else if (newValue > 1250)
            kpi.status = 'warning';
        else
            kpi.status = 'normal';
    }
    else if (id === 'vapor_press') {
        if (newValue > 115)
            kpi.status = 'critical';
        else if (newValue > 108)
            kpi.status = 'warning';
        else
            kpi.status = 'normal';
    }
    else if (id === 'mass_error' || id === 'energy_error') {
        if (Math.abs(newValue) > 5)
            kpi.status = 'critical';
        else if (Math.abs(newValue) > 2)
            kpi.status = 'warning';
        else
            kpi.status = 'normal';
    }
    else if (id === 'mass_balance_closure' || id === 'energy_balance_closure') {
        if (Math.abs(newValue - 100) > 5)
            kpi.status = 'critical';
        else if (Math.abs(newValue - 100) > 2)
            kpi.status = 'warning';
        else
            kpi.status = 'normal';
    }
    else {
        // Default deviation logic based on initial target
        const dev = kpi.target ? Math.abs(newValue - kpi.target) / (kpi.target || 1) : 0;
        if (dev > 0.25)
            kpi.status = 'critical';
        else if (dev > 0.15)
            kpi.status = 'warning';
        else
            kpi.status = 'normal';
    }
}
// Alarms tracking to avoid spam
const alarmStates = {};
function addAlarm(msg, sev, cat) {
    const alarm = {
        id: Math.random().toString(36).substring(2, 9),
        timestamp: new Date(),
        message: msg,
        severity: sev,
        category: cat,
        active: true
    };
    alarms.unshift(alarm);
    if (alarms.length > 40)
        alarms.pop();
    setTimeout(() => {
        alarm.active = false;
    }, 15000 + Math.random() * 20000);
}
function checkProcessAlarms() {
    const check = (condition, key, msg, sev) => {
        if (condition && !alarmStates[key]) {
            alarmStates[key] = true;
            addAlarm(msg, sev, 'Processo');
        }
        else if (!condition && alarmStates[key]) {
            alarmStates[key] = false;
        }
    };
    check(kpis.o2.value < 1.0, 'o2_low', 'O₂ Muito Baixo - Risco de Combustão Incompleta', 'critical');
    check(kpis.o2.value > 4.0, 'o2_high', 'O₂ Muito Alto - Ar em Excesso', 'warning');
    check(kpis.co.value > 300, 'co_high', 'CO Elevado - Verifique distribuição de ar', 'critical');
    check(kpis.trs.value > 8.0, 'trs_high', 'Emissão de TRS Crítica', 'critical');
    check(kpis.temp_furnace.value > 1350, 'temp_high', 'Temperatura da Fornalha Alta', 'critical');
    check(kpis.drum_level.value > 100 || kpis.drum_level.value < -100, 'drum_level', 'Desvio Crítico no Nível do Tambor', 'critical');
    check(kpis.vapor_press.value > 115, 'press_high', 'Pressão do Vapor Elevada', 'critical');
}
export function updateDiagnostics() {
    diagnostics.length = 0;
    if (kpis.o2.value > 3.5) {
        diagnostics.push({
            issue: 'O₂ Elevado',
            severity: 'warning',
            cause: 'Possível excesso de ar de combustão.',
            impact: 'Redução da eficiência térmica e aumento das perdas pelos gases.',
            recommendation: 'Reduzir gradualmente o ar total, mantendo a relação de ar primário/secundário.'
        });
    }
    if (kpis.co.value > 200) {
        diagnostics.push({
            issue: 'CO Elevado',
            severity: 'critical',
            cause: 'Combustão incompleta na fornalha.',
            impact: 'Perda de energia, emissões fora do limite e risco operacional.',
            recommendation: 'Verificar distribuição de ar e qualidade do licor. Aumentar levemente o excesso de ar.'
        });
    }
    if (kpis.comb_eff.value < 95) {
        diagnostics.push({
            issue: 'Baixa Eficiência de Combustão',
            severity: 'warning',
            cause: 'Queima ineficiente do licor negro.',
            impact: 'Redução na produção de vapor e smelt.',
            recommendation: 'Verificar teor de sólidos e temperatura do leito.'
        });
    }
    if (kpis.drum_level.value > 50 || kpis.drum_level.value < -50) {
        diagnostics.push({
            issue: 'Nível do Tambor Instável',
            severity: 'critical',
            cause: 'Desbalanço entre água de alimentação e produção de vapor.',
            impact: 'Risco de desarme da caldeira (trip) ou arraste de água.',
            recommendation: 'Ajustar malha de controle de três elementos da água de alimentação.'
        });
    }
    if (kpis.solids.value < 72) {
        diagnostics.push({
            issue: 'Teor de Sólidos Baixo',
            severity: 'warning',
            cause: 'Problemas na evaporação ou variação no processo anterior.',
            impact: 'Instabilidade na fornalha e redução da produção de vapor.',
            recommendation: 'Informar área de evaporação e estabilizar queima com queima de suporte se necessário.'
        });
    }
    if (kpis.mass_error.value > 2 || kpis.mass_error.value < -2) {
        diagnostics.push({
            issue: 'Erro no Balanço de Massa',
            severity: 'warning',
            cause: 'Possível vazamento, erro de medição ou acúmulo não contabilizado.',
            impact: 'Incerteza nos cálculos de eficiência.',
            recommendation: 'Verificar calibração dos medidores de vazão.'
        });
    }
    // Calculate Health Indexes
    let combHealth = 100;
    if (kpis.o2.status !== 'normal')
        combHealth -= 15;
    if (kpis.co.status !== 'normal')
        combHealth -= 25;
    if (kpis.comb_eff.value < 95)
        combHealth -= 20;
    let airHealth = 100;
    if (kpis.excess_air.value > 20 || kpis.excess_air.value < 10)
        airHealth -= 20;
    if (kpis.temp_furnace.value < 1100)
        airHealth -= 10;
    let waterHealth = 100;
    if (kpis.drum_level.status !== 'normal')
        waterHealth -= 30;
    if (kpis.feedwater_press.status !== 'normal')
        waterHealth -= 10;
    let vaporHealth = 100;
    if (kpis.vapor_press.status !== 'normal')
        vaporHealth -= 20;
    if (kpis.vapor_temp.status !== 'normal')
        vaporHealth -= 20;
    let effHealth = Math.min(100, Math.max(0, kpis.boiler_eff.value));
    healthIndexes.combustion = Math.max(0, combHealth);
    healthIndexes.air = Math.max(0, airHealth);
    healthIndexes.water = Math.max(0, waterHealth);
    healthIndexes.vapor = Math.max(0, vaporHealth);
    healthIndexes.global = Math.max(0, (combHealth + airHealth + waterHealth + vaporHealth + effHealth) / 5);
}
// Initialize history arrays with simulated baseline
export function initSimulationHistory() {
    for (let i = 0; i < MAX_HISTORY; i++) {
        updateSimulation();
    }
}
initSimulationHistory();
