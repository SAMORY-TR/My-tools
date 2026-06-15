import { useState, useEffect } from 'react'

export default function Todo(){
    const [list, setList]=useState([]);
    const [tache, setTache]=useState("");
    const [isLoaded, setIsLoaded] = useState(false);
    const [dateDebut, setDateDebut]=useState("");
    const [dateFin, setDateFin]=useState("");

    useEffect(() => {
        const saved = localStorage.getItem('todo-list');
        if (saved) {
            setList(JSON.parse(saved));
        }
        setIsLoaded(true); // on dit "ok c'est chargé"
    }, []);

    useEffect(() => {
          if (isLoaded) {
            localStorage.setItem('todo-list', JSON.stringify(list));
        }
    }, [list, isLoaded]);

    const handelList=(e)=>{ 
                            e?.preventDefault(); // éviter le reload du form
                            if (!tache.trim()) return;
                            if (!dateDebut ||!dateFin) {
                                alert("Sélectionne une date de début et de fin");
                                return;
                            }

                            setList(prev=>[...prev, {
                                id: Date.now(), 
                                task: tache, 
                                fait: false,
                                dateDebut,
                                dateFin
                            }]);
                            setTache("");
                            setDateDebut("");
                            setDateFin("");
                            console.log(list)
                        }
    const handelChange=(e)=>{setTache(e.target.value)}
    const handelDelete=(element)=>{setList(list.filter(taf => taf.id !== element))}

    const toggleFait= (id) =>{
        setList(list.map(taf=>
            taf.id === id ? {...taf, fait:!taf.fait} : taf
        )) 
    }
          
    const total = list.length;
    const terminees = list.filter(t => t.fait).length;
    const enCours = total - terminees;
    const pourcentage = total > 0 ? Math.round((terminees / total) * 100) : 0;
    const aujourd_hui = new Date().toISOString().split('T')[0];
    const enRetard = list.filter(t =>!t.fait && t.dateFin < aujourd_hui).length;
    
    return<>
        <div className='mockup-browser border border-stone-300 min-h-[50%] py-5 px-2 mx-auto'>
            <div className=' py-3 border mb-2 px-2 border-gray-500 rounded-t-md'>
                <form action="" onSubmit={handelList} className='w-full flex flex-col  gap-1 lg:flex-row lg:items-center lg:justify-start justify-center'> 
                    <div className='flex flex-col lg:gap-0.5 gap-1 lg:flex-row lg:items-center justify-center   mr-2'>
                        <label htmlFor="date1" className='border border-dashed p-1 mr-0.5 text-xs lg:text-base whitespace-nowrap'>Date de début: </label>
                        <input
                            id="date1"
                            type="date"
                            className='border rounded-r p-1 mr-3 text-xs lg:text-base'
                            value={dateDebut}
                            onChange={(e) => setDateDebut(e.target.value)}
                            min={aujourd_hui} // Fix 1: pas avant aujourd'hui
                            required
                        />
                        <label htmlFor="date2" className='border border-dashed p-1 mr-0.5 text-xs lg:text-base whitespace-nowrap'>Date de fin: </label>
                        <input
                            id="date2"
                            type="date"
                            className='border rounded-r p-1 mr-2 text-xs lg:text-base'
                            value={dateFin}
                            onChange={(e) => setDateFin(e.target.value)}
                            min={dateDebut || aujourd_hui} // Fix 1: pas avant aujourd'hui
                            required
                        />
                    
                        
                    </div>
                    <div className='flex'>
                        
                        <input 
                            type="text" 
                            placeholder='Définir une tâche...' 
                            
                            className='border rounded p-1 w-50 lg:w-80 text-xs lg:text-base'
                            value={tache}
                            onChange={handelChange}
                            onKeyDown={(e)=> e.key ==="Enter" && handelList()} 
                            required
                        />
                        <button 
                            className='
                                ml-3 bg-primary 
                                px-2 py-1 lg:px-3 lg:py-1 
                                text-xs lg:text-base 
                                cursor-pointer rounded font-semibold 
                                hover:bg-indigo-600
                            '
                            type='submit'
                            >
                            Ajouter
                        </button>
                    </div>
                </form>
                
            </div>
            <div className='flex w-full h-full  border border-gray-500 px-2'>
                <div className='border-r  border-gray-500 w-[60%] pr-2 py-2'>
                    <h3 className='font-bold text-lg mb-2'>Tâches programmées</h3>
                        {list.length === 0? (
                            <p className='text-gray-400 text-center mt-8'>Aucune tâche programmée 🎯</p>
                        ) : (
                        list?.map((taf)=>{
                            const estEnRetard =!taf.fait && taf.dateFin < aujourd_hui;
                        return (<div key={taf.id} className='flex items-center justify-between bg-slate-600 mb-3 px-4 py-2 rounded  '>
                            <div className='flex-1'>
                                    <span className={`${taf.fait? 'line-through text-gray-400' : 'text-white'} text-sm font-semibold block`}>
                                        {taf.task}
                                    </span>
                                    <span className='text-xs text-gray-300'>
                                        {taf.dateDebut} → {taf.dateFin} {estEnRetard && '⚠️ En retard'}
                                    </span>
                                </div>
                                
                                <div className='flex items-center'>
                                    <input 
                                    type="checkbox"
                                    checked={taf.fait}
                                    onChange={()=>toggleFait(taf.id)}
                                    className='w-4 h-4 cursor-pointer mr-5'
                                    />
                                    <label
                                        htmlFor="my_modal"
                                        className='bg-stone-400 border-2 border-gray-200 p-1 rounded text-xs cursor-pointer'
                                        >
                                        🗑️
                                    </label>
                                    <input type="checkbox" id="my_modal" className="modal-toggle" />
                                    <div className="modal" role="dialog">
                                         <div className="modal-box">
                                            <h3 className="text-lg font-bold">Confirmation!</h3>
                                            <p className="py-2">Souhaitez-vous vraiment suprimer: {taf.task}?</p>
                                            <div className="modal-action">
                                            <label htmlFor="my_modal" className="btn" onClick={()=>handelDelete(taf.id)}>OUI</label>
                                            <label htmlFor="my_modal" className="btn" >NON!</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>)
                        }))}
                    
                </div>
                <div className='w-[40%] px-4 py-2'>
                    <h3 className='font-bold text-lg mb-2'>Bilan</h3>

                    <div className='space-y-1 lg:space-y-4'>
                        <div className='bg-slate-700 p-4 rounded'>
                            <p className='text-gray-300 text-xs md:text-sm'>Total</p>
                            <p className='text-2xl font-bold text-white'>{total}</p>
                        </div>

                        <div className='bg-green-900/30 p-4 rounded border border-green-500'>
                            <p className='text-gray-300 text-xs md:text-sm'>Terminées</p>
                            <p className='text-2xl font-bold text-green-400'>{terminees}</p>
                        </div>

                        <div className='bg-blue-900/30 p-4 rounded border border-blue-500'>
                            <p className='text-gray-300 text-xs md:text-sm'>En cours</p>
                            <p className='text-2xl font-bold text-blue-400'>{enCours}</p>
                        </div>

                        {enRetard > 0 && (
                            <div className='bg-red-900/30 p-4 rounded border border-red-500'>
                                <p className='text-gray-300 text-xs md:text-sm'>En retard</p>
                                <p className='text-2xl font-bold text-red-400'>{enRetard}</p>
                            </div>
                        )}

                        <div className='bg-slate-700 p-4 rounded'>
                            <p className='text-gray-300 text-xs md:text-sm mb-2'>Progression</p>
                            <div className='w-full bg-gray-600 rounded-full h-4'>
                                <div
                                    className='bg-green-500 h-4 rounded-full transition-all'
                                    style={{ width: `${pourcentage}%` }}
                                ></div>
                            </div>
                            <p className='text-right text-white font-bold mt-1'>{pourcentage}%</p>
                        </div>
                    </div>
                </div>
            </div>
            
            
        </div>
    </> 

}