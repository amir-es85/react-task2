import styles from './style/card.module.css';
export default function Card({name , caption}){
return(
    <div className={styles.card}>
        <h3>{name}</h3>
        <p>{caption}</p>
    </div>
)}
