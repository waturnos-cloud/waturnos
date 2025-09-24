'use client';

import { useState } from 'react';
import MockupCard from '../components/MockupCard';
import { WhatsAppIcon, CalendarChat, Check, MP, Shield, Bell, ListIcon, Dashboard } from '../components/icons';

const PHONE_E164 = process.env.NEXT_PUBLIC_WA_PHONE || '+5492235653778';
const CONTACT_TARGET = process.env.NEXT_PUBLIC_CONTACT_URL || '';

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-white border border-zinc-200 px-3 py-1 text-xs text-zinc-600 shadow-sm">
      {children}
    </span>
  );
}

function StepCard({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 font-bold">{number}</div>
        <h3 className="font-semibold text-lg">{title}</h3>
      </div>
      <p className="mt-3 text-zinc-600">{children}</p>
    </div>
  );
}

function Feature({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
          {icon}
        </div>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <p className="mt-3 text-zinc-600">{children}</p>
    </div>
  );
}

function PriceCard({ name, price, features, highlighted, cta }: { name: string; price: string; features: string[]; highlighted?: boolean; cta: () => void }) {
  return (
    <div className={`rounded-3xl border p-6 bg-white ${highlighted ? "border-emerald-300 shadow-lg" : "border-zinc-200"}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">{name}</h3>
        {highlighted && <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">Recomendado</span>}
      </div>
      <p className="mt-2 text-3xl font-extrabold text-zinc-900">{price}</p>
      <ul className="mt-4 space-y-2 text-zinc-600">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2"><Check /> <span>{f}</span></li>
        ))}
      </ul>
      <button onClick={cta} className="mt-6 w-full rounded-2xl bg-emerald-600 text-white py-2.5 font-semibold hover:shadow">
        Empezar ahora
      </button>
    </div>
  );
}

export default function Page() {
  const [form, setForm] = useState({ nombre: '', email: '', rubro: '', mensaje: '' });
  const [status, setStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle');

  const openWhatsApp = () => {
    const url = `https://wa.me/${PHONE_E164.replace(/[^\d]/g, '')}?text=${encodeURIComponent('Hola WATurnos! Quiero una demo.')}`;
    window.open(url, '_blank');
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setStatus('sending');
      const endpoint = CONTACT_TARGET || '/api/contact';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Bad status');
      setStatus('sent');
    } catch (e) {
      console.error(e);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-zinc-100">
        <nav className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CalendarChat className="w-7 h-7 text-emerald-600" />
            <span className="font-semibold text-xl">WATurnos</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#como-funciona" className="hover:text-emerald-600">Cómo funciona</a>
            <a href="#features" className="hover:text-emerald-600">Características</a>
            <a href="#precios" className="hover:text-emerald-600">Precios</a>
            <a href="#contacto" className="hover:text-emerald-600">Contacto</a>
          </div>
          <button onClick={openWhatsApp} className="hidden md:inline-flex items-center gap-2 rounded-2xl border border-emerald-600 px-4 py-2 text-emerald-700 hover:bg-emerald-50 transition">
            <WhatsAppIcon className="w-5 h-5" />
            Demo por WhatsApp
          </button>
        </nav>
      </header>

      <section className="bg-gradient-to-b from-emerald-50 to-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-zinc-900">
              Turnos y cobros <span className="text-emerald-600">directo por WhatsApp</span>
            </h1>
            <p className="mt-5 text-lg text-zinc-600">
              WATurnos reduce los <strong>no‑shows</strong> con <strong>señas por Mercado Pago</strong> y
              <strong> recordatorios automáticos</strong> por WhatsApp. Sin apps extra. Sin complicaciones.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button onClick={openWhatsApp} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3 text-white font-semibold shadow hover:shadow-lg transition">
                <WhatsAppIcon className="w-5 h-5" /> Solicitar demo
              </button>
              <a href="#como-funciona" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-300 px-6 py-3 text-zinc-700 hover:bg-zinc-50">
                Ver cómo funciona
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-zinc-600">
              <Badge>Sin contratos</Badge>
              <Badge>Setup en 5 minutos</Badge>
              <Badge>Soporte local</Badge>
            </div>
          </div>
          <div className="relative">
            <MockupCard />
          </div>
        </div>
      </section>

      <section id="como-funciona" className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-bold">Cómo funciona</h2>
        <p className="mt-2 text-zinc-600">En tres pasos simples:</p>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <StepCard number={1} title="Configura tus servicios">
            Carga tus servicios, precios y disponibilidad semanal. ¡Listo en minutos!
          </StepCard>
          <StepCard number={2} title="Compartí tu link o QR">
            Tus clientes reservan por WhatsApp y reciben el link de <strong>seña</strong>.
          </StepCard>
          <StepCard number={3} title="Confirmación y recordatorio">
            El pago confirma el turno. Enviamos recordatorios 24/48h antes automáticamente.
          </StepCard>
        </div>
      </section>

      <section id="features" className="bg-zinc-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold">Lo que te da WATurnos</h2>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Feature title="Señas con Mercado Pago" icon={<MP />}>Asegurá asistencia cobrando una seña al reservar.</Feature>
            <Feature title="WhatsApp‑first" icon={<WhatsAppIcon className='w-6 h-6' />}>Tus clientes no instalan nada. Todo ocurre en WhatsApp.</Feature>
            <Feature title="Anti doble‑reserva" icon={<Shield />}>Bloqueos transaccionales y agenda en tiempo real.</Feature>
            <Feature title="Recordatorios automáticos" icon={<Bell />}>Reducí faltazos con mensajes 24/48h antes.</Feature>
            <Feature title="Lista de espera (Pro)" icon={<ListIcon />}>Reoferta automática si alguien cancela.</Feature>
            <Feature title="Panel simple" icon={<Dashboard />}>Calendario, estados de pago, clientes y notas.</Feature>
          </div>
        </div>
      </section>

      <section id="precios" className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-bold">Precios simples</h2>
        <p className="mt-2 text-zinc-600">Pagás por mes. Cancelás cuando quieras.</p>
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <PriceCard name="Básico" price="$10.000 / mes" features={["Turnos ilimitados","Señas MP","Recordatorios WA","Panel admin"]} cta={() => openWhatsApp()} />
          <PriceCard name="Pro" highlighted price="$22.000 / mes" features={["Todo lo del Básico","Multi‑staff","Lista de espera","Campañas WA","Reportes básicos"]} cta={() => openWhatsApp()} />
        </div>
        <p className="mt-4 text-xs text-zinc-500">* Precios de referencia. No incluyen comisiones del procesador de pagos.</p>
      </section>

      <section id="contacto" className="bg-zinc-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold">¿Hablamos?</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-zinc-200 p-6 bg-white">
              <form onSubmit={onSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium">Nombre</label>
                  <input required className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500" value={form.nombre} onChange={(e)=>setForm({...form, nombre:e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium">Email</label>
                  <input type="email" required className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium">Rubro</label>
                  <input className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Peluquería, estética, pádel, etc." value={form.rubro} onChange={(e)=>setForm({...form, rubro:e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium">Mensaje</label>
                  <textarea rows={4} className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500" value={form.mensaje} onChange={(e)=>setForm({...form, mensaje:e.target.value})}></textarea>
                </div>
                <div className="flex items-center gap-3">
                  <button type="submit" disabled={status!=='idle' && status!=='error'} className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-5 py-2.5 text-white font-semibold hover:shadow">
                    Enviar consulta
                  </button>
                  <a href={`https://wa.me/${PHONE_E164.replace(/[^\d]/g, '')}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl border border-emerald-600 px-5 py-2.5 text-emerald-700 hover:bg-emerald-50">
                    <WhatsAppIcon className="w-5 h-5"/> Escribir por WhatsApp
                  </a>
                </div>
                {status === 'sending' && <p className="text-sm text-zinc-500">Enviando…</p>}
                {status === 'sent' && <p className="text-sm text-emerald-600">¡Gracias! Te responderemos a la brevedad.</p>}
                {status === 'error' && <p className="text-sm text-red-600">Ocurrió un error. Probá nuevamente o escribinos por WhatsApp.</p>}
              </form>
            </div>
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-zinc-600">También podés escribirnos directo por WhatsApp o seguirnos en redes:</p>
                <div className="mt-4 flex items-center gap-3">
                  <a className="inline-flex items-center gap-2 rounded-2xl border border-zinc-300 px-4 py-2 text-zinc-700 hover:bg-zinc-50" href="https://instagram.com/waturnos" target="_blank" rel="noreferrer">Instagram</a>
                  <a className="inline-flex items-center gap-2 rounded-2xl border border-zinc-300 px-4 py-2 text-zinc-700 hover:bg-zinc-50" href="https://facebook.com/waturnos" target="_blank" rel="noreferrer">Facebook</a>
                  <a className="inline-flex items-center gap-2 rounded-2xl border border-zinc-300 px-4 py-2 text-zinc-700 hover:bg-zinc-50" href="https://linkedin.com/company/waturnos" target="_blank" rel="noreferrer">LinkedIn</a>
                </div>
              </div>
              <div className="mt-10 rounded-3xl border border-zinc-200 p-6 bg-white">
                <h3 className="font-semibold">Beneficios rápidos</h3>
                <ul className="mt-3 list-disc pl-6 text-zinc-600 space-y-1">
                  <li>Bajá faltazos con señas y recordatorios.</li>
                  <li>Organizá tu agenda sin WhatsApp caótico.</li>
                  <li>El cliente final no instala nada.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 text-sm text-zinc-600 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <CalendarChat className="w-6 h-6 text-emerald-600" />
            <span>© {new Date().getFullYear()} WATurnos. Todos los derechos reservados.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-emerald-700">Términos</a>
            <a href="#" className="hover:text-emerald-700">Privacidad</a>
            <a href="mailto:soporte@waturnos.com.ar" className="hover:text-emerald-700">soporte@waturnos.com.ar</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
