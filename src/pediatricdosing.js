import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './pharmacy.css'

var decimalRegex = '[0-9]+([\.][0-9]+)?'

function PediatricDosing() {
  const { t } = useTranslation();
  const [state, setState] = useState({
    // Young's Rule
    age: '',
    adultDose: '',
    youngsRuleDose: 0,
    
    // Fried's Rule
    ageMonths: '',
    friedsAdultDose: '',
    friedsRuleDose: 0,
    
    // BSA-Based Dosing
    bsa: '',
    dosePerM2: '',
    bsaDose: 0,
  });

  // Young's Rule: (age / (age + 12)) * adultDose
  const handleYoungsRuleChange = (newState) => {
    if (newState.age && newState.adultDose) {
      const age = parseFloat(newState.age)
      const adultDose = parseFloat(newState.adultDose)
      const youngsRuleDose = ((age / (age + 12)) * adultDose).toFixed(2)
      setState({ ...newState, youngsRuleDose: youngsRuleDose })
    } else {
      setState(newState)
    }
  }

  const handleAgeChange = (event) => {
    const newState = { ...state, age: event.target.value }
    handleYoungsRuleChange(newState)
  }

  const handleAdultDoseChange = (event) => {
    const newState = { ...state, adultDose: event.target.value }
    handleYoungsRuleChange(newState)
  }

  // Fried's Rule: (ageMonths / 150) * adultDose
  const handleFriedsRuleChange = (newState) => {
    if (newState.ageMonths && newState.friedsAdultDose) {
      const ageMonths = parseFloat(newState.ageMonths)
      const adultDose = parseFloat(newState.friedsAdultDose)
      const friedsRuleDose = ((ageMonths / 150) * adultDose).toFixed(2)
      setState({ ...newState, friedsRuleDose: friedsRuleDose })
    } else {
      setState(newState)
    }
  }

  const handleAgeMonthsChange = (event) => {
    const newState = { ...state, ageMonths: event.target.value }
    handleFriedsRuleChange(newState)
  }

  const handleFriedsAdultDoseChange = (event) => {
    const newState = { ...state, friedsAdultDose: event.target.value }
    handleFriedsRuleChange(newState)
  }

  // BSA-Based Dosing: bsa * dosePerM2
  const handleBSADoseChange = (newState) => {
    if (newState.bsa && newState.dosePerM2) {
      const bsa = parseFloat(newState.bsa)
      const dosePerM2 = parseFloat(newState.dosePerM2)
      const bsaDose = (bsa * dosePerM2).toFixed(2)
      setState({ ...newState, bsaDose: bsaDose })
    } else {
      setState(newState)
    }
  }

  const handleBSAChange = (event) => {
    const newState = { ...state, bsa: event.target.value }
    handleBSADoseChange(newState)
  }

  const handleDosePerM2Change = (event) => {
    const newState = { ...state, dosePerM2: event.target.value }
    handleBSADoseChange(newState)
  }

  return (
    <div>
      <div className='equation'>
        <div className='MathHeader'>{t('youngsRule')}</div>
        <div className='equation-body'>
          <form className='equation-left'>
            <input type='number' pattern={decimalRegex} placeholder={t('ageYears')} value={state.age} onChange={handleAgeChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('adultDoseMg')} value={state.adultDose} onChange={handleAdultDoseChange} />
            <div>{t('youngsRuleFormula')}</div>
          </form>
          <div className='equation-right'>{state.youngsRuleDose} mg</div>
        </div>
      </div>

      <div className='equation'>
        <div className='MathHeader'>{t('friedsRule')}</div>
        <div className='equation-body'>
          <form className='equation-left'>
            <input type='number' pattern={decimalRegex} placeholder={t('ageMonths')} value={state.ageMonths} onChange={handleAgeMonthsChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('adultDoseMg')} value={state.friedsAdultDose} onChange={handleFriedsAdultDoseChange} />
            <div>{t('friedsRuleFormula')}</div>
          </form>
          <div className='equation-right'>{state.friedsRuleDose} mg</div>
        </div>
      </div>

      <div className='equation'>
        <div className='MathHeader'>{t('bsaBasedDosing')}</div>
        <div className='equation-body'>
          <form className='equation-left'>
            <input type='number' pattern={decimalRegex} placeholder={t('bsaM2')} value={state.bsa} onChange={handleBSAChange} />
            <input type='number' pattern={decimalRegex} placeholder={t('dosePerM2')} value={state.dosePerM2} onChange={handleDosePerM2Change} />
            <div>{t('bsaBasedDosingFormula')}</div>
          </form>
          <div className='equation-right'>{state.bsaDose} mg</div>
        </div>
      </div>
    </div>
  )
}

export default PediatricDosing;
