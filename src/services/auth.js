
import { supabase } from '../supabaseClient'

export async function signUpUser(userInfo) {

    const { data, error } = await supabase.auth.signUp({
        email: userInfo.email,
        password: userInfo.password,
        options: {
            data: {
                first_name: userInfo.fname,
                last_name: userInfo.lname,
                username: userInfo.username,
                phone: userInfo.phone,
                date_of_birth: userInfo.dob
            }
        }
    })

    if (error) {
        return { data, error }
    }

    if (data.session) {

        const { error: profileError } = await supabase
            .from('users')
            .insert({
                id: data.user.id,
                first_name: userInfo.fname,
                last_name: userInfo.lname,
                email: userInfo.email,
                username: userInfo.username,
                phone: userInfo.phone,
                date_of_birth: userInfo.dob
            })

        if (profileError) {
            return { data, error: profileError }
        }
    }

    return { data, error: null }
}


export async function LoginUser(userInfo) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email: userInfo.email,
        password: userInfo.password,
    })

    if (error) {
        return { data, error }
    }

    return { data, error: null }
}



export async function resetPassword(email) {
    
}
