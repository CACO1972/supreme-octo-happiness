import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Calendar, MapPin, Phone, MessageCircle } from 'lucide-react'
import { CLINIC, WHATSAPP } from '@/lib/constants'

export default function Gracias() {
  const location = useLocation()
  const state = location.state as { nombre?: string; tipo?: string; slot?: string } | null

  return (
    <div className="min-h-screen pt-20 pb-12 px-5 flex items-center justify-center">
      <motion.div
        className="max-w-md w-full text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div
          className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
        >
          <Check size={40} className="text-green-400" />
        </motion.div>

        <h1 className="font-display text-3xl font-semibold mb-3">
          ¡Todo listo{state?.nombre ? `, ${state.nombre}` : ''}!
        </h1>
        <p className="text-miro-gray text-lg mb-8">
          Tu evaluación ha sido agendada exitosamente.
        </p>

        <div className="card-dark p-6 text-left mb-8">
          <p className="text-xs text-miro-gold uppercase tracking-wider mb-4">Detalles de tu cita</p>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Calendar size={16} className="text-miro-gray shrink-0" />
              <span>Evaluación Premium con IA — 45 minutos</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin size={16} className="text-miro-gray shrink-0" />
              <span>{CLINIC.address}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone size={16} className="text-miro-gray shrink-0" />
              <span>{CLINIC.phone}</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <a
            href={WHATSAPP.waLinkNuevos(`Hola, soy ${state?.nombre || 'paciente'}. Acabo de agendar mi evaluación premium.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold w-full flex items-center justify-center gap-2"
          >
            <MessageCircle size={16} />
            Confirmar por WhatsApp
          </a>
          <Link to="/" className="btn-ghost w-full block">
            Volver al inicio
          </Link>
        </div>

        <p className="text-xs text-miro-gray/60 mt-8">
          Recibirás un recordatorio 24 horas antes de tu cita.
          Si necesitas reagendar, contáctanos por WhatsApp.
        </p>
      </motion.div>
    </div>
  )
}
