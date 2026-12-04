import React from 'react'
import NavBar from '../../components/nav/NavBar'
import ToggleProvider from '../../components/nav/toggle/ToggleContext'
import styles from './Login.module.css'
import LoginRight from '../../components/login_right/LoginRight'
import img from '../../assets/left_img/Image 01.png'

function Login() {
    return (
        <div className={styles.body}>
            <ToggleProvider>
                <NavBar />
            </ToggleProvider>
            <div className={styles.signn}>
                <img src={img} alt="flower" className={styles.right_img} />
                <LoginRight />
            </div>
        </div>
    )
}

export default Login