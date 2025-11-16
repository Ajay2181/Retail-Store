import React, {ReactNode} from "react";
import {createClient} from "@/supabase/server";
import {redirect} from "next/navigation";
import {Admin} from "@/constant/contants";
import {Header} from "@/components/header";
import {Footer} from "@/components/footer";
import {RenderMounted} from "@/components/render-mounted";

export default async function AdminLayout({children}:Readonly<{children:ReactNode}>){
    const supabase =await createClient();
    const {data:authData}=await supabase.auth.getUser();

    if(authData?.user){
        const {data,error}=await supabase
            .from('users')
            .select('*')
            .eq('id',authData.user.id)
            .single()
        if(error||!data){
            console.log('error',error);
            return;
        }
        if(data.type === Admin) return redirect('/');
    }
    return(
        <RenderMounted>
            <Header/>
            <main className="min-h-[calc(100svh-128px)] py-3">{children}</main>
            <Footer/>
        </RenderMounted>
    )
}