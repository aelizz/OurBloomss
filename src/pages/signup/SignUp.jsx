import React from 'react'
import NavBar from '../../components/nav/NavBar'
import ToggleProvider from '../../components/nav/toggle/ToggleContext'
import styles from './SignUp.module.css'
import SignupRight from '../../components/signup_right/SignupRight'
import img from '../../assets/left_img/Image (1).png'

function SignUp() {
    return (
        <div className={styles.body}>
            <ToggleProvider>
                <NavBar />
            </ToggleProvider>
            <div className={styles.signn}>
                <img src={img} alt="flower" className={styles.right_img} />
                <SignupRight />
            </div>
        </div>
    )
}

export default SignUp