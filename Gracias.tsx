import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, FileText, Camera, ArrowRight, Check, Loader2, MessageCircle } from 'lucide-react'
import { WHATSAPP } from '@/lib/constants'

type SOType = 'presupuesto' | 'radiografia' | null

export default function SegundaOpinion() {
  const navigate = useNavigate()
  const [tipo, setTipo] = useState<SOType>(null)
  const [files, setFiles] = useState<File[]>([])
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [comentario, setComentario] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles([...files, ...Array.from(e.target.files)])
    }
  }

  const handleSubmit = async () => {
    if (!tipo || !nombre.trim() || !telefono.trim()) return
    setSubmitting(true)
    // En producción: llamar Edge Function second-opinion con los archivos
    await new Promise(r => setTimeout(r, 2000))
    setDone(true)
    setSubmitting(false)
  }

  if (done) {
    return (
      <div className="min-h-screen pt-20 pb-12 px-5 flex items-center justify-center">
        <motion.div
          className="text-center max-w-md"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={32} className="text-green-400" />
          </div>
          <h2 className="font-display text-2xl font-semibold mb-3">Solicitud recibida</h2>
          <p className="text-miro-gray mb-6">
            Nuestro equipo revisará tu {tipo === 'presupuesto' ? 'presupuesto' : 'radiografía'} y te 
            contactaremos en un máximo de 48 horas con nuestra evaluación honesta.
          </p>
          <div className="space-y-3">
            <a
              href={WHATSAPP.waLinkNuevos(`Hola, acabo de enviar mi ${tipo === 'presupuesto' ? 'presupuesto' : 'radiografía'} para segunda opinión. Soy ${nombre}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full flex items-center justify-center gap-2"
            >
              <MessageCircle size={16} />
              Comunicarse por WhatsApp
            </a>
            <button onClick={() => navigate('/')} className="btn-ghost w-full">
              Volver al inicio
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-5">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-3">Segunda Opinión</h1>
          <p className="text-miro-gray text-lg mb-10">
            Sube tu presupuesto o radiografía y recibe una evaluación honesta y transparente de tus opciones.
          </p>
        </motion.div>

        {/* Tipo selection */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button
            onClick={() => setTipo('presupuesto')}
            className={`card-dark p-6 text-center transition-all ${
              tipo === 'presupuesto' ? 'border-miro-gold bg-miro-gold/5' : 'hover:border-white/20'
            }`}
          >
            <FileText size={28} className="mx-auto mb-3 text-miro-gold" />
            <p className="font-semibold">Tengo un presupuesto</p>
            <p className="text-xs text-miro-gray mt-1">De otra clínica u odontólogo</p>
          </button>
          <button
            onClick={() => setTipo('radiografia')}
            className={`card-dark p-6 text-center transition-all ${
              tipo === 'radiografia' ? 'border-miro-gold bg-miro-gold/5' : 'hover:border-white/20'
            }`}
          >
            <Camera size={28} className="mx-auto mb-3 text-miro-gold" />
            <p className="font-semibold">Tengo una radiografía</p>
            <p className="text-xs text-miro-gray mt-1">Panorámica, periapical u otra</p>
          </button>
        </div>

        <AnimatePresence>
          {tipo && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-6"
            >
              {/* Upload */}
              <div>
                <label className="card-dark border-dashed border-2 border-white/10 p-8 flex flex-col items-center cursor-pointer hover:border-miro-gold/30 transition-colors">
                  <Upload size={28} className="text-miro-gray mb-3" />
                  <p className="text-sm font-medium">
                    Sube tu {tipo === 'presupuesto' ? 'presupuesto' : 'radiografía'}
                  </p>
                  <p className="text-xs text-miro-gray mt-1">JPG, PNG, PDF — máx 10MB</p>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    multiple
                    onChange={handleFiles}
                    className="hidden"
                  />
                </label>
                
                {files.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {files.map((f, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-miro-dark">
                        <FileText size={16} className="text-miro-gold shrink-0" />
                        <span className="text-sm truncate flex-1">{f.name}</span>
                        <span className="text-xs text-miro-gray">{(f.size / 1024).toFixed(0)} KB</span>
                        <button
                          onClick={() => setFiles(files.filter((_, j) => j !== i))}
                          className="text-red-400 text-xs hover:underline"
                        >
                          Quitar
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Datos */}
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Nombre completo *"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="input-dark"
                />
                <input
                  type="tel"
                  placeholder="Teléfono * (+56 9 ...)"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  className="input-dark"
                />
                <textarea
                  placeholder="Cuéntanos tu situación (opcional)"
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                  rows={3}
                  className="input-dark resize-none"
                />
              </div>

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={!nombre.trim() || !telefono.trim() || submitting}
                className="btn-gold w-full flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <><Loader2 size={16} className="animate-spin" /> Enviando...</>
                ) : (
                  <>Enviar para revisión <ArrowRight size={16} /></>
                )}
              </button>

              <p className="text-xs text-miro-gray/60 text-center">
                Tu información es confidencial. Responderemos en un máximo de 48 horas hábiles.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
