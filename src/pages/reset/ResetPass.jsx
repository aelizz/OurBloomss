import React from 'react'
import NavBar from '../../components/nav/NavBar'
import ToggleProvider from '../../components/nav/toggle/ToggleContext'
import styles from './ResetPass.module.css'
import ResetForm from '../../components/resetForm/ResetForm'
import img from '../../assets/left_img/Image (1).png'

function ResetPass() {
    return (
        <div className={styles.body}>
            <ToggleProvider>
                <NavBar />
            </ToggleProvider>
            
            <div className={styles.signn}>
                <img src={img} alt="flower" className={styles.right_img} />
                <ResetForm />
            </div>
        </div>
    )
}

export default ResetPass