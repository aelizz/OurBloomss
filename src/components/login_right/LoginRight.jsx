import './LoginRight.css'
import { Link, NavLink } from 'react-router'

function LoginRight() {
    return (
        <div className="right">
            <h1 className="heading1">LOG IN</h1>
            <div className="text">
                <p className="paragraph1">Don’t have an account?</p>
                <NavLink to='/signup' className="paragraph1">SIGN UP</NavLink>
            </div>
            <form className="form">
                <input type="text" name="email" placeholder="Email" />
                <input type="password" name="pass" placeholder="Password" />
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