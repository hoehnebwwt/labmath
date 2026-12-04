import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import VolInput from './volinput';
import './simple.css'

var decimalRegex = '[0-9]+([\.][0-9]+)?'
var intRegex = '[0-9]+'

function Simple() {
  const { t } = useTranslation();
  const [state, setState] = useState({
    dextroseConcentration: '',
    volume: '',
    d70Total: 0,
    dextrose: 70,
    naclConcentation: '',
    volumeOfNACL234: 0,
    mEqperLiter: '',
    mLPotassiumChl: 0,
    sterileWaterVolume: 0,
    heparinnUnitsPerLiter: '',
    heparinTotal: 0,
    // Maintenance Fluids
    maintenanceWeight: '',
    maintenanceFluidsMlPerDay: '',
    // Infusion Rate
    infusionWeight: '',
    infusionDose: '',
    infusionConcentration: '',
    infusionRateMlPerHr: '',
    // Osmolarity
    osmolaritySodium: '',
    osmolarityGlucose: '',
    osmolarityPotassium: '',
    osmolarityChloride: '',
    osmolarityBicarbonate: '',
    osmolarityAdditives: '',
    osmolarityTotal: '',
  });

  const sterileWaterCalculation = (newState) => {
    var d70Total = ((newState.volume * newState.dextroseConcentration)/newState.dextrose).toFixed(2)
    var volumeOfNACL234 = ((newState.volume * newState.naclConcentation)/23.4).toFixed(2)
    var mLPotassiumChl = (newState.mEqperLiter * newState.volume) / 2000
    var heparinTotal = (newState.heparinnUnitsPerLiter * newState.volume) / 100000
    var sterileWaterVolume = (newState.volume - d70Total - volumeOfNACL234 - mLPotassiumChl - heparinTotal).toFixed(2)
    setState({
      ...newState,
      d70Total: d70Total,
      volumeOfNACL234: volumeOfNACL234,
      mLPotassiumChl: mLPotassiumChl,
      heparinTotal: heparinTotal,
      sterileWaterVolume: sterileWaterVolume,
    })
  }

  const handleDextroseConcentrationChange = (event) => {
    var dextroseConcentration = event.target.value
    const newState = {...state, dextroseConcentration: dextroseConcentration}
    sterileWaterCalculation(newState)
  }

  const handleNACLConcentrationChange = (event) => {
    var naclConcentation = event.target.value
    const newState = {...state, naclConcentation: naclConcentation}
    sterileWaterCalculation(newState)
  }

  const handleVolumeChange = (event) => {
    var volume = event.target.value
    const newState = {...state, volume: volume}
    sterileWaterCalculation(newState)
  }

  const handlemEqChange = (event) => {
    var meq = event.target.value
    const newState = {...state, mEqperLiter: meq}
    sterileWaterCalculation(newState)
  }

  const handleHerapinChange = (event) => {
    var heparinUnits = event.target.value
    const newState = {...state, heparinnUnitsPerLiter: heparinUnits}
    sterileWaterCalculation(newState)
  }

  const calculateMaintenanceFluids = (weight) => {
    if (!weight || weight <= 0) return '';
    let total = 0;
    if (weight <= 10) {
      total = weight * 100;
    } else if (weight <= 20) {
      total = (10 * 100) + ((weight - 10) * 50);
    } else {
      total = (10 * 100) + (10 * 50) + ((weight - 20) * 20);
    }
    return total.toFixed(2);
  }

  const handleMaintenanceWeightChange = (event) => {
    const weight = event.target.value;
    const newState = {...state, maintenanceWeight: weight};
    const maintenanceFluidsMlPerDay = calculateMaintenanceFluids(weight);
    setState({...newState, maintenanceFluidsMlPerDay});
  }

  const handleInfusionWeightChange = (event) => {
    const weight = event.target.value;
    const newState = {...state, infusionWeight: weight};
    calculateInfusionRate(newState);
  }

  const handleInfusionDoseChange = (event) => {
    const dose = event.target.value;
    const newState = {...state, infusionDose: dose};
    calculateInfusionRate(newState);
  }

  const handleInfusionConcentrationChange = (event) => {
    const concentration = event.target.value;
    const newState = {...state, infusionConcentration: concentration};
    calculateInfusionRate(newState);
  }

  const calculateInfusionRate = (newState) => {
    const weight = parseFloat(newState.infusionWeight);
    const dose = parseFloat(newState.infusionDose);
    const concentration = parseFloat(newState.infusionConcentration);
    
    if (weight && dose && concentration) {
      const rate = (((dose * weight) / concentration) * 60).toFixed(2);
      setState({...newState, infusionRateMlPerHr: rate});
    } else {
      setState({...newState, infusionRateMlPerHr: ''});
    }
  }

  const handleOsmolaritySodiumChange = (event) => {
    const sodium = event.target.value;
    const newState = {...state, osmolaritySodium: sodium};
    calculateOsmolarity(newState);
  }

  const handleOsmolarityGlucoseChange = (event) => {
    const glucose = event.target.value;
    const newState = {...state, osmolarityGlucose: glucose};
    calculateOsmolarity(newState);
  }

  const handleOsmolarityPotassiumChange = (event) => {
    const potassium = event.target.value;
    const newState = {...state, osmolarityPotassium: potassium};
    calculateOsmolarity(newState);
  }

  const handleOsmolarityChlorideChange = (event) => {
    const chloride = event.target.value;
    const newState = {...state, osmolarityChloride: chloride};
    calculateOsmolarity(newState);
  }

  const handleOsmolarityBicarbonateChange = (event) => {
    const bicarbonate = event.target.value;
    const newState = {...state, osmolarityBicarbonate: bicarbonate};
    calculateOsmolarity(newState);
  }

  const handleOsmolarityAdditivesChange = (event) => {
    const additives = event.target.value;
    const newState = {...state, osmolarityAdditives: additives};
    calculateOsmolarity(newState);
  }

  const calculateOsmolarity = (newState) => {
    const sodium = parseFloat(newState.osmolaritySodium) || 0;
    const glucose = parseFloat(newState.osmolarityGlucose) || 0;
    const potassium = parseFloat(newState.osmolarityPotassium) || 0;
    const chloride = parseFloat(newState.osmolarityChloride) || 0;
    const bicarbonate = parseFloat(newState.osmolarityBicarbonate) || 0;
    const additives = parseFloat(newState.osmolarityAdditives) || 0;
    
    // Only show result if at least one input has been entered
    if (sodium || glucose || potassium || chloride || bicarbonate || additives) {
      const total = (2 * sodium) + (glucose / 18) + potassium + chloride + bicarbonate + additives;
      setState({...newState, osmolarityTotal: total.toFixed(2)});
    } else {
      setState({...newState, osmolarityTotal: ''});
    }
  }

  return (
    <div className='labMathBody'>
      <div className='equation'>
        <div className='MathHeader'>{t('totalVolume')}</div>
        <div className='equation-body'>
          <form className='equation-left'>
              <input type='number' pattern={intRegex} placeholder={t('totalVolume')} value={state.volume} onChange={handleVolumeChange} />
          </form>
        </div>
      </div>
      <div className='equation'>
        <div className='MathHeader'>{t('dextrose')}</div>
        <div className='equation-body'>
          <form className='equation-left'>
            <input
              type='number' pattern={decimalRegex} placeholder={t('concentrationPct')} value={state.dextroseConcentration} onChange={handleDextroseConcentrationChange} />
            <div>
            (<VolInput volume={state.volume} />)

            </div>
          </form>
          <div className='equation-right'>{state.d70Total}</div>
        </div>
      </div>
      <div className='equation'>
        <div className='MathHeader'>{t('sodiumChloride')}</div>
          <div className='equation-body'>
          <form className='equation-left'>
            <input
              type='number' pattern={decimalRegex}
              placeholder={t('naclPct')} value={state.naclConcentation} onChange={handleNACLConcentrationChange} />
            <div>
            (<VolInput volume={state.volume} />)

            </div>
          </form>
          <div className='equation-right'>{state.volumeOfNACL234}</div>
        </div>
      </div>
      <div className='equation'>
        <div className='MathHeader'>{t('potassiumChloride')}</div>
        <div className='equation-body'>
          <form className='equation-left'>
            <input type='number' pattern={decimalRegex} placeholder={t('meqPerLiter')} value={state.mEqperLiter} onChange={handlemEqChange} />
            <div>
              (<VolInput volume={state.volume} />)
            </div>
        </form>
        <div className='equation-right'> {state.mLPotassiumChl}</div>

        </div>
      </div>
      <div className='equation'>
        <div className='MathHeader'>{t('heparin')}</div>
        <div className='equation-body'>
          <form className='equation-left'>
            <input
              type='number' pattern={decimalRegex}
              placeholder={t('unitsPerLiter')}
              value={state.heparinnUnitsPerLiter}
              onChange={handleHerapinChange} />
            <div>
            (<VolInput volume={state.volume} />)
            </div>
        </form>
        <div className='equation-right'> {state.heparinTotal}</div>

        </div>
      </div>
      <div className='equation'>
        <div className='MathHeader'>{t('sterileWater')}</div>
        <div className='equation-body'>
          <div className='equation-left'>{state.volume ? state.volume : 'TV'} - {state.d70Total} - {state.volumeOfNACL234} - {state.mLPotassiumChl} - {state.heparinTotal}</div>
          <div className='equation-right'>{state.sterileWaterVolume}</div>
        </div>
      </div>
      <div className='equation'>
        <div className='MathHeader'>{t('maintenanceFluids')}</div>
        <div className='equation-body'>
          <form className='equation-left'>
            <input type='number' pattern={decimalRegex} placeholder={t('weightKg')} value={state.maintenanceWeight} onChange={handleMaintenanceWeightChange} />
            <div>{t('maintenanceFluidsFormula')}</div>
          </form>
          <div className='equation-right'>{state.maintenanceFluidsMlPerDay} mL/day</div>
        </div>
      </div>
      <div className='equation'>
        <div className='MathHeader'>{t('infusionRate')}</div>
        <div className='equation-body'>
          <form className='equation-left'>
            <input type='number' pattern={decimalRegex} placeholder={t('weightKg')} value={state.infusionWeight} onChange={handleInfusionWeightChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('dosePerKgPerMin')} value={state.infusionDose} onChange={handleInfusionDoseChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('concentrationMcgPerMl')} value={state.infusionConcentration} onChange={handleInfusionConcentrationChange} />
            <div>{t('infusionRateFormula')}</div>
          </form>
          <div className='equation-right'>{state.infusionRateMlPerHr} mL/hr</div>
        </div>
      </div>
      <div className='equation'>
        <div className='MathHeader'>{t('osmolarity')}</div>
        <div className='equation-body'>
          <form className='equation-left'>
            <input type='number' pattern={decimalRegex} placeholder={t('sodiumMEqPerL')} value={state.osmolaritySodium} onChange={handleOsmolaritySodiumChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('glucoseMgPerDl')} value={state.osmolarityGlucose} onChange={handleOsmolarityGlucoseChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('potassiumMEqPerL')} value={state.osmolarityPotassium} onChange={handleOsmolarityPotassiumChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('chlorideMEqPerL')} value={state.osmolarityChloride} onChange={handleOsmolarityChlorideChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('bicarbonateHCO3MEqPerL')} value={state.osmolarityBicarbonate} onChange={handleOsmolarityBicarbonateChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('additivesMOsm')} value={state.osmolarityAdditives} onChange={handleOsmolarityAdditivesChange} />
            <div>{t('osmolarityFormula')}</div>
          </form>
          <div className='equation-right'>{state.osmolarityTotal} mOsm/L</div>
        </div>
      </div>
    </div>
  )
}

export default Simple;
