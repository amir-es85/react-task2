import style from './style/section3.module.css'
import data from './carddata3'
import Card3 from './card3'

export default function Section3(){
    return(
       <div className={style.section}>
<h2 className={style.title}>Navigate through our Pages</h2>
<p className={style.caption}>Your gateway to discovering a wealth of valuable information about our kindergarten school, Feel free to explore and learn more about the enriching experiences that await your child at our kindergarten school</p>

         <div className={style.parentcard}>
           {data.map((item)=>(
        <Card3 key={item.id} {...item}></Card3>    
           ))}
        </div>
       </div>
    )

}