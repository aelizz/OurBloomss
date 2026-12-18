import './PassForm.css'
import { supabase } from '../../supabaseClient.js'
import { Link, NavLink } from 'react-router'
import { useState } from 'react'

function PassForm() {
    const [email, setEmail] = useState('')


    const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
        alert('Please fill in the email address.');
        return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: "http://127.0.0.1:5175/reset"
    });

    if (error) {
        console.error(error.message);
        alert(`Error: ${error.message}`);
    } else {
        alert('Email sent! Check your email.');
    }
};


    return (
        <div className="middle">
            <h1 className="heading1">Forgot Password?</h1>
            <div className="text">
                <p className="paragraph1">Enter email address to reset password</p>
            </div>
            <form className="form" onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="Email Address"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button className="submitb" type="submit">Reset Password</button>
            </form>
        </div>
    )
}
export default PassForm
