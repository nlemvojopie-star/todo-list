import { useState } from 'react'

function App() {
  const [taches, setTaches] = useState([
    { id: 1, texte: 'Apprendre React', fait: true },
    { id: 2, texte: 'Apprendre Node.js', fait: true },
    { id: 3, texte: 'Apprendre MongoDB', fait: false },
  ])
  const [nouvelle, setNouvelle] = useState('')

  const ajouterTache = () => {
    if (nouvelle.trim() === '') return
    setTaches([...taches, {
      id: Date.now(),
      texte: nouvelle,
      fait: false
    }])
    setNouvelle('')
  }

  const toggleTache = (id) => {
    setTaches(taches.map(t =>
      t.id === id ? { ...t, fait: !t.fait } : t
    ))
  }

  const supprimerTache = (id) => {
    setTaches(taches.filter(t => t.id !== id))
  }

  const tachesFaites = taches.filter(t => t.fait).length
  const tachesTotal = taches.length

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f172a',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: '#1e293b',
        borderRadius: '16px',
        padding: '32px',
        width: '100%',
        maxWidth: '500px'
      }}>

        {/* TITRE */}
        <h1 style={{
          color: 'white',
          fontSize: '24px',
          marginBottom: '8px'
        }}>
          📝 Ma To-Do List
        </h1>
        <p style={{ color: '#64748b', marginBottom: '24px' }}>
          {tachesFaites} / {tachesTotal} tâches accomplies
        </p>

        {/* BARRE DE PROGRESSION */}
        <div style={{
          background: '#334155',
          borderRadius: '10px',
          height: '8px',
          marginBottom: '24px'
        }}>
          <div style={{
            background: '#16a34a',
            borderRadius: '10px',
            height: '8px',
            width: tachesTotal > 0 ? `${(tachesFaites/tachesTotal)*100}%` : '0%',
            transition: 'width 0.3s'
          }}></div>
        </div>

        {/* FORMULAIRE */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
          <input
            type="text"
            value={nouvelle}
            onChange={e => setNouvelle(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && ajouterTache()}
            placeholder="Nouvelle tâche..."
            style={{
              flex: 1,
              padding: '12px 16px',
              borderRadius: '8px',
              border: '1px solid #334155',
              background: '#0f172a',
              color: 'white',
              fontSize: '15px',
              outline: 'none'
            }}
          />
          <button
            onClick={ajouterTache}
            style={{
              background: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '12px 20px',
              fontSize: '20px',
              cursor: 'pointer'
            }}
          >+</button>
        </div>

        {/* LISTE DES TÂCHES */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {taches.map(tache => (
            <div key={tache.id} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: '#0f172a',
              borderRadius: '10px',
              padding: '14px 16px',
              border: `1px solid ${tache.fait ? '#16a34a' : '#334155'}`
            }}>
              {/* CHECKBOX */}
              <div
                onClick={() => toggleTache(tache.id)}
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  border: `2px solid ${tache.fait ? '#16a34a' : '#475569'}`,
                  background: tache.fait ? '#16a34a' : 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                {tache.fait && <span style={{ color: 'white', fontSize: '12px' }}>✓</span>}
              </div>

              {/* TEXTE */}
              <span style={{
                flex: 1,
                color: tache.fait ? '#64748b' : '#e2e8f0',
                textDecoration: tache.fait ? 'line-through' : 'none',
                fontSize: '15px'
              }}>
                {tache.texte}
              </span>

              {/* SUPPRIMER */}
              <button
                onClick={() => supprimerTache(tache.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#ef4444',
                  cursor: 'pointer',
                  fontSize: '18px',
                  padding: '0 4px'
                }}
              >🗑️</button>
            </div>
          ))}
        </div>

        {/* MESSAGE SI VIDE */}
        {taches.length === 0 && (
          <p style={{
            textAlign: 'center',
            color: '#475569',
            padding: '32px',
            fontSize: '15px'
          }}>
            Aucune tâche — ajoutes-en une ! 👆
          </p>
        )}

      </div>
    </div>
  )
}

export default App