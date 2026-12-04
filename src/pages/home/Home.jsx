import React from 'react'
import NavBar from '../../components/nav/NavBar'
import ToggleProvider from '../../components/nav/toggle/ToggleContext'
import Hero from '../../components/hero/Hero'
import styles from './Home.module.css'
import Intro from '../../components/intro/Intro'
import Carousel from '../../components/carousel/Carousel'
import Title from '../../components/title/Title'
import WhatWeDo from '../../components/whatwedo/WhatWeDo'
import img1 from '../../assets/under/Image-1.png'
import img2 from '../../assets/section_img/Image.png'


const Home = () => {
  return (
    <div className={styles.body}>
        <ToggleProvider>
        <NavBar/>
        </ToggleProvider>
        <Hero/>
        <Intro title={"We're Our Blooms® and we're here to help you find your floral story."} text={"WHO WE ARE"}/>
        <Carousel/>
        <Title/>
        <WhatWeDo/>
        <img src={img1} alt="flower" className={styles.purple_flower}/>
        <Intro title={"Discover how we can add a touch of natural beauty to your next event."} text={"WORK WITH US"}/>
        <img src={img2} alt="flower" className={styles.orange_flower}/>
    </div>
  )
}

export default Home