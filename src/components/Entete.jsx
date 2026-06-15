import { useState } from "react"

export const Entete = () =>{
const [nom, setNom] = useState("");
const aujourd_hui = new Date().toLocaleDateString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    return<>
    <div className="p-2 lg:p-4 border rounded-t-md mb-2 mt-1 flex flex-col items-center bg-gradient-to-r from-slate-800 to-slate-700">
        <span className="text-lg md:text-2xl lg:text-5xl font-mono font-bold">Bienvenue sur votre Todo-List</span>
   
        <div className="flex items-center gap-1 lg:gap-2 text-gray-300">
                <span className="text-xl">📅</span>
                <span className="font-serif capitalize">{aujourd_hui}</span>
        </div>


    </div>
    </>
} 