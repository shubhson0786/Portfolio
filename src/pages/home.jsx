import { Star } from "lucide-react"
import { Themetoggle } from "../Components/Themetoggle"
import { StarBackground } from "../Components/StarBackground"
import { Navbar } from "../Components/Navbar"
import { Herosection } from "../Components/Herosection"
import { Aboutme } from "../Components/Aboutme"
import { SkillSection } from "../Components/skills"
import { Project } from "../Components/project"
import { Contactsection } from "../Components/contact"


export const Home=()=>{
    return <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {/*Theme Toggle*/}
           <Themetoggle/>
         {/*Background Effects*/}
         <StarBackground/>
         {/*Navbar*/}
         <Navbar/>
          {/*main content*/}
          <Herosection/>
          <Aboutme/>
          <SkillSection/>
          <Project/>
          <Contactsection/>
           {/*footer*/}


    </div>
}