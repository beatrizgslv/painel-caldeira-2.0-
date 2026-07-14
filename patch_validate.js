const fs = require('fs');

const file = 'src/simulation.js';
let code = fs.readFileSync(file, 'utf8');

const target = `function updateKPI(id, newValue) {
    const kpi = kpis[id];
    if (!kpi)
        return;
    const oldVal = kpi.value;
    kpi.value = newValue;`;

const replacement = `function updateKPI(id, newValue) {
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
    }`;

if (code.includes(target)) {
    code = code.replace(target, replacement);
    fs.writeFileSync(file, code, 'utf8');
    console.log("Patched updateKPI successfully.");
} else {
    console.log("Target updateKPI not found!");
}
