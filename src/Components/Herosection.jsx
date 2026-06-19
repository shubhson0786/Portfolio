import { ArrowDown } from "lucide-react"

export const Herosection=()=>{
    return <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-4 border-none outline-none">
        <div className="container max-w-4xl mx-auto text-center z-10  border-none outline-none "></div>
        <div className="space-y-6 border-none outline-none">
            <h1 className="border-none outline-none text-4xl md:text-6xl font-bold traking-tight">
                <span className="border-none outline-none  animate-fade-in ">Hi,I'm</span>
                <span className="border-none outline-none text-primary  animate-fade-in-delay-1">{" "}Mradul</span>
                <span className="border-none outline-none text-gradient ml-2 animate-fade-in-delay-2">{" "}Singh</span>
            </h1>
            <p className=" p-4 ml-100 mr-100 text-lg md:text-xl border-none outline-none text-muted-foreground mx-2-2xl mx-auto opacity-animate-fade-in-delay-3">My name is Mradul Singh, a web developer
                 who has built projects like a portfolio website, an online bookstore,
              a stock marketing app, and a Simon Says game, 
              showcasing practical development skills.
         </p>   
            <div className="p-4 animate-fade-in-delay-4 border-none outline-none"><a href="#project" className="border-none outline-none cosmic-button">View my Work</a></div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce border-none outline-none">
        <span  className="border-none outline-none text-sm text-muted-foreground mb-2" >Scroll</span>
        <ArrowDown className="h-5 w-5 text-primary border-none outline-none "></ArrowDown></div>
    </section>
    
}