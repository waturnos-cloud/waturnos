export default function MockupCard() {
  return (
    <div className="mx-auto max-w-sm rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="rounded-2xl border border-zinc-200 p-4">
        <div className="text-sm font-semibold">WhatsApp</div>
        <div className="mt-3 space-y-3 text-sm">
          <div className="flex gap-2">
            <div className="rounded-xl bg-emerald-100 text-emerald-800 px-3 py-2">Hola 👋 Soy WATurnos</div>
          </div>
          <div className="flex gap-2 justify-end">
            <div className="rounded-xl bg-emerald-600 text-white px-3 py-2">Quiero reservar Corte – Mar 17:00</div>
          </div>
          <div className="flex gap-2">
            <div className="rounded-xl bg-emerald-100 text-emerald-800 px-3 py-2">Perfecto. Confirmá con tu seña:</div>
          </div>
          <div className="flex gap-2">
            <a className="rounded-xl bg-zinc-900 text-white px-3 py-2" href="#">Pagar seña (MP)</a>
          </div>
          <div className="flex gap-2">
            <div className="rounded-xl bg-emerald-100 text-emerald-800 px-3 py-2">Listo ✅ Te recordamos 24h antes.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
