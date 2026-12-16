import './LoginRight.css'
import { NavLink } from 'react-router'
import { useState } from 'react'
import { LoginUser } from '../../services/auth'

function LoginRight() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

        async function handleSubmit(e) {
            e.preventDefault()

    
            const { error } = await LoginUser({
                email,
                password
            })
    
            if (error) {
                alert(error.message)
            } else {
                alert('logged in')
            }
        }

    return (
        <div className="right">
            <h1 className="heading1">LOG IN</h1>
            <div className="text">
                <p className="paragraph1">Don’t have an account?</p>
                <NavLink to='/signup' className="paragraph1">SIGN UP</NavLink>
            </div>
            <form className="form" onSubmit={handleSubmit}>
                <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <input className="submitb" type="submit" name="submit" value="LOG IN" />
            </form>
            <div className="terms">
                <input type="checkbox" id="option1" name="option1" />
                <label>
                    Remember me
                </label>
                 <NavLink to='/forgotpass' className="paragraph1">Forgot Password?</NavLink>
            </div>
        </div>
    )
}
export default LoginRight