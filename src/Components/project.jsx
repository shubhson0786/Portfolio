import { ArrowRight, ExternalLink,Github } from "lucide-react"

const projects=[
    {
        id:1,
        title:"Stock market page",
        Description:"Stock market page with HTML/CSS.That's my first project in my Web Development journey ",
        image:"/projects/zerodha.png",
        tags:["HTML CSS Javascript Backend"],
        githuburl:"#",
        demourl:"#"
    },
      {
        id:2,
        title:"Simon says game page",
        Description:"Simon says game with HTML/CSS/javascript.That's my second project in my Web Development journey ",
        image:"/projects/project3.png",
        tags:["HTML CSS javascript"]
    },
      {
        id:3,
        title:"Online Bookstore page",
        Description:"Online bookstore with HTML/CSS/js/node.js/express.js/mongoDB.That's my third project in my Web Development journey ",
        image:"/projects/project2.png",
        tags:["HTML CSS js node.js express.js mongoDB"]
    }
]







export const Project=()=>{
    return <section id="project" className="py-24 px-4 relative border-none outline-none">
       <div className="border-none outline-none container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center border-none outline-none ">Featured
             <span className="border-none outline-none text-primary">project</span></h2>
             <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto border-none outline-none">
                Here are some of my recent projects.Each project was carefully crafted with attention to detail,performance,and user experience. 
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-none outline-none ">
                {projects.map((project,key)=>(
                    <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover border-none outline-none p-2" >
                        <div className="h-48 overflow-hidden border-none outline-none">
                            <img src={project.image} alt={project.title}  className="w-full h-full object-cover rounded-lg transition-transform duration-500 group-hover:scale-110"/ >
                        </div>
                        <div
                        className="p-6 border-none outline-none">
                            <div className="flex flex-wrap gap-2mb-4 border-none outline-none">
                                {project.tags.map((tag)=>(
                                    <span className="border-none outline-none px-2 py-1 rounded-full bg-primary/20 text-secondary-foreground">{tag}</span>
                                ))}
                            </div>
                        <h3 className="border-none outline-none text-xl mb-2 font-semibold">{project.title}</h3>
                        <p className="text-muted-foreground mb-0 text-sm border-none outline-none">{project.Description}</p>
                        <div
                        className="flex justify-between items-center border-none outline-none">
                            <div className="flex space-x-3 border-none outline-none p-4">
                                <a href={project.demourl} className="border-none outline-none text-foreground/80 hover:text-primary transition-colors duration-300">{" "}<ExternalLink size={20} className="border-none"/></a>
                                 <a href={project.githuburl} className="border-none outline-none text-foreground/80 hover:text-primary transition-colors duration-300">{" "}<Github size={20} className="border-none"/></a>
                            </div>
                        </div>
                    </div>
                        </div>
                       
                

               ) )}
             </div>
            <div className="border-none outline-none flex">
                 <div className="text-center mt-12 border-none outline-none">
                <a href="https://github.com/shubhson0786" className="border-none outline-none cosmic-button w-fit flex items-centermx-auto gap-2">Check my GitHub<ArrowRight size={16} className="border-none"/></a>
             </div>
              <div className="text-center mt-12 border-none outline-none">
                <a href="https://www.linkedin.com/in/mradul-singh-958987391" className="border-none outline-none cosmic-button w-fit flex items-centermx-auto gap-2">Check my Linkdin<ArrowRight size={16} className="border-none"/></a>
             </div>
            </div>
       </div>
        
       
    </section>
}