import React from 'react'
import NavBar from '../../components/nav/NavBar'
import ToggleProvider from '../../components/nav/toggle/ToggleContext'
import styles from './Gallery.module.css'
import Gallery_content from '../../components/gallery_content/Gallery_content'
import Services from '../../components/services/Services'
import '../../components/button/Button.module.css'
import Intro from '../../components/intro/Intro'
import img1 from '../../assets/section_img/Image.png'

function Gallery(){
    return(
        <div className={styles.body}>
        <ToggleProvider>
        <NavBar/>
        </ToggleProvider>
        <h1 className={styles.heading1}>GALLERY</h1>
        <div className={styles.outerDiv}>
            <div className={styles.textOrganizer}>
                <p className={styles.caption1}>SEASONAL ARRANGEMENTS</p>
            </div>
            <Gallery_content/>
        </div>
        <div className={styles.outerDiv}>
            <div className={styles.textOrganizer}>
                <p className={styles.caption1}>SERVICES</p>
            </div>
            <Services/>
        </div>
        <Intro title={"Discover how we can add a touch of natural beauty to your next event."} text={"WORK WITH US"}/>
        <img src={img1} alt="flower" className="big_flower"/>

        </div>
    )
}

export default Gallery