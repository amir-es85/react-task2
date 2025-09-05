import style from './style/cart3.module.css'

export default function Card3({title , caption}){
    return(

        <div className={style.card3}>
           <h3>{title}</h3> 
           <p>{caption}</p>
           <button onClick={()=>{alert("لعنت به ریکت")}}>Learn More </button>
        </div>

    )
}