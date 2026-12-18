import './ResetForm.css'
import { supabase } from '../../supabaseClient.js'
import { useState } from 'react'

function ResetForm() {
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!password || !confirmPassword) {
            alert('Please fill in both password fields.')
            return
        }

        if (password !== confirmPassword) {
            alert('Passwords do not match.')
            return
        }

        const { error } = await supabase.auth.updateUser({
            password: password
        })

        if (error) {
            alert(`Error: ${error.message}`)
        } else {
            alert('Password changed successfully!')
        }
    }

    return (
        <div className="middle">
            <h1 className="heading1">Reset Password</h1>

            <div className="text">
                <p className="paragraph1">
                    Enter your new password below.
                </p>
            </div>

            <form className="form" onSubmit={handleSubmit}>
                <input
                    type="password"
                    placeholder="New Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Confirm New Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <button className="submitb" type="submit">
                    Reset Password
                </button>
            </form>
        </div>
    )
}

export default ResetForm