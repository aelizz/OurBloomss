import './SignupRight.css'
import { Link, NavLink } from 'react-router'

function SignupRight() {
    return (
        <div className="right">
            <h1 className="heading1">Sign Up</h1>
            <div className="text">
                <p className="paragraph1">Create an account or</p>
                <NavLink to='/login' className="paragraph1">LOG IN</NavLink>
            </div>
            <form className="form">
                <div className="rows">
                    <input type="text" name="fname" placeholder="First name" />
                    <input type="text" name="lname" placeholder="Last name" />
                </div>
                <div className="rows">
                    <input type="email" name="email" placeholder="Email Address" />
                    <input type="text" name="user" placeholder="Username" />
                </div>
                <div className="rows">
                    <input type="number" name="phone" placeholder="Phone Number" />
                    <input type="text" name="dob" placeholder="Date of Birth" />
                </div>
                <input type="password" name="pass" placeholder="Password" />
                <input type="password" name="cpass" placeholder="Confirm Password" />
                <input className="submitb" type="submit" name="submit" value="Sign Up" />
            </form>
            <div className="terms">
                <input type="checkbox" id="option1" name="option1" />
                <label>
                    I have read and agree with the Terms of Service and Privacy Policy
                </label>
            </div>
        </div>
    )
}
export default SignupRight