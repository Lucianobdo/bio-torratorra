"use client"
import { useState } from "react"

// Ícone do telefone (SVG direto)
function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

export function LeadCapture() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/click-to-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone })
      });
      if (res.ok) {
        alert("📞 SUCESSO! Atenda o telefone em instantes.")
        setName("")
        setPhone("")
      } else {
        alert("Erro ao conectar com a central.")
      }
    } catch (error) {
      console.error(error)
      alert("Erro de conexão.")
    } finally {
      setIsSubmitting(false)
    }
  }

  // Visual IDÊNTICO ao original
  return (
    <div className="w-full max-w-md mx-auto rounded-xl border bg-black/80 border-yellow-600/50 backdrop-blur-sm shadow-sm">
      <div className="flex flex-col space-y-1.5 p-6">
        <h3 className="font-semibold leading-none tracking-tight text-yellow-500 flex items-center gap-2">
          <PhoneIcon className="h-5 w-5" />
          NÓS LIGAMOS PARA VOCÊ!
        </h3>
        <p className="text-sm text-gray-400">
          Coloque seu nome e telefone para receber uma ligação agora.
        </p>
      </div>
      <div className="p-6 pt-0">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="flex h-10 w-full rounded-md border px-3 py-2 text-sm bg-black/50 border-yellow-600/30 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Seu Nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className="flex h-10 w-full rounded-md border px-3 py-2 text-sm bg-black/50 border-yellow-600/30 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="(61) 9xxxx-xxxx"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="tel"
            required
          />
          <button 
            type="submit" 
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 w-full bg-yellow-600 hover:bg-yellow-700 text-black font-bold"
            disabled={isSubmitting}
          >
            {isSubmitting ? "DISCANDO..." : "ME LIGUE AGORA"}
          </button>
        </form>
      </div>
    </div>
  )
}
