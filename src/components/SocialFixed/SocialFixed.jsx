import { Github, Linkedin, Send } from "lucide-react"; // npm install react-icons

export default function SocialFixed() {
  return (
    <div className="fixed bottom-5 right-5 flex flex-col gap-4 z-50">
            {/* GitHub */}
        <a href="https://github.com/JenyaTarasenko" target="_blank" rel="noopener noreferrer">
            <Github className="w-6 h-6 text-white transform transition-transform duration-300 hover:scale-105 hover:text-red-500 active:text-red-500" />
        </a>

                    {/* LinkedIn */}
        <a href="https://www.linkedin.com/in/jenya-tarasenko-360839243/" target="_blank" rel="noopener noreferrer">
            <Linkedin className="w-6 h-6 text-white transform transition-transform duration-300 hover:scale-105 hover:text-red-500 active:text-red-500" />
        </a>

        {/* Telegram */}
        <a href="https://t.me/jenyatarasenko" target="_blank" rel="noopener noreferrer">
            <Send className="w-6 h-6 text-white transform transition-transform duration-300 hover:scale-105 hover:text-red-500 active:text-red-500" />
        </a>
     
    </div>
  );
}