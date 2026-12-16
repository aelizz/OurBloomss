
import { useState } from 'react'
import { NavLink } from 'react-router'
import { signUpUser } from '../../services/auth'

function SignupRight() {

    const [fname, setFname] = useState('')
    const [lname, setLname] = useState('')
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')
    const [phone, setPhone] = useState('')
    const [dob, setDob] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    async function handleSubmit(e) {
        e.preventDefault()

        if (password !== confirmPassword) {
            alert('Passwords do not match')
            return
        }

        const { error } = await signUpUser({
            fname,
            lname,
            email,
            username,
            phone,
            dob,
            password
        })

        if (error) {
            alert(error.message)
        } else {
            alert('Account created successfully!!!!!!!!!')
        }
    }

    return (
        <div className="right">
            <h1 className="heading1">Sign Up</h1>

            <div className="text">
                <p className="paragraph1">Create an account or</p>
                <NavLink to='/login' className="paragraph1">LOG IN</NavLink>
            </div>

            <form className="form" onSubmit={handleSubmit}>
                <div className="rows">
                    <input type="text" placeholder="First name" value={fname} onChange={(e) => setFname(e.target.value)} required />
                    <input type="text" placeholder="Last name" value={lname} onChange={(e) => setLname(e.target.value)} required />
                </div>

                <div className="rows">
                    <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
                </div>

                <div className="rows">
                    <input type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                    <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} required />
                </div>

                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />

                <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />

                <input className="submitb" type="submit" value="Sign Up" />
            </form>
        </div>
    )
}

export default SignupRight
