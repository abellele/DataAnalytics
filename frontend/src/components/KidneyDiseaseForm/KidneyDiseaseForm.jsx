import { useState } from 'react';
import axios from 'axios';
import './KidneyDiseaseForm.css';


const fieldLabels = {
  SocioeconomicStatus: 'What is your socioeconomic status?',
  EducationLevel: 'What is your highest level of education?',
  BMI: 'What is your Body Mass Index (BMI)?',
  Smoking: 'Do you currently smoke?',
  PhysicalActivity: 'How many hours per week do you engage in physical activity?',
  FamilyHistoryKidneyDisease: 'Do you have a family history of kidney disease?',
  FamilyHistoryHypertension: 'Do you have a family history of high blood pressure (hypertension)?',
  UrinaryTractInfections: 'Have you had any urinary tract infections (UTIs)?',
  SystolicBP: 'What is your systolic blood pressure (mmHg)?',
  DiastolicBP: 'What is your diastolic blood pressure (mmHg)?',
  FastingBloodSugar: 'What is your fasting blood sugar level (mg/dL)?',
  HbA1c: 'What is your Hemoglogin A1c (HbA1c) (%)?',
  SerumCreatinine: 'What is your serum creatinine level (mg/dL)?',
  BUNLevels: 'What is your Blood Urea Nitrogen (BUN) level (mg/dL)?',
  GFR: 'What is your Glomerular Filtration Rate (GFR)?',
  ProteinInUrine: 'How much protein is present in your urine (g/day)?',
  SerumElectrolytesSodium: 'What is your serum sodium level (mEq/L)?',
  SerumElectrolytesPotassium: 'What is your serum potassium level (mEq/L)?',
  HemoglobinLevels: 'What is your hemoglobin level (g/dL)?',
  CholesterolTotal: 'What is your total cholesterol level (mg/dL)?',
  CholesterolHDL: 'What is your High-Density Lipoprotein (good) cholesterol level (mg/dL)?',
  Diuretics: 'Are you currently using diuretics?',
  Edema: 'Are you experiencing swelling (edema)?',
  NauseaVomiting: 'How Frequent do you feel nauseated or vomiting?',
  MuscleCramps: 'How Frequent do you experience muscle cramps per week?',
  Itching: 'Do you often experience itching? If So What Level Do You Consider Your Itching (0 - 10)?'
};


const numericalFields = [
  'BMI', 'PhysicalActivity', 'SystolicBP', 'DiastolicBP',
  'FastingBloodSugar', 'HbA1c', 'SerumCreatinine', 'BUNLevels',
  'GFR', 'ProteinInUrine', 'SerumElectrolytesSodium', 'SerumElectrolytesPotassium',
  'HemoglobinLevels', 'CholesterolTotal', 'CholesterolHDL',
  'NauseaVomiting', 'MuscleCramps', 'Itching'
];

const binaryFields = [
  'Smoking', 'FamilyHistoryKidneyDisease', 'FamilyHistoryHypertension',
  'UrinaryTractInfections', 'Diuretics', 'Edema'
];

const categoricalOptions = {
  SocioeconomicStatus: [
    { value: '0', label: 'Low' },
    { value: '1', label: 'Middle' },
    { value: '2', label: 'High' }
  ],
  EducationLevel: [
    { value: '0', label: 'None' },
    { value: '1', label: 'High School' },
    { value: '2', label: "Bachelor's" },
    { value: '3', label: 'Higher' }
  ]
};

function KidneyDiseaseForm() {
  const [features, setFeatures] = useState({
    SocioeconomicStatus: '',
    EducationLevel: '',
    BMI: '',
    Smoking: '',
    PhysicalActivity: '',
    FamilyHistoryKidneyDisease: '',
    FamilyHistoryHypertension: '',
    UrinaryTractInfections: '',
    SystolicBP: '',
    DiastolicBP: '',
    FastingBloodSugar: '',
    HbA1c: '',
    SerumCreatinine: '',
    BUNLevels: '',
    GFR: '',
    ProteinInUrine: '',
    SerumElectrolytesSodium: '',
    SerumElectrolytesPotassium: '',
    HemoglobinLevels: '',
    CholesterolTotal: '',
    CholesterolHDL: '',
    Diuretics: '',
    Edema: '',
    NauseaVomiting: '',
    MuscleCramps: '',
    Itching: ''
  });

  const [prediction, setPrediction] = useState('');

  const handleChange = (e) => {
    setFeatures({ ...features, [e.target.name]: e.target.value });
  };

  const [confidence, setConfidence] = useState(null);  

    const handleSubmit = async (e) => {
    e.preventDefault();
    const parsedFeatures = {};
    Object.keys(features).forEach((key) => {
        parsedFeatures[key] = parseFloat(features[key]);
    });

    try {
        const response = await axios.post('http://localhost:5000/predict', {
        features: parsedFeatures
        });
        setPrediction(response.data.prediction);
        setConfidence(response.data.confidence);  // NEW
    } catch (error) {
        console.error(error);
        alert('Failed to predict!');
    }
    };


  return (
    <div className='form-container'>
      <form onSubmit={handleSubmit} className='prediction-form'>
        {Object.keys(features).map((key) => (
          <div key={key} className='form-group'>
            <label className='form-label'>{fieldLabels[key]}</label>
            {categoricalOptions[key] ? (
              <select name={key} value={features[key]} onChange={handleChange} required className='form-select'>
                <option value="" disabled hidden></option>
                {categoricalOptions[key].map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            ) : binaryFields.includes(key) ? (
              <select name={key} value={features[key]} onChange={handleChange} required className='form-select'>
                <option value="" disabled hidden></option>
                <option value="1">Yes</option>
                <option value="0">No</option>
              </select>
            ) : (
              <input
                type="number"
                name={key}
                value={features[key]}
                onChange={handleChange}
                required
                step="any"
                className='form-input'
              />
            )}
          </div>
        ))}
        <button type="submit" className='submit-button'>Predict</button>
      </form>
      {prediction !== '' && (
        <div className='result-box'> 
            <h3 className='result-text'>Prediction Result: {prediction === 1 ? 'CKD Detected' : 'No CKD Detected'}</h3>
            {confidence !== null && <p className='result-text-accuracy'>Confidence: {confidence}%</p>}
        </div>
        )}

    </div>
  );
}

export default KidneyDiseaseForm;
