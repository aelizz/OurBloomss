import React from 'react'
import NavBar from '../../components/nav/NavBar'
import ToggleProvider from '../../components/nav/toggle/ToggleContext'
import Hero from '../../components/hero/Hero'
import Author_info from '../../components/about_entire/About_entire'
import styles from './About.module.css'

function About(){
    return(
        <div className={styles.body}>
        <ToggleProvider>
        <NavBar/>
        </ToggleProvider>
        <h1 className={styles.heading1}>ABOUT</h1>
        <div className={styles.outerDiv}>
            <div className={styles.textOrganizer}>
                <p className={styles.caption}>OUR STORY</p>
            </div>
            <Author_info/>
        </div>
    </div>
    )
}
export default About