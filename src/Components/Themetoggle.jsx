import { useState,useEffect } from "react"
import {Sun,Moon} from "lucide-react";
import{cn} from "@/lib/util";
 
export const Themetoggle=()=>{
    const handlepage=((e)=>{
        e.preventDefault()
    })
const[isdarkmode,setdarkmode]=useState(false);
   
 useEffect(()=>{
    const storedTheme=localStorage.getItem("theme");
    if(storedTheme==="dark"){
       
        document.documentElement.classList.add("dark")
         setdarkmode(true)
    }
    else{
    document.documentElement.classList.remove("dark")
     setdarkmode(false)
    }
    
 },[])
    const toggletheme=()=>{
       if(isdarkmode){
              document.documentElement.classList.remove("dark")
              localStorage.setItem("theme","light")
            setdarkmode(false)
        }
        else{
            document.documentElement.classList.add("dark")
            localStorage.setItem("theme","dark")
            setdarkmode(true)
        }

    }
    return <button onClick={toggletheme} className={cn(
        "fixed max-sm:hidden top-5 right-5 z-50 p-2 rounded-full transition-colors duration-300",
        "focus:outline-hidden border-none outline-none"
    )}>{" "}{isdarkmode?<Sun className="h-6 w-6 text-yellow-300 border-none outline-none"/>:<Moon className="h-6 w-6 text-blue-900 border-none outline-none"/>}</button>
}