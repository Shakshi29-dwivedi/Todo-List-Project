import styles from "./WelcomeMessage.module.css";


const WelcomeMessage = ({todoItems}) => {
     console.log(todoItems);
     return (
          todoItems.length === 0 && <p className = {styles.Welcome}>Enjoy your Day</p>
     );
}

export default WelcomeMessage;