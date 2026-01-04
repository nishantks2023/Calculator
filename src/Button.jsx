import styles from "./Button.module.css"

const Button = ({ onButtonClick }) => {
  const buttonclassName = ['C', '1', '2', '+', '3', '4', '-', '5', '6', '*', '7', '8', '/', '.', '9', '=', '0']

  return (
    <div className={styles.buttonsContainer}>
      {buttonclassName.map((buttonclassName) => (<button key={buttonclassName} className={styles.button} onClick={() => onButtonClick(buttonclassName)}>{buttonclassName}</button>))}
    </div>
  );
};

export default Button 