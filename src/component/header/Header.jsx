import style from './header.module.css'

export default function Header() {
    return (
        <div className={style.header}>
            <img src="/Image Container.png" alt="" />
            <div><p>Welcome to Little Learners Academy</p>
                <h2>Where Young Minds Blossom and <span>Dreams Take Flight.</span> </h2>
                <p>Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!</p>
            </div>

        </div>
    )
}