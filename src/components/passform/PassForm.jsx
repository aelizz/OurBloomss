import './PassForm.css'
import { Link, NavLink } from 'react-router'

function PassForm() {
    return (
        <div className="middle">
            <h1 className="heading1">Forgot Password?</h1>
            <div className="text">
                <p className="paragraph1">Enter the verification code sent to your email</p>
            </div>
            <form className="form">
                <input type="number" name="code"/>
                <input className="submitb" type="submit" name="submit" value="Reset Password" />
            </form>
        </div>
    )
}
export default PassForm