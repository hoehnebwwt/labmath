import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './pharmacy.css'

var decimalRegex = '[0-9]+([\.][0-9]+)?'

function Electrolytes() {
  const { t } = useTranslation();
  const [state, setState] = useState({
    // Serum Osmolality
    sodium: '',
    glucose: '',
    bun: '',
    osmolality: 0,
    
    // Anion Gap
    agSodium: '',
    chloride: '',
    bicarbonate: '',
    anionGap: 0,
    
    // Corrected Sodium
    measuredSodium: '',
    correctionGlucose: '',
    correctedSodium: 0,
  });

  // Serum Osmolality: 2 * sodium + glucose / 18 + bun / 2.8
  const handleOsmolalityChange = (newState) => {
    if (newState.sodium && newState.glucose && newState.bun) {
      const sodium = parseFloat(newState.sodium)
      const glucose = parseFloat(newState.glucose)
      const bun = parseFloat(newState.bun)
      const osmolality = (2 * sodium + glucose / 18 + bun / 2.8).toFixed(2)
      setState({ ...newState, osmolality: osmolality })
    } else {
      setState(newState)
    }
  }

  const handleSodiumChange = (event) => {
    const newState = { ...state, sodium: event.target.value }
    handleOsmolalityChange(newState)
  }

  const handleGlucoseChange = (event) => {
    const newState = { ...state, glucose: event.target.value }
    handleOsmolalityChange(newState)
  }

  const handleBunChange = (event) => {
    const newState = { ...state, bun: event.target.value }
    handleOsmolalityChange(newState)
  }

  // Anion Gap: sodium - (chloride + bicarbonate)
  const handleAnionGapChange = (newState) => {
    if (newState.agSodium && newState.chloride && newState.bicarbonate) {
      const sodium = parseFloat(newState.agSodium)
      const chloride = parseFloat(newState.chloride)
      const bicarbonate = parseFloat(newState.bicarbonate)
      const anionGap = (sodium - (chloride + bicarbonate)).toFixed(2)
      setState({ ...newState, anionGap: anionGap })
    } else {
      setState(newState)
    }
  }

  const handleAGSodiumChange = (event) => {
    const newState = { ...state, agSodium: event.target.value }
    handleAnionGapChange(newState)
  }

  const handleChlorideChange = (event) => {
    const newState = { ...state, chloride: event.target.value }
    handleAnionGapChange(newState)
  }

  const handleBicarbonateChange = (event) => {
    const newState = { ...state, bicarbonate: event.target.value }
    handleAnionGapChange(newState)
  }

  // Corrected Sodium: measuredSodium + 0.016 * (glucose - 100)
  const handleCorrectedSodiumChange = (newState) => {
    if (newState.measuredSodium && newState.correctionGlucose) {
      const measuredSodium = parseFloat(newState.measuredSodium)
      const glucose = parseFloat(newState.correctionGlucose)
      const correctedSodium = (measuredSodium + 0.016 * (glucose - 100)).toFixed(2)
      setState({ ...newState, correctedSodium: correctedSodium })
    } else {
      setState(newState)
    }
  }

  const handleMeasuredSodiumChange = (event) => {
    const newState = { ...state, measuredSodium: event.target.value }
    handleCorrectedSodiumChange(newState)
  }

  const handleCorrectionGlucoseChange = (event) => {
    const newState = { ...state, correctionGlucose: event.target.value }
    handleCorrectedSodiumChange(newState)
  }

  return (
    <div>
      <div className='equation'>
        <div className='MathHeader'>{t('osmolality')}</div>
        <div className='equation-body'>
          <form className='equation-left'>
            <input type='number' pattern={decimalRegex} placeholder={t('sodiumMEq')} value={state.sodium} onChange={handleSodiumChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('glucoseMgDl')} value={state.glucose} onChange={handleGlucoseChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('bunMgDl')} value={state.bun} onChange={handleBunChange} />
            <div>{t('osmolalityFormula')}</div>
          </form>
          <div className='equation-right'>{state.osmolality} mOsm/kg</div>
        </div>
      </div>

      <div className='equation'>
        <div className='MathHeader'>{t('anionGap')}</div>
        <div className='equation-body'>
          <form className='equation-left'>
            <input type='number' pattern={decimalRegex} placeholder={t('sodiumMEq')} value={state.agSodium} onChange={handleAGSodiumChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('chlorideMEq')} value={state.chloride} onChange={handleChlorideChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('bicarbonateHCO3')} value={state.bicarbonate} onChange={handleBicarbonateChange} />
            <div>{t('anionGapFormula')}</div>
          </form>
          <div className='equation-right'>{state.anionGap} mEq/L</div>
        </div>
      </div>

      <div className='equation'>
        <div className='MathHeader'>{t('correctedSodium')}</div>
        <div className='equation-body'>
          <form className='equation-left'>
            <input type='number' pattern={decimalRegex} placeholder={t('measuredSodiumMEq')} value={state.measuredSodium} onChange={handleMeasuredSodiumChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('glucoseMgDl')} value={state.correctionGlucose} onChange={handleCorrectionGlucoseChange} />
            <div>{t('correctedSodiumFormula')}</div>
          </form>
          <div className='equation-right'>{state.correctedSodium} mEq/L</div>
        </div>
      </div>
    </div>
  )
}

export default Electrolytes;
