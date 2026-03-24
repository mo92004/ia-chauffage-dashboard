// Mock data for testing
const mockCalls = [
  {
    id: '1',
    customer_name: 'Jean Martin',
    customer_phone: '06 12 34 56 78',
    customer_address: '3 rue des Lilas, Paris',
    request_type: 'panne_chauffage',
    urgency: 'haute',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    customer_name: 'Sarah Petit',
    customer_phone: '07 98 76 54 32',
    customer_address: '8 avenue Victor Hugo, Paris',
    request_type: 'devis',
    urgency: 'moyenne',
    created_at: new Date(Date.now() - 3600000).toISOString(),
  },
]

export default function Dashboard() {
  const calls = mockCalls

  return (
    <div className="min-h-screen bg-[#FDF8F0]">
      {/* Header - Workshop Style */}
      <header className="bg-[#2C2A24] text-white">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🔧</div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Atelier Dupont</h1>
                <p className="text-sm text-[#C4B5A0]">Chauffage & Climatisation</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="text-sm text-[#C4B5A0]">{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
                <div className="text-xs text-[#8B7A66]">Bonjour, François</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#4A3B2C] flex items-center justify-center text-lg">👤</div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E8DFD3]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8B7A66]">Aujourd'hui</p>
                <p className="text-3xl font-bold text-[#2C2A24]">3</p>
                <p className="text-xs text-[#B8A78D]">appels reçus</p>
              </div>
              <div className="text-4xl">📞</div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E8DFD3]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8B7A66]">En attente</p>
                <p className="text-3xl font-bold text-[#DC7A2C]">2</p>
                <p className="text-xs text-[#B8A78D]">à rappeler</p>
              </div>
              <div className="text-4xl">⏳</div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E8DFD3]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8B7A66]">Semaine</p>
                <p className="text-3xl font-bold text-[#2C2A24]">12</p>
                <p className="text-xs text-[#B8A78D]">interventions</p>
              </div>
              <div className="text-4xl">⚙️</div>
            </div>
          </div>
        </div>

        {/* Calls Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">📋</span>
            <h2 className="text-xl font-semibold text-[#2C2A24]">Carnet d'appels</h2>
            <span className="text-sm text-[#B8A78D] ml-2">• aujourd'hui</span>
          </div>
          
          <div className="space-y-3">
            {calls.map((call) => (
              <div key={call.id} className="bg-white rounded-2xl shadow-sm border border-[#E8DFD3] hover:shadow-md transition-shadow">
                <div className="p-5">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <div className={`w-2.5 h-2.5 rounded-full ${call.urgency === 'haute' ? 'bg-[#DC7A2C] animate-pulse' : 'bg-[#B8A78D]'}`}></div>
                        <span className="font-medium text-[#2C2A24] text-lg">{call.customer_name}</span>
                        <span className="text-xs text-[#B8A78D]">
                          {new Date(call.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {call.urgency === 'haute' && (
                          <span className="text-xs bg-[#FDF4E6] text-[#DC7A2C] px-2 py-0.5 rounded-full">🟠 urgente</span>
                        )}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#4A3B2C]">
                        <span className="flex items-center gap-1">📍 {call.customer_address}</span>
                        <span className="flex items-center gap-1">📞 {call.customer_phone}</span>
                      </div>
                      <div className="mt-2">
                        <span className="inline-flex items-center gap-1 text-sm bg-[#F5F0E8] px-3 py-1 rounded-full text-[#6B5A48]">
                          {call.request_type === 'panne_chauffage' ? '🔥 Panne chauffage' : '📄 Demande de devis'}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 text-sm rounded-xl border border-[#E8DFD3] text-[#4A3B2C] hover:bg-[#F5F0E8] transition-colors">
                        📝 Détails
                      </button>
                      <button className="px-4 py-2 text-sm rounded-xl bg-[#2C2A24] text-white hover:bg-[#4A3B2C] transition-colors">
                        📞 Rappeler
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Agenda Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">📅</span>
            <h2 className="text-xl font-semibold text-[#2C2A24]">Tournée du jour</h2>
          </div>
          <div className="bg-[#FEFAF5] rounded-2xl border border-[#E8DFD3] p-6 text-center">
            <div className="text-4xl mb-2">🛠️</div>
            <p className="text-[#8B7A66]">Aucune intervention planifiée pour l'instant</p>
            <p className="text-sm text-[#B8A78D] mt-1">Les rendez-vous apparaîtront ici</p>
          </div>
        </div>
      </main>
    </div>
  )
}
