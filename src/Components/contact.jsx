import {Mail,Phone, MapPin, Linkedin, Twitter, Twitch, Instagram,Send} from "lucide-react"
import {cn} from "@/lib/util.js"
export const Contactsection=()=>{
    const handlesubmit=(e)=>{
e.preventDefault()
setTimeout(()=>{
alert("Massage sent")
},500)
    }
    return <section id="contact" className="py-24 px-4 relative bg-secondary border-none outline-none">
       <div className="container mx-auto max-w-5xl border-none outline-none">
         <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center border-none outline-none">
            Get In <span className="text-primary border-none">Touch</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto border-none outline-none">
            Have a project in mind or want to collabrorate? Feel free to reach out.I a'm always open to discussing new opportunities.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-none">
            <div className="space-y-8 border-none">
                <h3 className="text-2xl font-semibold mb-6 border-none">Contact Information</h3>
                <div
                className="space-y-6 justify-center border-none">
                    <div className="flex items-start space-x-4 border-none">
                        <div className="border-none p-3 rounded-full bg-primary/10"
                        >{" "}<Mail className="h-6 w-6 text-primary border-none"/></div>
                        <div className="border-none">
                            <h4 className="border-none font-medium">Email</h4>
                            <a href="hello@gmail.com" className="text-muted-foreground hover:text-primary transition-colors border-none">hello@gmail.com</a>
                        </div>
                    </div>
                </div>
                 <div
                className="space-y-6 justify-center border-none">
                    <div className="flex items-start space-x-4 border-none">
                        <div className="border-none p-3 rounded-full bg-primary/10"
                        >{" "}<Phone className="h-6 w-6 text-primary border-none"/></div>
                        <div className="border-none">
                            <h4 className="border-none font-medium">Phone No:</h4>
                            <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary transition-colors border-none">+1234567890</a>
                        </div>
                    </div>
                </div>
                 <div
                className="space-y-6 justify-center border-none">
                    <div className="flex items-start space-x-4 border-none">
                        <div className="border-none p-3 rounded-full bg-primary/10"
                        >{" "}<MapPin className="h-6 w-6 text-primary"/></div>
                        <div className="border-none">
                            <h4 className="border-none font-medium">Location</h4>
                            <a  className="text-muted-foreground hover:text-primary transition-colors border-none">Kanpur Nagar</a>
                        </div>
                    </div>
                </div>
                <div className="border-none pt-8">
                    <h4 className="border-none font-medium mb-4">Connect With Me</h4>
                    <div className="flex space-x-4 justify-center border-none">
                        <a href="https://www.linkedin.com/in/shubham-sonkar-son230132/"><Linkedin/></a>
                        <a href=""><Twitter/></a>
                        <a href=""><Instagram/></a>
                        <a href=""><Twitch/></a>
                    </div>
                </div>
            </div>
              <div className="bg-card p-8 rounded-lg shadow-xs border-none">
                <h3 className="border-none text-2xl font-semibold mb-6">Send a massage</h3>
                <form action="" className="space-y-6 border-none">
                    <div className="border-none">
                        <label htmlFor="name " className="border-none block text-sm font-medium mb-2">{" "}Your Name</label>
                        <input type="text" id="name"  required className="w-full px-4 rounded-md border border-input bg-background focus:outline-hidden
                        focus:ring-2 focus:ring-primary border-none" placeholder="Enter Your Name"/>
                    </div>
                      <div className="border-none">
                        <label htmlFor="email " className="border-none block text-sm font-medium mb-2">{" "}Your Email</label>
                        <input type="email" id="email"  required className="w-full px-4 rounded-md border border-input bg-background focus:outline-hidden
                        focus:ring-2 focus:ring-primary border-none" placeholder="Enter Your Email"/>
                    </div>
                      <div className="border-none">
                        <label htmlFor="massage " className="border-none block text-sm font-medium mb-2 ">{" "}Your Massage</label>
                        <textarea  id="massage" name="massage"  required className="w-full px-4 rounded-md border border-input bg-background focus:outline-hidden
                        focus:ring-2 focus:ring-primary resize-none border-none " placeholder="Enter Your massage"/>
                    </div>
                    <button type="submit" onClick={handlesubmit} className={cn("cosmic-button w-full flex items-center justify-center gap-2 border-none,")}>Send Massage<Send size={16} className="border-none"/></button>
                </form>
              </div>
              
        </div>
       </div>
    </section>
}