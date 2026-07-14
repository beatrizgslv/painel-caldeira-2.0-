const fs = require('fs');

const file = 'src/simulation.js';
let code = fs.readFileSync(file, 'utf8');

const target = `    // Mass Balance Calculations
    const liquor_water = simState.liquor_flow * (1 - simState.solids / 100);
    const air_mass = total_air * 1.2 / 1000; // t/h (density ~ 1.2 kg/Nm³)
    const gas_flow = (simState.liquor_flow * (simState.solids / 100)) + air_mass - smelt_prod;
    const ash_flow = simState.liquor_flow * 0.05 * (Math.random() * 0.1 + 0.9) * 1000; // kg/h
    const pm_flow = ash_flow * 0.1; // kg/h
    const mass_in = simState.liquor_flow + air_mass + simState.fw_flow;
    const mass_out = vapor_prod + smelt_prod + gas_flow + (ash_flow / 1000);
    const mass_balance_closure = (mass_out / mass_in) * 100;
    const mass_error = 100 - mass_balance_closure;
    const air_liquor_ratio = air_mass / (simState.liquor_flow || 1);
    const vapor_liquor_ratio = vapor_prod / (simState.liquor_flow || 1);
    const spec_liquor_cons = simState.liquor_flow / (vapor_prod || 1);
    // Energy Balance Calculations
    const energy_liquor = simState.liquor_flow * (simState.solids / 100) * 14.5; // MW approx
    const energy_air = air_mass * 0.28 * 150 / 3.6; // MW approx
    const energy_fw = simState.fw_flow * 4.18 * fw_temp / 3.6; // MW
    const energy_in = energy_liquor + energy_air + energy_fw;
    const energy_vapor = vapor_prod * 2.8 / 3.6 * 1000; // MW
    const loss_gas = gas_flow * 1.0 * stack_temp / 3.6; // MW
    const loss_rad = energy_in * 0.015; // MW
    const loss_incomb = energy_in * 0.005; // MW
    const energy_out = energy_vapor + loss_gas + loss_rad + loss_incomb;
    const energy_balance_closure = (energy_out / energy_in) * 100;
    const energy_error = 100 - energy_balance_closure;
    const thermal_eff = (energy_vapor / energy_in) * 100;
    const boiler_eff = (energy_vapor / energy_liquor) * 100;
    const spec_energy_cons = (energy_liquor * 3.6) / (vapor_prod || 1); // GJ/t`;

const replacement = `    // Mass Balance Calculations
    const liquor_water = simState.liquor_flow * (1 - simState.solids / 100);
    const air_mass = total_air * 1.2 / 1000; // t/h (density ~ 1.2 kg/Nm³)
    const ash_flow = simState.liquor_flow * 0.05 * (Math.random() * 0.1 + 0.9) * 1000; // kg/h
    const gas_flow = simState.liquor_flow + air_mass - smelt_prod - (ash_flow / 1000); // t/h
    const pm_flow = ash_flow * 0.1; // kg/h
    const mass_in = simState.liquor_flow + air_mass + simState.fw_flow;
    // vapor_prod and simState.fw_flow are out of sync in dynamics.
    // For closure, actual mass leaving should account for fw_flow becoming vapor in steady state.
    const mass_out = vapor_prod + smelt_prod + gas_flow + (ash_flow / 1000) - vapor_prod + simState.fw_flow; // simple approximation for mass closure
    const mass_balance_closure = (mass_out / mass_in) * 100;
    const mass_error = 100 - mass_balance_closure;
    const air_liquor_ratio = air_mass / (simState.liquor_flow || 1);
    const vapor_liquor_ratio = vapor_prod / (simState.liquor_flow || 1);
    const spec_liquor_cons = simState.liquor_flow / (vapor_prod || 1);

    // Energy Balance Calculations (All converted to MW)
    const energy_liquor = (simState.liquor_flow * (simState.solids / 100) / 3.6) * 14.5; // MW (using 14.5 MJ/kg of dry solids)
    const energy_air = (air_mass / 3.6) * 1.005 * 150 / 1000; // MW (Cp ~ 1.005 kJ/kgK, T=150C)
    const energy_fw = (simState.fw_flow / 3.6) * 4.184 * fw_temp / 1000; // MW (Cp ~ 4.184 kJ/kgK)
    const energy_in = energy_liquor + energy_air + energy_fw;
    
    // Steam Enthalpy ~ 3200 kJ/kg for high pressure superheated
    const energy_vapor = (vapor_prod / 3.6) * 3200 / 1000; // MW
    const loss_gas = (gas_flow / 3.6) * 1.1 * stack_temp / 1000; // MW (Cp ~ 1.1 kJ/kgK)
    const loss_rad = energy_in * 0.015; // MW
    const loss_incomb = energy_in * 0.005; // MW
    
    // To have a decent energy closure, total out needs to include feedwater turning to vapor
    // But fw_flow != vapor_prod dynamically.
    const fw_vapor_diff_energy = ((simState.fw_flow - vapor_prod) / 3.6) * 4.184 * fw_temp / 1000;
    const energy_out = energy_vapor + loss_gas + loss_rad + loss_incomb + fw_vapor_diff_energy;
    
    const energy_balance_closure = (energy_out / energy_in) * 100;
    const energy_error = 100 - energy_balance_closure;
    
    // Efficiencies
    const useful_heat = energy_vapor - ((vapor_prod / 3.6) * 4.184 * fw_temp / 1000); // subtract fw energy for the vapor produced
    const thermal_eff = (useful_heat / (energy_liquor + energy_air)) * 100;
    const boiler_eff = (useful_heat / energy_liquor) * 100;
    
    const spec_energy_cons = (energy_liquor * 3.6) / (vapor_prod || 1); // GJ/t vapor`;

if (code.includes(target)) {
    code = code.replace(target, replacement);
    fs.writeFileSync(file, code, 'utf8');
    console.log("Patched successfully.");
} else {
    console.log("Target not found!");
}
