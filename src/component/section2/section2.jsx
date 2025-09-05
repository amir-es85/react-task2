import data from './section2data'
import Card2 from './card2';
import style from './style/section2.module.css'

export default function Section2(){
    return(
        <div className={style.section}>
        <h2 className={style.title}>Our Testimonials</h2>
        <p className={style.caption}>Our testimonials are heartfelt reflections of the nurturing environment we provide, where children flourish both academically and emotionally.</p>
        <div className={style.parrent}>
            {data.map((item)=>(
<Card2 key={item.id} {...item}></Card2>
            ))}
        </div>
    </div>
    )
}