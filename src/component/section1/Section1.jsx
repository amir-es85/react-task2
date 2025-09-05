import style from "./style/section1.module.css";
import data from "./carddata"
import Card from "./card"

export default function Section1() {

    return (
        <div className={style.parent}>
            <h2 className={style.h1}>Our Benefits</h2>
            <p className={style.p}>With a dedicated team of experienced educators, state-of-the-art facilities, and a comprehensive curriculum, we aim to lay a strong foundation for your child's future.</p>
        <div className={style.section}>
{data.map((item=>(
    <Card key={item.id} {...item}></Card>
)))}
        </div>
        </div>

    )
}