export const Entete = ({ user, profile, onLogout }) => {
  const aujourd_hui = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
 console.log(import.meta.env.VITE_SUPABASE_URL)
  return <>
    <div className="p-2 lg:py-4 border rounded-t-md mb-2 mt-1 flex flex-col items-center bg-gradient-to-r from-slate-800 to-slate-700 text-white">
      <div className="flex justify-between w-full items-center">
        <span className="text-sm md:text-md lg:text-md font-sans font-bold">
          Bienvenue <br />{profile?.username}
        </span>
        <span className="text-lg md:text-xl lg:text-3xl font-serif font-bold ml-7">
          TODO-LIST
        </span>
        <div>
          <button
            onClick={onLogout}
            className="text-xs bg-red-500 text-white font-semibold px-1 lg:px-2 py-1 cursor-pointer rounded hover:bg-red-600"
          >
            Déconnexion
          </button>
        </div>
      </div>
      <div className="flex items-center gap-1 lg:gap-2 text-gray-300 mt-2">
        <span className="text-xl">📅</span>
        <span className="font-serif capitalize">{aujourd_hui}</span>
      </div>
    </div>
  </>
}
