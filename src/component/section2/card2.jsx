import style from './style/card2.module.css';
export default function Card2({name , image , star , caption}){

return(
    <div className={style.card2}>
        <img src={image} alt="" />
        <h5>{name}</h5>
        <p>{star}</p>
        <p>{caption}</p>
    </div>
)

}