import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield, Loader2, ArrowRight, AlertCircle } from 'lucide-react'
import { WHATSAPP } from '@/lib/constants'

function formatRut(value: string): string {
  const clean = value.replace(/[^0-9kK]/g, '')
  if (clean.length <= 1) return clean
  const body = clean.slice(0, -1)
  const dv = clean.slice(-1).toUpperCase()
  const formatted = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `${formatted}-${dv}`
}

function validateRut(rut: string): boolean {
  const clean = rut.replace(/[.\-]/g, '')
  if (clean.length < 7) return false
  const body = clean.slice(0, -1)
  const dv = clean.slice(-1).toUpperCase()
  let sum = 0
  let mul = 2
  for (let i = body.length - 1; i >= 0; i--) {
    sum += parseInt(body[i]) * mul
    mul = mul === 7 ? 2 : mul + 1
  }
  const expected = 11 - (sum % 11)
  const dvExpected = expected === 11 ? '0' : expected === 10 ? 'K' : String(expected)
  return dv === dvExpected
}

export default function Antiguo() {
  const navigate = useNavigate()
  const [rut, setRut] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleRutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatRut(e.target.value)
    if (formatted.replace(/[.\-]/g, '').length <= 9) {
      setRut(formatted)
      setError('')
    }
  }

  const handleLogin = async () => {
    if (!validateRut(rut)) {
      setError('RUT inválido. Verifica e intenta nuevamente.')
      return
    }
    setLoading(true)
    setError('')
    
    // En producción: llamar Edge Function auth-login
    await new Promise(r => setTimeout(r, 1500))
    
    // Simular respuesta — en producción verificar contra Dentalink/Supabase
    navigate('/portal', { state: { rut: rut.replace(/[.\-]/g, '') } })
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-5 flex items-center justify-center">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-miro-blue/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <Shield size={28} className="text-miro-gold" />
          </div>
          <h1 className="font-display text-3xl font-semibold mb-2">Portal del Paciente</h1>
          <p className="text-miro-gray">Ingresa con tu RUT para acceder a tu información</p>
        </div>

        <div className="card-dark p-7">
          <div className="mb-5">
            <label className="text-sm text-miro-gray mb-2 block">RUT</label>
            <input
              type="text"
              value={rut}
              onChange={handleRutChange}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              placeholder="12.345.678-9"
              className={`input-dark text-lg tracking-wider ${error ? 'border-red-400/50' : ''}`}
              autoFocus
            />
            {error && (
              <p className="flex items-center gap-1.5 text-red-400 text-xs mt-2">
                <AlertCircle size={12} /> {error}
              </p>
            )}
          </div>

          <button
            onClick={handleLogin}
            disabled={rut.length < 9 || loading}
            className="btn-gold w-full flex items-center justify-center gap-2"
          >
            {loading ? (
              <><Loader2 size={16} className="animate-spin" /> Verificando...</>
            ) : (
              <>Ingresar <ArrowRight size={16} /></>
            )}
          </button>
        </div>

        <div className="mt-6 text-center space-y-3">
          <p className="text-xs text-miro-gray">
            ¿Primera vez? {' '}
            <a href="/nuevo" className="text-miro-gold hover:underline">Comienza aquí</a>
          </p>
          <p className="text-xs text-miro-gray">
            ¿Problemas para ingresar? {' '}
            <a
              href={WHATSAPP.waLinkAntiguos('Hola, no puedo ingresar al portal con mi RUT')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-miro-gold hover:underline"
            >
              Escríbenos por WhatsApp
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
