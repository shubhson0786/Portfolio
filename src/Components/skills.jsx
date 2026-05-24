const skills=[
    {name:"HTML/CSS" ,level:85,category:"frontend"},
    {name:"Javascript" ,level:70,category:"frontend"},
    {name:"React" ,level:75,category:"frontend"},
    {name:"Tailwind CSS" ,level:95,category:"frontend"},
    {name:"Node.js" ,level:90,category:"backend"},
    {name:"Express" ,level:92,category:"backend"},
    {name:"MongoDB" ,level:95,category:"backend"},
    {name:"MySQL" ,level:96,category:"backend"},
    {name:"Git/Github" ,level:95,category:"tools"},
    {name:"DSA(Python)" ,level:60,category:"tools"},
    {name:"Machine Learning" ,level:95,category:"tools"},
    {name:"VS CODE" ,level:95,category:"tools"},


]





export const SkillSection=()=>{
    return <section id="skills" className="py-24 px-4 realtive bg-secondary/30 border-none outline-none">
        <div className="container mx-auto max-w-5xl border-none outline-none">
            <h2 className="border-none outline-none text-3xl md:text-4xl font-bold mb-12 text-center">My
                <span className="text-primary border-none outline-none">Skills</span>
            </h2>
            <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 border-none outline-none">
                {skills.map((skill,key)=>(
                    <div key={key} className="border-none outline-none bg-card p-6 rounded-lg shadow-xs card-hover">
                        <div className="border-none outline-none text-left mb-4 ">
                            <h3 className="border-none outline-none font-semibold text-lg">{skill.name}</h3>
                           <div className="w-full bg-secondary-50 h-2 rounded-full overflow-hidden border-none outline-none ">
                            <div className="border-none outline-none bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out"
                            style={{width:skill.level+"%"}}></div>
                           </div> 
                           <div className="text-right mt-1 border-none outline-none  ">
                            <span className="border-none outline-none text-sm text-muted-foreground">{skill.level +"%"}</span></div>  
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
}