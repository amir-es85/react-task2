import style from './foter.module.css'
export default function Foter() {
    return (
        <section className={style.section}>
            <div className={style.parent}>
                <div className={style.leftparent}>
                    <div className={style.lefttop}><img src="/Logo.png" alt="" /><p>We believe in the power of play to foster creativity, problem-solving skills, and imagination.</p></div>
                    
                    <div className={style.leftbotom}><p>hello@littlelearners.com</p>
                        <p>+91 91813 23 2309</p>
                        <p>Somewhere in the World</p></div>
                </div>


                <div className={style.rightparent}>
                    <div className={style.item}>
                        <p className={style.title3}>Home</p>
                        <p>Features</p>
                        <p>Our Testimonials</p>
                        <p>FAQ</p>
                    </div>
                    <div className={style.item}>
                        <p className={style.title3}>About Us</p>
                        <p>Our Mission</p>
                        <p>Our Vission</p>
                        <p>Awards and Recognitions</p>
                        <p>History</p>
                        <p>Teachers</p>
                    </div>
                    <div className={style.item}>
                        <p className={style.title3}>Academics</p>
                        <p>Special Features</p>
                        <p>Gallery</p>
                    </div>
                    <div className={style.item}>
                        <p className={style.title3}>Contact Us</p>
                        <p>Information</p>
                        <p>Map & Direction</p>
                    </div>
                </div>
            </div>




            <div>
                <div className={style.botom}>
                    <div className={style.txt}><p>Terms of Service</p><p>Privacy Policy</p><p>Cookie Policy</p></div>
                    <div className={style.btn}><button onClick={()=>{alert("لعنت به ریکت")}}><img src="/Button.png" alt="" /></button><button><img src="/Button (1).png" alt="" /></button> <button><img src="/Button (2).png" alt="" /></button></div>
                </div>
                <p className={style.end}>Copyright © [2023] Little Learners Academy. All rights reserved.</p>
            </div>
        </section>
    )
}