import React from 'react';
import './index.css'
import underweightImg from './assets/underweight.png'
import healthy from './assets/healthy.png'
import overweight from './assets/overweight.png'


function App() {
  //state
  const [weight, setWeight] = React.useState(0)
  const [height, setHeight] = React.useState(0)
  const [bmi, setBMI] = React.useState("")
  const [message, setMessage] = React.useState("")

  let imgSrc;

  if(bmi < 1){
    imgSrc = null
  }
  else if(bmi < 25){
    imgSrc = underweightImg
  }
  else if(bmi >= 30){
    imgSrc = healthy
  }
  else{
    imgSrc = overweight
  }

  const countBmi = (event) => {
    // prevent submitting
    event.preventDefault()
    if(weight === 0 || height === 0){
      alert('Please enter a valid weight and height')
    }
    else{
      let bmi = (weight / (height * height) * 703)
      setBMI(bmi.toFixed(1))
      //logic for message
      if(bmi < 25){
        setMessage('You are underweight')
      }
      else if(bmi >= 25 && bmi < 30){
        setMessage('You are a healthy weight')
      }
      else{
        setMessage('You are overweight')
      }
    }
  }

  let reload = () => {
    window.location.reload()
  }

  return (
    <div className="app">
      <div className='container'>
        <h2 className='center'>BMI Calculator</h2>
        <form onSubmit={countBmi}>
          <div>
            <label>Weight(lbs)</label>
            <input value={weight} onChange={(e) => setWeight(e.target.value)}/>
          </div>
          <div>
            <label>Height(inches)</label>
            <input value={height} onChange={(e) => setHeight(e.target.value)}/>
            <div>
            <button className='btn' type='submit'>Submit</button>
            <button className='btn btn-outline' type='submit' onClick={reload}>Reload</button>
            </div>
          </div>
        </form>
        <div className='center'>
          <h3>Your BMI is: {bmi}</h3>
          <p>{message}</p>
          <div className='img-container'>
            <img src={imgSrc} alt='' />
          </div>
        </div>
      </div>
  
    </div>
  );
}

export default App;
