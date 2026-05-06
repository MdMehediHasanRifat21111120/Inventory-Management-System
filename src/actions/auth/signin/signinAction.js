'use server'
import { supabase } from "@/lib/supabaseClient"

export async function signinAction(formData){
    const email=formData.get('email');
    const password=formData.get('password');

    if(!email||!password)
        throw new Error("Check your credentials");
    const {error} = await supabase.auth.signInWithPassword({
        email,
        password,
    });
    if(error)
        throw new Error(error.message);
}