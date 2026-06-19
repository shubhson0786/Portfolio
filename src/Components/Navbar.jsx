import {cn} from "@/lib/util"
import { useEffect, useState } from "react"

const navItems =[
    {name:"Home",href:"#hero"},
    {name:"About",href:"#about"},
    {name:"Skills",href:"#skills"},
    {name:"Project",href:"#project"},
    {name:"Contact",href:"#contact"}
]

export  const Navbar=()=>{
const [isscrolled,setScrolled]=useState(false);
const [ismanu,setmanu]=useState(true);

useEffect(()=>{
    const handlescroll=()=>{
        setScrolled(window.screenY>10)
    }
    window.addEventListener("scroll",handlescroll)
     
    return ()=>{
         window.removeEventListener("scroll",handlescroll)
    }
},[])
    return ( 
    <nav className={cn("fixed w-full z-40 transition-all duration-300 border-none outline-none",
        isscrolled?"py-3 bg-background/80 backdrop-blur-md shadow-xs":"py-5"
    )}>
        <div className="container flex items-center justify-between border-none outline-none">
            <a className="text-xl font-bold text-primary flex items-center border-none outline-none" href="#hero">
                <span className="relative z-10 border-none outline-none">
                    <span className="text-glow border-none outline-none text-foreground">Mradul&nbsp;</span>Portfolio
                </span>
            </a>
            <div className="hidden md:flex space-x-8 border-none outline-none">
                {navItems.map((item,key)=>(
                    <a key={key} href={item.href} className="text-foreground/80 hover:text-primary transition-colors duration-300 border-none outline-none">{item.name}</a>
                ))}
            </div>
        </div>
       
        <div className={cn("fixed inset-0 bg-background/95 background-blue-md z-40 flex flex-col items-center justify-center",
            "transition-all duration-300 md:hidden  ",
           ismanu?"opacity-100 pointer-events-auto flex flex-col border-none outline-none ":"opacity-0 border-none outline-none"
        )}>
            <div className="container flex items-center justify-between border-none outline-none">
            <a className="text-xl font-bold text-primary flex items-center border-none outline-none" href="#hero">
                <span className="relative z-10 border-none outline-none">
                    <span className="text-glow border-none outline-none text-foreground">Mradul&nbsp;</span>Portfolio
                </span>
            </a>
            <div className=" flex flex-col space-y-8 text-xl ">
                {navItems.map((item,key)=>(
                    <a key={key} href="item.href" className="text-foreground/80 hover:text-primary transition-colors duration-300 border-none outline-none">{item.name}</a>
                ))}
            </div>
        </div>
        </div>
        
    </nav>)
   
}