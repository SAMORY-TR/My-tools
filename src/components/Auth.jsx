import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Auth() {
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)


  const generatePassword = (email) => {
    const secret = import.meta.env.VITE_AUTH_SECRET
    return btoa(email + secret).slice(0, 32)
  }

  const handleAuth = async (e) => {
  e.preventDefault()
  setLoading(true)
  const cleanEmail = email.trim().toLowerCase() 
  const password = generatePassword(cleanEmail)

  if (isSignUp) {
    const { error } = await supabase.auth.signUp({
      email: cleanEmail, 
      password,
      options: {
        data: { username: username.trim() || cleanEmail.split('@')[0] },
        emailRedirectTo: window.location.origin
      }
    })
    if (error) alert(error.message)
    else {
      alert('Compte créé! Check tes mails et clique le lien pour activer.')
      setIsSignUp(false)
      setEmail('') 
      setUsername('')
    }
  } else {
    const { error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password
    })
    if (error) {
      if (error.message.includes('Invalid login credentials')) {
        alert('Compte inexistant. Crée un compte d\'abord.')
        setIsSignUp(true)
      } else if (error.message.includes('Email not confirmed')) {
        alert('Confirme ton mail d\'abord.')
      } else {
        alert(error.message)
      }
    }
  }
  setLoading(false)
}

  return (
    <div className="max-w-sm mx-auto mt-20 p-6 bg-white rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-4 text-stone-700">
        {isSignUp? 'Créer un compte' : 'Connexion'}
      </h1>
      <form onSubmit={handleAuth} className="flex flex-col gap-3">
        {isSignUp && (
          <input
            className="border p-2 rounded text-slate-500"
            type="text"
            placeholder="Pseudo"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        )}
        <input
          className="border p-2 rounded text-slate-500"
          type="email"
          placeholder="ton@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button disabled={loading} className="bg-blue-500 text-white p-2 rounded disabled:opacity-50">
          {loading? 'Chargement...' : isSignUp? 'Créer le compte' : 'Entrer'}
        </button>
      </form>
      <p className="text-center mt-4 text-sm">
        {isSignUp? 'Déjà inscrit?' : 'Première fois?'}{' '}
        <button onClick={() => setIsSignUp(!isSignUp)} className="text-blue-500 hover:underline">
          {isSignUp? 'Se connecter' : 'Créer un compte'}
        </button>
      </p>
    </div>
  )
}