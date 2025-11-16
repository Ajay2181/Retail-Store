import {ReactNode} from "react";
import {createClient} from "@/supabase/server";
import {redirect} from "next/navigation";
import {Admin} from "@/constant/contants";

export default async function AuthLayout({children}:Readonly<{children:ReactNode}>){
    const supabase =await createClient();
    const {data:authData,error:userError}=await supabase.auth.getUser();
    if (userError) {
        console.error('Error getting user:', userError.message)
        return <>{children}</>
    }
    if(authData?.user){
        const {data,error}=await supabase
            .from('users')
            .select('*')
            .eq('id',authData.user.id)
            .single()
        if(error||!data){
            console.log('error',error);
            console.warn('No matching record found for user ID:', authData.user.id)
            return<>{children}</>;
        }
        if(data.type === Admin) return redirect('/admin');

    }
    return <>{children}</>;
}