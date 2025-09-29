import KidneyDiseaseForm from './components/KidneyDiseaseForm/KidneyDiseaseForm';
import './components/KidneyDiseaseForm/KidneyDiseaseForm.css'
import '/src/App.css'

function App(){
  return (
    <div className='layout'>
      <h1>Chronic Kidney Disease Prediction</h1>
      <KidneyDiseaseForm />
    </div>
  );
}

export default App