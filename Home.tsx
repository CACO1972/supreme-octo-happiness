import { useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, FileText, CreditCard, MessageCircle, Clock, ArrowRight, LogOut } from 'lucide-react'
import { WHATSAPP } from '@/lib/constants'

export default function Portal() {
  const location = useLocation()
  const rut = (location.state as { rut?: string })?.rut || ''

  // En producción: cargar datos del paciente desde Supabase/Dentalink
  const patient = {
    nombre: 'Paciente',
    proximaCita: 'Jueves 20 Feb, 10:30',
    tratamientoActivo: 'Rehabilitación con implantes',
    saldoPendiente: 485000,
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-5">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-semibold">
                Bienvenido, {patient.nombre}
              </h1>
              <p className="text-miro-gray text-sm mt-1">Tu portal de Clínica Miró</p>
            </div>
            <Link to="/antiguo" className="btn-ghost flex items-center gap-2 text-sm">
              <LogOut size={14} /> Salir
            </Link>
          </div>
        </motion.div>

        {/* Próxima cita */}
        <motion.div
          className="card-dark p-6 mb-6 border-miro-gold/20 gold-glow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-miro-gold uppercase tracking-wider mb-2">Próxima cita</p>
              <p className="font-display text-xl font-semibold">{patient.proximaCita}</p>
              <p className="text-sm text-miro-gray mt-1">{patient.tratamientoActivo}</p>
            </div>
            <Calendar size={24} className="text-miro-gold" />
          </div>
        </motion.div>

        {/* Quick actions grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <ActionCard
            icon={<Calendar size={22} />}
            title="Mis Citas"
            desc="Ver y reagendar"
            delay={0.15}
          />
          <ActionCard
            icon={<FileText size={22} />}
            title="Historial"
            desc="Tratamientos y fichas"
            delay={0.2}
          />
          <ActionCard
            icon={<CreditCard size={22} />}
            title="Pagos"
            desc="Estado de cuenta"
            delay={0.25}
          />
          <a
            href={WHATSAPP.waLinkAntiguos(`Hola, soy paciente de Clínica Miró (RUT: ${rut})`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ActionCard
              icon={<MessageCircle size={22} />}
              title="WhatsApp"
              desc="Contactar equipo"
              delay={0.3}
            />
          </a>
        </div>

        {/* Resumen */}
        <div className="grid md:grid-cols-2 gap-5">
          {/* Tratamiento activo */}
          <motion.div
            className="card-dark p-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <p className="font-semibold text-sm mb-4">Tratamiento Activo</p>
            <p className="text-miro-white/80">{patient.tratamientoActivo}</p>
            <div className="mt-4">
              <div className="flex justify-between text-xs text-miro-gray mb-1.5">
                <span>Progreso</span>
                <span>60%</span>
              </div>
              <div className="h-2 bg-miro-dark rounded-full overflow-hidden">
                <div className="h-full bg-miro-gold rounded-full w-[60%]" />
              </div>
            </div>
          </motion.div>

          {/* Saldo pendiente */}
          <motion.div
            className="card-dark p-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <p className="font-semibold text-sm mb-4">Estado de Cuenta</p>
            <p className="font-display text-2xl font-semibold">
              {new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(patient.saldoPendiente)}
            </p>
            <p className="text-xs text-miro-gray mt-1">Saldo pendiente</p>
            <button className="btn-outline mt-4 text-sm !px-5 !py-2 flex items-center gap-2">
              Pagar en línea <ArrowRight size={14} />
            </button>
          </motion.div>
        </div>

        {/* HUMANA.AI Apps */}
        <motion.div
          className="mt-8 card-dark p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <p className="font-semibold text-sm mb-4">Tus Apps HUMANA.AI</p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {[
              { name: 'SCANDENT', emoji: '🔬' },
              { name: 'SIMETRÍA', emoji: '📐' },
              { name: 'ImplantX', emoji: '🦷' },
              { name: 'ZeroCaries', emoji: '🛡️' },
              { name: 'OrthoPro', emoji: '📏' },
              { name: 'Sentia', emoji: '💚' },
            ].map((app) => (
              <button
                key={app.name}
                className="p-3 rounded-xl bg-miro-dark hover:bg-white/[0.04] transition-colors text-center"
              >
                <span className="text-xl block mb-1">{app.emoji}</span>
                <p className="text-[10px] font-medium text-miro-gray">{app.name}</p>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function ActionCard({ icon, title, desc, delay }: {
  icon: React.ReactNode; title: string; desc: string; delay: number
}) {
  return (
    <motion.div
      className="card-dark p-5 cursor-pointer hover:border-miro-gold/20 transition-all"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <div className="text-miro-gold mb-3">{icon}</div>
      <p className="font-semibold text-sm">{title}</p>
      <p className="text-xs text-miro-gray mt-0.5">{desc}</p>
    </motion.div>
  )
}
