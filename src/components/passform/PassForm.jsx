import './PassForm.css'
import { supabase } from '../../supabaseClient.js'
import { Link, NavLink } from 'react-router'
import { useState } from 'react'

function PassForm() {

    const [email, setEmail] = useState('')


    return (
        <div className="middle">
            <h1 className="heading1">Forgot Password?</h1>
            <div className="text">
                <p className="paragraph1">Enter email address to reset password</p>
            </div>
            <form className="form" onSubmit={async (e) => {
                e.preventDefault()
                const { data, error } = await supabase.auth.resetPasswordForEmail(
                    email,
                );
                if(error){
                    console.log(error.message)
                }

            }}>
                <input type="email" placeholder="Email Address" onChange={(e)=>{
                    setEmail(e.target.value)
                }}/>
                <button className="submitb" type="submit"> Send Reset Email</button>
            </form>
        </div>
    )
}
export default PassForm