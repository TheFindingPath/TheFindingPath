/**
 * ==========================================================================
 * THE FINDING PATH - Dynamic Engine & Calculation Controllers
 * Design Philosophy: Zero Dependencies, Monolithic Router, Highly Performant
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize calculators event listeners
  initDragPredictor();
  initTripCalculator();
  initFuelCalculator();
  initCostSplitter();
  initDilutionMixer();
  initSprayRateCalculator();
  initElectricalMatrix();

  // Establish reset button action
  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      loadStage('about', 'stage-about');
    });
  }
});

/**
 * --------------------------------------------------------------------------
 * The Stage Controller
 * Swaps viewports inside the main stage dynamic container.
 * Updates navigation highlighting matching active selection.
 * --------------------------------------------------------------------------
 */
function loadStage(type, targetId) {
  // 1. Hide all stage sections
  const sections = document.querySelectorAll('.stage-section');
  sections.forEach(section => {
    section.style.display = 'none';
  });

  // 2. Select and reveal the target stage viewport
  const targetElement = document.getElementById(targetId);
  if (targetElement) {
    targetElement.style.display = 'flex';
  }

  // 3. Manage active navigation states highlighting
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.classList.remove('active');
  });

  // Check if target has a corresponding navigation link
  let linkId = '';
  switch(targetId) {
    case 'stage-calc-drag': linkId = 'nav-drag'; break;
    case 'stage-calc-trip': linkId = 'nav-trip'; break;
    case 'stage-calc-fuel': linkId = 'nav-fuel'; break;
    case 'stage-calc-cost': linkId = 'nav-cost'; break;
    case 'stage-calc-dilution': linkId = 'nav-dilution'; break;
    case 'stage-calc-spray': linkId = 'nav-spray'; break;
    case 'stage-calc-elec': linkId = 'nav-elec'; break;
    case 'stage-log-hello': linkId = 'nav-log-hello'; break;
    case 'stage-log-drag': linkId = 'nav-log-drag'; break;
    case 'stage-log-biology': linkId = 'nav-log-biology'; break;
    case 'stage-log-nutrient': linkId = 'nav-log-nutrient'; break;
    case 'stage-log-solar': linkId = 'nav-log-solar'; break;
    case 'stage-log-drivetrain': linkId = 'nav-log-drivetrain'; break;
    case 'stage-log-ev': linkId = 'nav-log-ev'; break;
    case 'stage-log-manufacturing': linkId = 'nav-log-manufacturing'; break;
  }

  if (linkId) {
    const activeLink = document.getElementById(linkId);
    if (activeLink) activeLink.classList.add('active');
  }

  // 4. Toggle Stage Control Bar / Reset Button Visibility
  const controlBar = document.getElementById('stage-control-bar');
  if (controlBar) {
    if (targetId === 'stage-about') {
      controlBar.style.display = 'none';
    } else {
      controlBar.style.display = 'flex';
    }
  }

  // Scroll stage into viewport on mobile to provide nice responsive focus
  if (window.innerWidth < 768) {
    const stageContainer = document.querySelector('main.stage');
    if (stageContainer) {
      stageContainer.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // 5. Dynamic Tab Titles based on active stage tool or log
  let tabTitle = "The Finding Path // Diagnostic Terminal";
  switch(targetId) {
    case 'stage-calc-drag': tabTitle = "Path // Top Speed Calc"; break;
    case 'stage-calc-trip': tabTitle = "Path // Journey Log"; break;
    case 'stage-calc-fuel': tabTitle = "Path // Fuel Matrix"; break;
    case 'stage-calc-cost': tabTitle = "Path // Cost Splitter"; break;
    case 'stage-calc-dilution': tabTitle = "Path // Dilution Mixer"; break;
    case 'stage-calc-spray': tabTitle = "Path // Application Rate"; break;
    case 'stage-calc-elec': tabTitle = "Path // Electrical Matrix"; break;
    case 'stage-calc-gforce': tabTitle = "Path // G-Force Matrix"; break;
    case 'stage-log-hello': tabTitle = "Log // Genesis Entry"; break;
    case 'stage-log-drag': tabTitle = "Log // Aero Architecture"; break;
    case 'stage-log-biology': tabTitle = "Log // Serving Arrays"; break;
    case 'stage-log-nutrient': tabTitle = "Log // Nutrient Index"; break;
    case 'stage-log-solar': tabTitle = "Log // Solar Footprints"; break;
    case 'stage-log-drivetrain': tabTitle = "Log // Drivetrain Physics"; break;
    case 'stage-log-ev': tabTitle = "Log // Age of EVs"; break;
    case 'stage-log-manufacturing': tabTitle = "Log // Mass Manufacturing"; break;
  }
  document.title = tabTitle;
}

/**
 * --------------------------------------------------------------------------
 * Card 1: Aerodynamic Drag Top Speed Predictor
 * --------------------------------------------------------------------------
 */
function initDragPredictor() {
  const hpInput = document.getElementById('drag-hp');
  const densityInput = document.getElementById('drag-density');
  const cdInput = document.getElementById('drag-cd');
  const areaInput = document.getElementById('drag-area');
  const drivetrainSelect = document.getElementById('drag-drivetrain');
  const statusVal = document.getElementById('drag-status-val');

  const inputs = [hpInput, densityInput, cdInput, areaInput, drivetrainSelect];

  inputs.forEach(input => {
    if (input) {
      input.addEventListener('input', calculateDragSpeed);
    }
  });

  function calculateDragSpeed() {
    const hp = parseFloat(hpInput.value);
    const rho = parseFloat(densityInput.value);
    const cd = parseFloat(cdInput.value);
    const area = parseFloat(areaInput.value);
    const lossFactor = parseFloat(drivetrainSelect.value);

    if (isNaN(hp) || hp <= 0 || isNaN(rho) || rho <= 0 || isNaN(cd) || cd <= 0 || isNaN(area) || area <= 0) {
      statusVal.innerHTML = '<span class="status-waiting">Awaiting input...</span>';
      return;
    }

    const wheelWatts = hp * 745.7 * (1 - lossFactor);
    const velocityMps = Math.pow((2 * wheelWatts) / (rho * cd * area), 1 / 3);
    const velocityMph = velocityMps * 2.23694;
    const velocityKmh = velocityMps * 3.6;

    statusVal.innerHTML = `<span class="status-success">${velocityMph.toFixed(1)} MPH</span> <span style="color: var(--text-muted)">/</span> <span class="status-success">${velocityKmh.toFixed(1)} km/h</span>`;
  }
}

/**
 * --------------------------------------------------------------------------
 * Card 2: PIR Spray Application Rate
 * --------------------------------------------------------------------------
 */
function initSprayRateCalculator() {
  const flowInput = document.getElementById('spray-flow');
  const speedInput = document.getElementById('spray-speed');
  const widthInput = document.getElementById('spray-width');
  const statusVal = document.getElementById('spray-status-val');

  const inputs = [flowInput, speedInput, widthInput];

  inputs.forEach(input => {
    if (input) {
      input.addEventListener('input', calculateSprayRate);
    }
  });

  function calculateSprayRate() {
    const gpm = parseFloat(flowInput.value);
    const mph = parseFloat(speedInput.value);
    const width = parseFloat(widthInput.value);

    if (isNaN(gpm) || gpm <= 0 || isNaN(mph) || mph <= 0 || isNaN(width) || width <= 0) {
      statusVal.innerHTML = '<span class="status-waiting">Awaiting input...</span>';
      return;
    }

    const gpa = (gpm * 5940) / (mph * width);
    statusVal.innerHTML = `<span class="status-success">${gpa.toFixed(2)} GPA</span>`;
  }
}

/**
 * --------------------------------------------------------------------------
 * Card 3: Chemical Dilution Ratio Mixer
 * --------------------------------------------------------------------------
 */
function initDilutionMixer() {
  const ratioInput = document.getElementById('dilution-ratio');
  const volumeInput = document.getElementById('dilution-volume');
  const statusVal = document.getElementById('dilution-status-val');

  const inputs = [ratioInput, volumeInput];

  inputs.forEach(input => {
    if (input) {
      input.addEventListener('input', calculateDilution);
    }
  });

  function calculateDilution() {
    const ratioParts = parseFloat(ratioInput.value);
    const totalVolume = parseFloat(volumeInput.value);

    if (isNaN(ratioParts) || ratioParts <= 0 || isNaN(totalVolume) || totalVolume <= 0) {
      statusVal.innerHTML = '<span class="status-waiting">Awaiting input...</span>';
      return;
    }

    const totalParts = 1 + ratioParts;
    const chemicalVolume = totalVolume / totalParts;
    const waterVolume = totalVolume - chemicalVolume;

    statusVal.innerHTML = `<span class="status-success">Chem: ${chemicalVolume.toFixed(2)}</span> <span style="color: var(--text-muted)">|</span> <span class="status-success">Water: ${waterVolume.toFixed(2)}</span>`;
  }
}

/**
 * --------------------------------------------------------------------------
 * Card 4: Electrical Matrix (Ohm's Law Solver)
 * --------------------------------------------------------------------------
 */
function initElectricalMatrix() {
  const vInput = document.getElementById('elec-voltage');
  const iInput = document.getElementById('elec-current');
  const rInput = document.getElementById('elec-resistance');
  const pInput = document.getElementById('elec-power');
  const statusVal = document.getElementById('elec-status-val');

  const inputs = [vInput, iInput, rInput, pInput];
  let activeInputs = [];

  inputs.forEach(input => {
    if (input) {
      input.addEventListener('input', (e) => {
        const val = e.target.value.trim();
        const id = e.target.id;

        if (val !== '') {
          activeInputs = activeInputs.filter(item => item !== id);
          activeInputs.push(id);
        } else {
          activeInputs = activeInputs.filter(item => item !== id);
        }

        if (activeInputs.length > 2) {
          activeInputs.shift();
        }

        solveMatrix();
      });
    }
  });

  function solveMatrix() {
    inputs.forEach(input => {
      input.classList.remove('calculated-field');
      if (!activeInputs.includes(input.id)) {
        input.value = '';
      }
    });

    if (activeInputs.length < 2) {
      statusVal.innerHTML = '<span class="status-waiting">Awaiting input (need 2)...</span>';
      return;
    }

    let V = parseFloat(vInput.value);
    let I = parseFloat(iInput.value);
    let R = parseFloat(rInput.value);
    let P = parseFloat(pInput.value);

    const hasV = activeInputs.includes('elec-voltage') && !isNaN(V);
    const hasI = activeInputs.includes('elec-current') && !isNaN(I);
    const hasR = activeInputs.includes('elec-resistance') && !isNaN(R);
    const hasP = activeInputs.includes('elec-power') && !isNaN(P);

    const activeCount = [hasV, hasI, hasR, hasP].filter(Boolean).length;
    if (activeCount < 2) {
      statusVal.innerHTML = '<span class="status-waiting">Awaiting valid values...</span>';
      return;
    }

    if (hasV && hasI) {
      R = V / I;
      P = V * I;
    } else if (hasV && hasR) {
      I = V / R;
      P = (V * V) / R;
    } else if (hasV && hasP) {
      I = P / V;
      R = (V * V) / P;
    } else if (hasI && hasR) {
      V = I * R;
      P = I * I * R;
    } else if (hasI && hasP) {
      V = P / I;
      R = P / (I * I);
    } else if (hasR && hasP) {
      V = Math.sqrt(P * R);
      I = Math.sqrt(P / R);
    }

    if (!hasV) { vInput.value = V.toFixed(3); vInput.classList.add('calculated-field'); }
    if (!hasI) { iInput.value = I.toFixed(3); iInput.classList.add('calculated-field'); }
    if (!hasR) { rInput.value = R.toFixed(3); rInput.classList.add('calculated-field'); }
    if (!hasP) { pInput.value = P.toFixed(3); pInput.classList.add('calculated-field'); }

    statusVal.innerHTML = '<span class="status-success">Matrix Solved</span>';
  }
}

/**
 * --------------------------------------------------------------------------
 * Card: Trip Speed / Time / Distance Solver (Ohm's Law Queue Pattern)
 * --------------------------------------------------------------------------
 */
function initTripCalculator() {
  const dInput = document.getElementById('trip-distance');
  const tInput = document.getElementById('trip-time');
  const sInput = document.getElementById('trip-speed');
  const statusVal = document.getElementById('trip-status-val');

  const inputs = [dInput, tInput, sInput];
  let activeInputs = [];

  inputs.forEach(input => {
    if (input) {
      input.addEventListener('input', (e) => {
        const val = e.target.value.trim();
        const id = e.target.id;

        if (val !== '') {
          activeInputs = activeInputs.filter(item => item !== id);
          activeInputs.push(id);
        } else {
          activeInputs = activeInputs.filter(item => item !== id);
        }

        if (activeInputs.length > 2) {
          activeInputs.shift();
        }

        solveTrip();
      });
    }
  });

  function solveTrip() {
    inputs.forEach(input => {
      input.classList.remove('calculated-field');
      if (!activeInputs.includes(input.id)) {
        input.value = '';
      }
    });

    if (activeInputs.length < 2) {
      statusVal.innerHTML = '<span class="status-waiting">Awaiting input (need 2)...</span>';
      return;
    }

    let D = parseFloat(dInput.value);
    let T = parseFloat(tInput.value);
    let S = parseFloat(sInput.value);

    const hasD = activeInputs.includes('trip-distance') && !isNaN(D);
    const hasT = activeInputs.includes('trip-time') && !isNaN(T);
    const hasS = activeInputs.includes('trip-speed') && !isNaN(S);

    const activeCount = [hasD, hasT, hasS].filter(Boolean).length;
    if (activeCount < 2) {
      statusVal.innerHTML = '<span class="status-waiting">Awaiting valid values...</span>';
      return;
    }

    if (hasD && hasT) {
      if (T <= 0) {
        statusVal.innerHTML = '<span class="status-waiting" style="color: red;">Error: Time must be > 0</span>';
        return;
      }
      S = D / T;
    } else if (hasD && hasS) {
      if (S <= 0) {
        statusVal.innerHTML = '<span class="status-waiting" style="color: red;">Error: Speed must be > 0</span>';
        return;
      }
      T = D / S;
    } else if (hasS && hasT) {
      D = S * T;
    }

    if (!hasD) { dInput.value = D.toFixed(2); dInput.classList.add('calculated-field'); }
    if (!hasT) { tInput.value = T.toFixed(2); tInput.classList.add('calculated-field'); }
    if (!hasS) { sInput.value = S.toFixed(2); sInput.classList.add('calculated-field'); }

    statusVal.innerHTML = '<span class="status-success">Kinematics Solved</span>';
  }
}

/**
 * --------------------------------------------------------------------------
 * Card: Fuel Consumption Matrix (Bidirectional Conversion)
 * --------------------------------------------------------------------------
 */
function initFuelCalculator() {
  const lInput = document.getElementById('fuel-l100');
  const mInput = document.getElementById('fuel-mpg');
  const statusVal = document.getElementById('fuel-status-val');
  const CONSTANT = 235.214583;

  if (lInput && mInput) {
    lInput.addEventListener('input', () => {
      lInput.classList.remove('calculated-field');
      mInput.classList.remove('calculated-field');
      
      const L100 = parseFloat(lInput.value);
      if (isNaN(L100) || L100 <= 0) {
        mInput.value = '';
        statusVal.innerHTML = '<span class="status-waiting">Awaiting valid L/100km...</span>';
        return;
      }
      
      const MPG = CONSTANT / L100;
      mInput.value = MPG.toFixed(3);
      mInput.classList.add('calculated-field');
      statusVal.innerHTML = `<span class="status-success">Solved: ${L100} L/100km = ${MPG.toFixed(3)} MPG</span>`;
    });

    mInput.addEventListener('input', () => {
      lInput.classList.remove('calculated-field');
      mInput.classList.remove('calculated-field');
      
      const MPG = parseFloat(mInput.value);
      if (isNaN(MPG) || MPG <= 0) {
        lInput.value = '';
        statusVal.innerHTML = '<span class="status-waiting">Awaiting valid MPG...</span>';
        return;
      }
      
      const L100 = CONSTANT / MPG;
      lInput.value = L100.toFixed(3);
      lInput.classList.add('calculated-field');
      statusVal.innerHTML = `<span class="status-success">Solved: ${MPG} MPG = ${L100.toFixed(3)} L/100km</span>`;
    });
  }
}

/**
 * --------------------------------------------------------------------------
 * Card: Item Material Cost Splitter
 * --------------------------------------------------------------------------
 */
function initCostSplitter() {
  const costAInput = document.getElementById('cost-a');
  const costBInput = document.getElementById('cost-b');
  const opSelect = document.getElementById('cost-op');
  const qtyInput = document.getElementById('cost-qty');
  const statusVal = document.getElementById('cost-status-val');

  const inputs = [costAInput, costBInput, opSelect, qtyInput];

  inputs.forEach(input => {
    if (input) {
      input.addEventListener('input', calculateCost);
    }
  });

  function calculateCost() {
    const costA = parseFloat(costAInput.value);
    const costB = parseFloat(costBInput.value);
    const op = opSelect.value;
    const qty = parseFloat(qtyInput.value);

    if (isNaN(costA) || costA < 0 || isNaN(costB) || costB < 0 || isNaN(qty) || qty <= 0) {
      statusVal.innerHTML = '<span class="status-waiting">Awaiting input...</span>';
      return;
    }

    let subtotal = 0;
    if (op === 'multiply') {
      subtotal = costA * costB;
    } else if (op === 'divide') {
      if (costB === 0) {
        statusVal.innerHTML = '<span class="status-waiting" style="color: red;">Error: Cannot divide by zero</span>';
        return;
      }
      subtotal = costA / costB;
    }

    const unitCost = subtotal / qty;
    statusVal.innerHTML = `<span class="status-success">$${unitCost.toFixed(4)}</span> <span style="color: var(--text-muted)">/ unit (Subtotal: $${subtotal.toFixed(2)})</span>`;
  }
}
