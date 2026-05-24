import {Briefcase, Code,User} from "lucide-react"
export const Aboutme=()=>{
    return <section id="about" className="py-24 px-4 relative border-none outline-none ">
        <div className="container mx-auto max-w-5xl border-none outline-none">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center border-none outline-none">About 
                <span className="text-primary border-none outline-none">Me</span></h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center border-none outline-none ">
            <div className="space-y-6 border-none outline-none">
                <h3 className="border-none outline-none">Passinate Web Developer and Tech Creater</h3>
                <p className="text-muted-foreground border-none outline-none">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolorum esse totam rerum possimus magnam ea voluptate voluptatum asperiores voluptates modi.</p>
                <p className="text-muted-foreground border-none outline-none">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Asperiores ullam natus at vel ut aliquam!</p>
            <div className="border-none outline-none flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                <a href="#contact" className="cosmic-button">Get In Touch</a>
                 <a href="#contact" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">{" "}Download CV</a>

            </div>
            </div>
            <div className="border-none outline-none grid grid-cols-1 gap-6 ">
                <div className="border-none outline-none gradientt-border p-6 card-hover flex ">
                    <div className="flex items-start gap-4 border-none outline-none">
                        <div className="p-3 rounded-full bg-primary/10 border-none outline-none">
                        <Code className="h-6 w-6  text-primary border-none outline-none"/></div>
                    </div>
                    <div
                    className="border-none outline-none text-left ">
                        <h4 className="border-none outline-none font-semibold text-lg ml-2">Web Development</h4>
                        <p className="border-none outline-none text-muted-foreground ml-2">Creating responsive websites and web applications with modern frameworks</p>
                    </div>
                </div>
                 <div className="border-none outline-none gradientt-border p-6 card-hover flex">
                     <div className="flex items-start gap-4 border-none outline-none">
                        <div className="p-3 rounded-full bg-primary/10 border-none outline-none">
                        <User className="h-6 w-6 text-primary border-none outline-none"/></div>
                    </div>
                      <div
                    className="border-none outline-none text-left ">
                        <h4 className="border-none outline-none font-semibold text-lg ml-2">Machine learner</h4>
                        <p className="border-none outline-none text-muted-foreground ml-2">Creating  responsive models based onn AI</p>
                    </div>
                 </div>
                  <div className="border-none outline-none gradientt-border p-6 card-hover flex">
                     <div className="flex items-start gap-4 border-none outline-none">
                        <div className="p-3 rounded-full bg-primary/10 border-none outline-none">
                        <Briefcase className="h-6 w-6 text-primary border-none outline-none"/></div>
                    </div>
                      <div
                    className="border-none outline-none text-left ">
                        <h4 className="border-none outline-none font-semibold text-lg ml-2">Dsa(Python)</h4>
                        <p className="border-none outline-none text-muted-foreground ml-2">Work on problems in Dsa with basic Algo </p>
                    </div>
                  </div>
            </div>
        </div >
        
        </div>
       
        </section>
}