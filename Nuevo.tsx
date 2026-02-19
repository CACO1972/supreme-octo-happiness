import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Brain, Shield, Sparkles, Clock, MapPin, Phone } from 'lucide-react'
import { CLINIC, WHATSAPP, EVALUACION_PREMIUM } from '@/lib/constants'

export default function Home() {
  return (
    <div className="relative">
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Bg gradient */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-miro-black via-miro-black/95 to-miro-black" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-miro-gold/[0.04] rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-miro-gold/20 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-5 text-center pt-24 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-miro-gold font-medium tracking-[0.25em] uppercase text-xs mb-6">
              Primera clínica dental con IA en Chile
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-semibold leading-[1.1] mb-6">
              Odontología que{' '}
              <span className="text-miro-gold italic">anticipa</span>
            </h1>
            <p className="text-miro-gray text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
              Donde 27 años de experiencia en implantología se encuentran con 
              inteligencia artificial. Más de 11.000 implantes colocados. 
              Ahora con diagnóstico predictivo.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/nuevo" className="btn-gold flex items-center gap-2 text-base">
                Iniciar Evaluación con IA
                <ArrowRight size={18} />
              </Link>
              <Link to="/segunda-opinion" className="btn-outline text-base">
                Pedir Segunda Opinión
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ 3 RUTAS ═══ */}
      <section className="py-24 px-5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              ¿Cómo podemos ayudarte?
            </h2>
            <p className="text-miro-gray text-lg">Elige tu camino según lo que necesites</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            <RouteCard
              to="/nuevo"
              icon={<Brain size={28} />}
              title="Soy Paciente Nuevo"
              desc="Evaluación inteligente con IA. Diagnóstico preliminar, aranceles transparentes y agenda directa."
              cta="Comenzar evaluación"
              badge="IA Predictiva"
              delay={0}
            />
            <RouteCard
              to="/antiguo"
              icon={<Shield size={28} />}
              title="Soy Paciente Antiguo"
              desc="Accede a tu portal con tu RUT. Revisa historial, próximas citas y comunícate con tu equipo."
              cta="Ingresar al portal"
              delay={0.1}
            />
            <RouteCard
              to="/segunda-opinion"
              icon={<Sparkles size={28} />}
              title="Quiero Segunda Opinión"
              desc="Sube tu presupuesto o radiografía y recibe una evaluación honesta de tus opciones."
              cta="Pedir segunda opinión"
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* ═══ HUMANA.AI ═══ */}
      <section className="py-24 px-5 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-miro-gold tracking-[0.2em] uppercase text-xs font-medium mb-4">
              Powered by HUMANA.AI
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              7 Aplicaciones de IA Dental
            </h2>
            <p className="text-miro-gray text-lg max-w-2xl mx-auto">
              Un ecosistema completo de inteligencia artificial diseñado para anticipar, 
              diagnosticar y transformar tu salud oral.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'SCANDENT', desc: 'Pre-diagnóstico IA', emoji: '🔬' },
              { name: 'SIMETRÍA', desc: 'Análisis facial', emoji: '📐' },
              { name: 'ImplantX', desc: 'Riesgo implantológico', emoji: '🦷' },
              { name: 'ZeroCaries', desc: 'Prevención predictiva', emoji: '🛡️' },
              { name: 'OrthoPro', desc: 'Planificación ortodóncica', emoji: '📏' },
              { name: 'Copilot', desc: 'Asistente clínico', emoji: '🤖' },
              { name: 'Sentia', desc: 'Bienestar emocional', emoji: '💚' },
              { name: 'ARMONÍA', desc: 'Índice de belleza contextual', emoji: '🎭' },
            ].map((app, i) => (
              <motion.div
                key={app.name}
                className="card-dark p-5 text-center hover:border-miro-gold/20 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <span className="text-2xl mb-2 block">{app.emoji}</span>
                <p className="font-semibold text-sm">{app.name}</p>
                <p className="text-miro-gray text-xs mt-1">{app.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ EVALUACIÓN PREMIUM ═══ */}
      <section className="py-24 px-5 border-t border-white/[0.04]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
            Evaluación Premium con IA
          </h2>
          <p className="text-miro-gray text-lg mb-8">
            {EVALUACION_PREMIUM.duracion} de evaluación presencial con tecnología de punta
          </p>
          
          <div className="card-dark p-8 md:p-10 gold-glow text-left">
            <div className="flex items-baseline justify-between mb-8">
              <div>
                <p className="text-miro-gold text-sm font-medium uppercase tracking-wider">Todo incluido</p>
                <p className="font-display text-4xl font-semibold mt-1">{EVALUACION_PREMIUM.precioFormateado}</p>
              </div>
              <Clock size={20} className="text-miro-gray" />
            </div>
            
            <ul className="space-y-3 mb-8">
              {EVALUACION_PREMIUM.incluye.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <span className="text-miro-gold mt-0.5">✓</span>
                  <span className="text-miro-white/80">{item}</span>
                </li>
              ))}
            </ul>

            <Link to="/nuevo" className="btn-gold w-full flex items-center justify-center gap-2">
              Comenzar Ahora
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="py-16 px-5 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 bg-miro-gold rounded-lg flex items-center justify-center">
                  <span className="font-display font-bold text-miro-black text-sm">M</span>
                </div>
                <span className="font-display text-lg font-semibold">Clínica Miró</span>
              </div>
              <p className="text-miro-gray text-sm leading-relaxed">
                Odontología predictiva con inteligencia artificial. 
                Fundada en 2008, más de 11.000 implantes colocados.
              </p>
            </div>

            <div>
              <p className="font-semibold text-sm mb-4">Contacto</p>
              <div className="space-y-2 text-sm text-miro-gray">
                <p className="flex items-center gap-2"><MapPin size={14} /> {CLINIC.address}</p>
                <p className="flex items-center gap-2"><Phone size={14} /> {CLINIC.phone}</p>
                <p>Nuevos: <a href={WHATSAPP.waLinkNuevos('Hola')} className="text-miro-gold hover:underline">WhatsApp</a></p>
                <p>Antiguos: <a href={WHATSAPP.waLinkAntiguos('Hola')} className="text-miro-gold hover:underline">WhatsApp</a></p>
              </div>
            </div>

            <div>
              <p className="font-semibold text-sm mb-4">Accesos</p>
              <div className="space-y-2 text-sm">
                <Link to="/nuevo" className="block text-miro-gray hover:text-miro-white transition-colors">Evaluación con IA</Link>
                <Link to="/segunda-opinion" className="block text-miro-gray hover:text-miro-white transition-colors">Segunda Opinión</Link>
                <Link to="/antiguo" className="block text-miro-gray hover:text-miro-white transition-colors">Portal Paciente</Link>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-miro-gray">© {new Date().getFullYear()} Clínica Miró. Todos los derechos reservados.</p>
            <p className="text-xs text-miro-gray/60">Powered by HUMANA.AI</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function RouteCard({ to, icon, title, desc, cta, badge, delay = 0 }: {
  to: string; icon: React.ReactNode; title: string; desc: string; cta: string; badge?: string; delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
    >
      <Link
        to={to}
        className="card-dark p-7 flex flex-col h-full group hover:border-miro-gold/20 transition-all duration-300"
      >
        {badge && (
          <span className="text-[10px] font-semibold uppercase tracking-wider text-miro-gold bg-miro-gold/10 px-2.5 py-1 rounded-full w-fit mb-4">
            {badge}
          </span>
        )}
        <div className="text-miro-gold mb-4">{icon}</div>
        <h3 className="font-display text-xl font-semibold mb-2">{title}</h3>
        <p className="text-miro-gray text-sm leading-relaxed flex-1 mb-6">{desc}</p>
        <span className="flex items-center gap-2 text-sm font-medium text-miro-gold group-hover:gap-3 transition-all">
          {cta}
          <ArrowRight size={14} />
        </span>
      </Link>
    </motion.div>
  )
}
