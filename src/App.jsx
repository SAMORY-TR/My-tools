import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import { Entete } from "./components/Entete"
import Todo from "./components/Todo"
import Auth from "./components/Auth"

function App() {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      if (session?.user) getProfile(session.user.id)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      if (session?.user) getProfile(session.user.id)
      else setProfile(null)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function getProfile(userId) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('username')
        .eq('id', userId)
        .single()
      
      if (error) throw error
      setProfile(data)
    } catch (error) {
      console.error('Erreur profil:', error.message)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <span className="text-xl">Chargement...</span>
      </div>
    )
  }

  if (!session) return <Auth />

  return (
    <div className="w-full h-screen p-2">
      <Entete 
        user={session.user}
        profile={profile}
        onLogout={handleLogout} 
      />
      <Todo session={session} />
    </div>
  )
}

export default App
