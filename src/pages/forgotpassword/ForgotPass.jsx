import React from 'react'
import NavBar from '../../components/nav/NavBar'
import ToggleProvider from '../../components/nav/toggle/ToggleContext'
import styles from './ForgotPass.module.css'
import PassForm from '../../components/passform/PassForm'
import img from '../../assets/left_img/Image 01.png'


function ForgotPass() {

    return (
        <div className={styles.body}>
            <ToggleProvider>
                <NavBar />
            </ToggleProvider>
            <div className={styles.signn}>
                <PassForm />
            </div>
        </div>
    )
}

export default ForgotPass