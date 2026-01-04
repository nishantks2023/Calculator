import { useState } from 'react'
import styles from './App.module.css'
import Button from './Button'
import Display from './Components/Display'

function App() {
  const [calVal, setcalVal] = useState("");

  const onButtonClick = (buttonText) => {
    if (buttonText === "C") {
      setcalVal("");
    } else if (buttonText === "=") {
      const result = eval(calVal);
      setcalVal(result);
    } else {
      const newDisplayValue = calVal + buttonText;
      setcalVal(newDisplayValue)
    }
  }

  return (
    <div className={styles.calculator}>
      <Display displayValue={calVal} />
      <Button onButtonClick={onButtonClick} />
    </div>
  )
}

export default App
