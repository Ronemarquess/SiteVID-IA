import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const whatsapp = 'https://wa.me/message/D6DNX34I76R3N1'
const catalogo = 'https://wa.me/c/557981254140'
const instagram = 'https://www.instagram.com/agenciavidai'
const mensagem = (texto: string) => `https://wa.me/557981254140?text=${encodeURIComponent(texto)}`
const menu = [['Início', 'inicio'], ['Sobre', 'sobre'], ['Serviços', 'servicos'], ['Planos', 'planos'], ['Resultados', 'resultados'], ['FAQ', 'faq'], ['Contato', 'contato']]
const shell = 'mx-auto w-full max-w-[1344px] px-5 sm:px-8 lg:px-14'
const muted = 'text-[#b9b9ca]'
const paths: Record<string, string> = {
  arrow: 'M5 12h14m-6-6 6 6-6 6', up: 'M6 18 18 6M8 6h10v10', left: 'm14 6-6 6 6 6', right: 'm10 6 6 6-6 6', check: 'm5 12 4 4L19 6', plus: 'M12 5v14M5 12h14', menu: 'M4 7h16M4 12h16M4 17h16', close: 'm6 6 12 12M18 6 6 18',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  edit: 'm13 6 5 5M4 20l5-1L20 8a2.1 2.1 0 0 0-4-4L5 15l-1 5Z', social: 'M4 5h16v12H9l-5 4V5Zm4 5h8m-8 3h5',
  web: 'M3 5h18v14H3V5Zm0 4h18m-11 3-2 2 2 2m4-4 2 2-2 2', bag: 'M5 8h14l2 13H3L5 8Zm4 0V6a3 3 0 0 1 6 0v2', target: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-5 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-5 0h.01',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7l1-8Z', shape: 'm12 3 9 5v8l-9 5-9-5V8l9-5Zm0 0v18M3 8l18 8m0-8L3 16',
  chart: 'M3 3v18h18M7 16l5-5 4 2 5-7m-5 0h5v5', funnel: 'M3 4h18l-7 9v5l-4 2v-7L3 4Z', type: 'M4 5h16M12 5v14m-4 0h8M4 5v4m16-4v4',
  video: 'M3 5h18v14H3zm7 4 5 3-5 3z', heart: 'M12 21 4 13a5 5 0 0 1 8-6 5 5 0 0 1 8 6l-8 8Z', food: 'M4 3v6a3 3 0 0 0 6 0V3M7 3v18m12 0V3c-3 2-4 5-4 10h4',
  glasses: 'M2 11h2m7 2h2m7-2h2M4 11h7v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4Zm9 0h7v4a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-4Z', house: 'm3 11 9-8 9 8v10H3V11Zm6 10v-7h6v7', gym: 'M5 8v8m14-8v8M2 10v4m20-4v4M5 12h14', car: 'M4 16v4m16-4v4M3 11l2-5h14l2 5M3 11h18v6H3v-6Zm3 3h1m10 0h1',
  mail: 'M3 5h18v14H3V5Zm0 1 9 7 9-7', instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm8 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm2-5h.01',
}
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{name === 'wa' ? <><path d="M20.8 11.8a8.8 8.8 0 0 1-13 7.9L3 21l1.3-4.7a8.8 8.8 0 1 1 16.5-4.5Z"/><path d="M8.5 7.4c-.8 0-1.4 1-1.4 1.9 0 2.5 3.1 5.8 5.8 6.5 1.1.3 2.5 0 3-1.5l.1-.6-2.5-1.2-.8 1c-1.5-.5-2.6-1.5-3.3-2.9l.7-.9-1-2.3h-.6Z"/></> : <path d={paths[name]}/>}</svg>
}
function Spark({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 60 60" fill="currentColor" className={className}><path d="M30 0 34.8 21.4 51.2 8.8 38.6 25.2 60 30 38.6 34.8 51.2 51.2 34.8 38.6 30 60 25.2 38.6 8.8 51.2 21.4 34.8 0 30 21.4 25.2 8.8 8.8 25.2 21.4Z"/></svg>
}
function Logo() {
  return <a href="#inicio" aria-label="VID-IA, início" className="inline-flex min-h-11 shrink-0 items-center gap-2"><Spark className="w-6 text-[#faff56]"/><span className="font-display text-[31px] leading-none font-extrabold tracking-[-.075em]">VID<span className="text-[#faff56]">-</span>IA<span className="text-[#faff56]">.</span></span></a>
}
function LinkButton({ href, children, icon = 'up', kind = 'yellow' }: { href: string; children: ReactNode; icon?: string; kind?: 'yellow' | 'dark' | 'blue' }) {
  return <a href={href} {...(href.startsWith('https://') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-4 py-3 text-center text-sm font-bold transition-colors ${kind === 'yellow' ? 'bg-[#faff56] text-[#101015] hover:bg-white' : kind === 'blue' ? 'bg-[#2425d5] text-white hover:bg-[#3637e5]' : 'border border-white/25 bg-[#111118] text-white hover:border-white/70'}`}><Icon name={icon} size={19}/>{children}</a>
}
function Label({ children }: { children: ReactNode }) {
  return <span className="inline-flex w-fit items-center gap-2.5 font-mono text-[14px] font-bold tracking-[.12em] uppercase text-[#faff56]"><span className="h-1.5 w-1.5 bg-[#faff56]"/>{children}</span>
}
function Heading({ label, children }: { label: string; children: ReactNode }) {
  return <div className="mb-9"><Label>{label}</Label><h2 className="mt-4 max-w-3xl font-display text-4xl leading-[.99] font-extrabold tracking-[-.065em] sm:text-6xl">{children}</h2></div>
}
function Mascote({ small = false }: { small?: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative isolate overflow-hidden bg-[#080910] ${small ? 'min-h-[260px] rounded-2xl border border-white/10' : 'h-full min-h-[320px] sm:min-h-[420px]'}`}>
      {failed ? <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,#2826b5,transparent_70%)] text-center"><span className="font-display text-5xl font-bold text-[#faff56]">VID-IA.</span></div> :
        <img
          src="/fotos/foto-vid-ia.png"
          alt="Mascote da VID-IA: estátua clássica com coroa cravejada, óculos pixelados e bola de chiclete rosa"
          width="474"
          height="474"
          onError={() => setFailed(true)}
          loading={small ? 'lazy' : 'eager'}
          fetchPriority={small ? 'auto' : 'high'}
          className={`absolute inset-0 h-full w-full object-cover ${small ? 'object-[50%_30%]' : 'object-[50%_36%]'}`}
        />}
      <div aria-hidden="true" className={`absolute inset-0 ${small ? 'bg-gradient-to-t from-[#080910]/80 via-transparent' : 'bg-[linear-gradient(90deg,#080910_0%,transparent_20%,transparent_87%,#080910_100%),linear-gradient(0deg,#080910_0%,transparent_22%,transparent_89%,#080910_100%)]'}`}/>
      <Spark className={`absolute text-[#faff56] ${small ? 'right-5 top-5 w-9' : 'left-[14%] top-[19%] w-8 sm:w-11'}`}/>
      {!small && <>
        <Spark className="absolute right-[9%] top-[26%] w-5 text-[#ff54ad] sm:w-7"/>
        <div className="absolute right-[6%] bottom-[7%] grid aspect-square w-[100px] rotate-[10deg] place-content-center rounded-full bg-[#ff55ae] text-center text-[#120b15] shadow-[0_0_0_4px_#080910,0_0_0_5px_#ff55ae] sm:right-[8%] sm:w-[132px]">
          <strong className="font-display text-3xl leading-none font-extrabold tracking-[-.08em] sm:text-[43px]">+80</strong>
          <span className="mt-1 font-mono text-xs leading-none font-bold uppercase">clientes<br/>atendidos</span>
        </div>
      </>}
    </div>
  )
}

const services = [
  ['edit', 'Criação de conteúdo', 'Posts, criativos e vídeos para apresentar sua empresa.'], ['social', 'Gestão de redes sociais', 'Organização do perfil e conteúdo nas redes.'], ['web', 'Desenvolvimento de sites', 'Sites institucionais para apresentar seu negócio.'],
  ['bag', 'Loja online', 'Uma loja para vender pela internet.'], ['target', 'Landing pages', 'Páginas para captar contatos e divulgar ofertas.'], ['bolt', 'Tráfego pago', 'Anúncios no Meta e no Google.'],
  ['shape', 'Identidade visual', 'Uma identidade para sua marca ser reconhecida.'], ['chart', 'Estratégia', 'Planejamento a partir do diagnóstico da empresa.'], ['funnel', 'Funis de vendas', 'Do primeiro contato à oportunidade de venda.'],
  ['type', 'Copywriting', 'Textos para anúncios, páginas e redes sociais.'], ['chart', 'Gerenciamento de tráfego', 'Acompanhamento dos anúncios e dos resultados.'],
]
const niches = [
  ['heart', 'Clínicas', 'Vídeos e anúncios para novos pacientes.'], ['food', 'Restaurantes', 'Cardápio digital e pedidos no WhatsApp.'], ['glasses', 'Óticas', 'Divulgação de armações e ofertas.'], ['bag', 'Lojas e moda', 'Vitrine digital para coleções e produtos.'], ['house', 'Móveis e casa', 'Catálogo de produtos e pedidos de orçamento.'],
  ['shape', 'Beleza', 'Divulgação de serviços e agendamentos.'], ['gym', 'Academias', 'Campanhas para atrair novos alunos.'], ['house', 'Imobiliárias', 'Divulgação de imóveis e contatos para visitas.'], ['car', 'Auto', 'Anúncios para veículos e serviços automotivos.'], ['plus', 'Farmácias', 'Divulgação de ofertas para o público local.'],
]
const plans = [
  { name: 'Start', revenue: 'Até R$ 10 mil/mês', price: '1.197', items: ['12 posts/mês', '1 rede social', 'Perfil organizado', 'Anúncio local no WhatsApp', 'Relatório simples'], views: '5–15 mil', leads: '10–30' },
  { name: 'Crescimento', revenue: 'De R$ 10 a 30 mil/mês', price: '2.497', items: ['20 conteúdos/mês', 'Tráfego Meta + Google', 'Criativos novos todo mês', 'Relatório de leads'], views: '15–40 mil', leads: '25–75', featured: true },
  { name: 'Profissional', revenue: 'De R$ 30 a 60 mil/mês', price: '4.497', items: ['Conteúdo em 2 redes + vídeos', 'Tráfego com remarketing', 'Landing page inclusa', 'Reunião mensal'], views: '35–90 mil', leads: '60–150' },
  { name: 'Escala', revenue: 'De R$ 60 a 100 mil/mês', price: '7.497', items: ['Estratégia completa', 'Vídeos semanais', 'Site/landing pages e automação', 'Dashboard de resultados'], views: '80–180 mil', leads: '120–300' },
]
const extras = [['bolt', 'Gestão de tráfego pago', 'A partir de R$ 1.197/mês'], ['target', 'Landing page', 'R$ 897'], ['web', 'Site institucional', 'R$ 1.997'], ['bag', 'Loja online', 'R$ 2.497'], ['shape', 'Identidade visual', 'R$ 697'], ['video', 'Vídeo de anúncio', 'R$ 297']]
const faq = [
  ['Quero um orçamento — como funciona?', 'Chame a gente no WhatsApp ou preencha o formulário. Agendamos uma conversa para entender o que sua empresa precisa.'],
  ['Quais serviços vocês fazem?', 'Criação de conteúdo, gestão de redes sociais, sites, lojas online, landing pages, tráfego pago, identidade visual, estratégia, funis de vendas e copywriting.'],
  ['Vocês atendem minha cidade?', 'Sim! Somos de Lagarto/SE e atendemos todo o Brasil, por agendamento.'],
  ['Como funciona o pagamento?', 'Os planos são mensais, com gestão e verba de anúncios, sem fidelidade. Também oferecemos serviços avulsos.'],
]

function Carousel({ cards, title }: { cards: ReactNode[]; title: string }) {
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; scroll: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)
  const [active, setActive] = useState(0)
  const [last, setLast] = useState(0)
  const [paused, setPaused] = useState(false)
  const [focused, setFocused] = useState(false)
  const [manualPause, setManualPause] = useState(false)
  const step = () => {
    const el = track.current
    return el && el.children.length > 1 ? (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft : 1
  }
  const go = (index: number) => track.current?.scrollTo({ left: index * step(), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  useEffect(() => {
    const el = track.current
    if (!el) return
    const measure = () => {
      const end = Math.round((el.scrollWidth - el.clientWidth) / step())
      setLast(end)
      setActive(Math.min(end, Math.round(el.scrollLeft / step())))
    }
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    el.addEventListener('scroll', measure, { passive: true })
    measure()
    return () => { ro.disconnect(); el.removeEventListener('scroll', measure) }
  }, [])
  useEffect(() => {
    if (manualPause || paused || focused || !last || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      const bounds = track.current?.getBoundingClientRect()
      if (!document.hidden && bounds && bounds.bottom > 0 && bounds.top < innerHeight) go(active >= last ? 0 : active + 1)
    }, 4500)
    return () => window.clearInterval(timer)
  }, [active, focused, last, manualPause, paused])
  return <div role="region" aria-label={title} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setFocused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
    <div ref={track} tabIndex={0} aria-label={`Itens de ${title.toLowerCase()}`} className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 pl-1 pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      onPointerDown={(e) => { suppressClick.current = false; if (e.pointerType === 'mouse' && e.button === 0) drag.current = { x: e.clientX, scroll: e.currentTarget.scrollLeft, moved: false } }}
      onPointerMove={(e) => {
        if (!drag.current || !e.buttons) return
        const dx = e.clientX - drag.current.x
        if (Math.abs(dx) < 7 && !drag.current.moved) return
        if (!drag.current.moved) { drag.current.moved = true; e.currentTarget.setPointerCapture(e.pointerId); e.currentTarget.style.scrollSnapType = 'none' }
        e.currentTarget.scrollLeft = drag.current.scroll - dx
      }}
      onPointerUp={(e) => { if (drag.current?.moved) { suppressClick.current = true; e.currentTarget.style.scrollSnapType = ''; go(Math.round(e.currentTarget.scrollLeft / step())) }; drag.current = null }}
      onPointerCancel={(e) => { drag.current = null; e.currentTarget.style.scrollSnapType = '' }}
      onClickCapture={(e) => { if (suppressClick.current && e.detail > 0) { e.preventDefault(); e.stopPropagation(); suppressClick.current = false } }}>
      {cards.map((card, index) => <div key={index} className="flex shrink-0 basis-[88%] snap-start select-none sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)]">{card}</div>)}
    </div>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap items-center" aria-label="Posições do carrossel">
        {Array.from({ length: last + 1 }, (_, index) => <button key={index} type="button" aria-label={`Ir para posição ${index + 1}`} aria-current={index === active ? 'true' : undefined} onClick={() => go(index)} className="grid h-11 w-6 place-items-center rounded"><span className={`h-1.5 rounded-full transition-all ${index === active ? 'w-5 bg-[#faff56]' : 'w-1.5 bg-[#858598]'}`}/></button>)}
      </div>
      <div className="flex items-center gap-2">
        <button type="button" aria-pressed={manualPause} onClick={() => setManualPause(!manualPause)} className="min-h-11 rounded px-2 text-sm text-[#c8c8d5] hover:text-white">{manualPause ? 'Retomar' : 'Pausar'}</button>
        {[['left', 'Anterior', -1], ['right', 'Próximo', 1]].map(([icon, text, delta]) => <button type="button" key={icon} aria-label={String(text)} onClick={() => go((active + Number(delta) + last + 1) % (last + 1))} className="grid size-11 place-items-center rounded-full border border-white/20 hover:border-[#faff56] hover:text-[#faff56]"><Icon name={String(icon)}/></button>)}
      </div>
    </div>
  </div>
}

function Card({ children, featured = false }: { children: ReactNode; featured?: boolean }) {
  return <article className={`group relative isolate flex w-full flex-col overflow-hidden rounded-2xl p-px ${featured ? 'bg-[#faff56]' : 'bg-[#30303c]'}`}>
    <div aria-hidden="true" className={`absolute top-1/2 left-1/2 -z-10 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-[border-spin_6s_linear_infinite] bg-[conic-gradient(from_0deg,#3338ff,#ff4da6,#faff56,#3338ff)] transition-opacity ${featured ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'}`}/>
    <div className={`flex h-full flex-col rounded-[15px] p-5 sm:p-7 ${featured ? 'bg-[#2020a8]' : 'bg-[#111118]'}`}>{children}</div>
  </article>
}
function QuoteForm() {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const text = `Olá, VID-IA! Quero pedir um orçamento.\n\nNome: ${data.get('nome')}\nEmpresa: ${data.get('empresa')}\nCidade: ${data.get('cidade')}\nO que procuro: ${data.get('procura')}`
    window.open(mensagem(text), '_blank', 'noopener,noreferrer')
  }
  const field = 'mt-1.5 min-h-12 w-full rounded-lg border border-[#525269] bg-[#0b0b12] px-3 py-2 text-white'
  return <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-white/15 bg-[#111118] p-5 sm:grid-cols-2 sm:p-7">
    {([['Nome', 'nome', 'name'], ['Empresa', 'empresa', 'organization'], ['Cidade', 'cidade', 'address-level2']]).map(([label, name, autocomplete]) => <label key={name} className={`text-sm font-bold ${name === 'cidade' ? 'sm:col-span-2' : ''}`}>{label}<input name={name} autoComplete={autocomplete} required maxLength={120} className={field}/></label>)}
    <label className="text-sm font-bold sm:col-span-2">O que você procura?<textarea name="procura" required maxLength={1000} rows={3} className={field}/></label>
    <button type="submit" className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#faff56] px-4 text-sm font-extrabold text-[#111118] hover:bg-white sm:col-span-2"><Icon name="wa"/>Enviar pelo WhatsApp</button>
  </form>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const marquee = ['Design', 'Publicidade', 'Redes sociais', 'Tráfego pago', 'Sites']
  return <>
    <a href="#conteudo" className="sr-only z-[100] bg-[#faff56] p-3 text-black focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Ir para o conteúdo</a>
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080910]/95 backdrop-blur-md" onKeyDown={(event) => { if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus() } }}>
      <div className={`${shell} flex h-[73px] items-center justify-between gap-4`}>
        <Logo/>
        <nav aria-label="Menu principal" className="hidden items-center gap-4 lg:flex xl:gap-6">
          {menu.map(([label, id], index) => <a key={id} href={`#${id}`} className={`flex min-h-11 items-center text-sm font-semibold hover:text-[#faff56] ${index === 0 ? 'text-[#faff56]' : 'text-[#dedee7]'}`}>{label}</a>)}
        </nav>
        <div className="hidden lg:block"><LinkButton href={whatsapp}>Orçamento sem compromisso</LinkButton></div>
        <button type="button" ref={menuButton} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="menu-mobile" onClick={() => setMenuOpen(!menuOpen)} className="grid size-11 place-items-center rounded-lg border border-white/20 lg:hidden"><Icon name={menuOpen ? 'close' : 'menu'}/></button>
      </div>
      <nav id="menu-mobile" aria-label="Menu móvel" hidden={!menuOpen} className="absolute inset-x-0 top-full max-h-[calc(100dvh-73px)] overflow-auto border-b border-white/20 bg-[#111118] px-5 py-3 lg:hidden">
        {menu.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center border-b border-white/10 text-sm font-semibold">{label}</a>)}
        <div className="py-3"><LinkButton href={whatsapp}>Orçamento sem compromisso</LinkButton></div>
      </nav>
    </header>
    <main id="conteudo" tabIndex={-1}>
      <section id="inicio" className="relative isolate">
        <div className={`${shell} relative grid items-center gap-3 pt-11 sm:pt-14 lg:min-h-[585px] lg:grid-cols-[.95fr_1.05fr] lg:gap-0 lg:py-12`}>
          <div className="relative z-10 motion-safe:animate-[enter_.65s_ease-out_both]">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#454656] bg-[#111118] px-3 py-1.5 font-mono text-sm font-semibold tracking-[.055em] text-white uppercase"><Icon name="pin" size={15}/> Lagarto/SE <span className="text-[#faff56]">•</span> Todo o Brasil</p>
            <h1 className="font-display text-[clamp(3rem,7vw,5.75rem)] leading-[.95] font-extrabold tracking-[-.076em]">
              Design &<br/>publicidade<br/><span className="text-[#faff56]">para o seu<br className="hidden lg:block"/> negócio<span className="text-[#ff55ae]">.</span></span>
            </h1>
            <p className={`mt-6 max-w-[430px] text-[17px] leading-relaxed ${muted}`}>Redes sociais, sites e tráfego pago pra sua empresa vender mais. Atendemos todo o Brasil.</p>
            <div className="mt-7 flex flex-wrap gap-3"><LinkButton href={whatsapp} icon="wa">Pedir orçamento no WhatsApp</LinkButton><LinkButton href={catalogo} kind="dark">Ver catálogo</LinkButton></div>
          </div>
          <div className="relative -mx-5 min-h-[340px] sm:mx-0 sm:min-h-[440px] lg:absolute lg:inset-y-1 lg:right-4 lg:w-[59%] xl:right-5">
            <Mascote/>
          </div>
        </div>
      </section>

      <div className="relative isolate overflow-hidden bg-[#2526d5] py-3 text-white" aria-label={marquee.join(', ')}>
        <div aria-hidden="true" className="flex w-max animate-[marquee_27s_linear_infinite]">
          {[0, 1].map((part) => <div className="flex shrink-0 items-center" key={part}>{[0, 1, 2, 3].flatMap((copy) => marquee.map((word) => <span key={`${copy}-${word}`} className="flex items-center gap-5 pr-5 font-display text-[17px] font-extrabold tracking-[.1em] whitespace-nowrap uppercase sm:text-xl">{word}<Spark className="w-4 text-[#faff56]"/></span>))}</div>)}
        </div>
      </div>

      <section id="sobre" className={`${shell} grid items-center gap-9 py-16 sm:py-24 lg:grid-cols-[1.1fr_.9fr] lg:gap-16`}>
        <div><Heading label="01 / Sobre nós">Somos uma agência que pensa <span className="text-[#ff64b6]">na sua empresa.</span></Heading><p className={`max-w-lg text-lg leading-relaxed ${muted}`}>Ajudamos profissionais e empresas a atrair mais clientes pela internet, fazendo a mensagem do negócio chegar às pessoas certas.</p></div>
        <Mascote small/>
      </section>

      <section id="servicos" className="rounded-t-[2.5rem] border-t border-white/10 bg-[#0d0d16] sm:rounded-t-[5rem]">
        <div className={`${shell} py-16 sm:py-24`}>
          <Heading label="02 / Serviços">Design, publicidade <span className="text-[#faff56]">e estratégia.</span></Heading>
          <Carousel title="Serviços" cards={services.map(([icon, name, desc], index) => <Card><div className="flex justify-between gap-3"><span className="grid size-12 place-items-center rounded-xl bg-[#2626ba] text-white"><Icon name={icon} size={24}/></span><span className="font-mono text-sm text-[#b9b9ca]">{String(index + 1).padStart(2, '0')}</span></div><h3 className="mt-7 font-display text-2xl font-bold tracking-tight">{name}</h3><p className={`mt-2 text-sm leading-relaxed ${muted}`}>{desc}</p></Card>)}/>
        </div>
      </section>

      <section className={`${shell} py-16 sm:py-24`}>
        <Heading label="03 / Nichos">Nichos que <span className="text-[#ff64b6]">atendemos.</span></Heading>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {niches.map(([icon, name, desc]) => <article key={name} className="rounded-xl border border-white/15 bg-[#111118] p-4"><span className="text-[#ff64b6]"><Icon name={icon}/></span><h3 className="mt-4 font-display text-lg font-bold">{name}</h3><p className={`mt-1 text-sm leading-relaxed ${muted}`}>{desc}</p></article>)}
        </div>
      </section>

      <section className="rounded-t-[2.5rem] bg-[#2425c4] sm:rounded-t-[5rem]">
        <div className={`${shell} py-16 sm:py-24`}>
          <Heading label="04 / Processo">Como funciona<span className="text-[#faff56]">.</span></Heading>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[['Conversa e diagnóstico', 'Entendemos sua empresa e o que ela precisa.'], ['Estratégia e criação', 'Planejamos e criamos o conteúdo da campanha.'], ['Anúncios no ar', 'Colocamos as campanhas no ar.'], ['Relatório de resultados', 'Acompanhamos leads, visualizações e vendas.']].map(([name, desc], index) => <li className="border-t border-white/45 py-4" key={name}><span className="font-mono text-sm font-bold text-[#faff56]">0{index + 1} /</span><h3 className="mt-3 font-display text-xl font-bold">{name}</h3><p className="mt-2 text-sm leading-relaxed text-white">{desc}</p></li>)}</ol>
        </div>
      </section>

      <section id="planos" className={`${shell} py-16 sm:py-24`}>
        <Heading label="05 / Planos">Planos <span className="text-[#faff56]">mensais.</span></Heading>
        <p className={`-mt-5 mb-7 ${muted}`}>Gestão + verba de anúncios, sem fidelidade.</p>
        <Carousel title="Planos mensais" cards={plans.map((plan) => <Card featured={plan.featured}>
          <div className="mb-4 flex min-h-7 items-center">{plan.featured && <span className="rounded-full bg-[#faff56] px-3 py-1 font-mono text-xs font-bold tracking-wide text-[#0c0c13] uppercase">Mais escolhido</span>}</div>
          <h3 className="font-display text-2xl font-extrabold uppercase">{plan.name}</h3><p className={`mt-1 text-sm ${plan.featured ? 'text-white' : muted}`}>Faturamento: {plan.revenue}</p>
          <p className="mt-5 font-display text-[clamp(1.9rem,3.2vw,3.1rem)] leading-none font-extrabold tracking-[-.06em]">R$ {plan.price}<span className="ml-1 text-sm tracking-normal">/mês</span></p>
          <ul className="my-6 flex-1 space-y-3 border-t border-white/25 pt-5">{plan.items.map((item) => <li key={item} className="flex items-start gap-2 text-sm"><span className="text-[#faff56]"><Icon name="check" size={17}/></span>{item}</li>)}</ul>
          <LinkButton href={mensagem(`Olá, VID-IA! Quero saber mais sobre o plano ${plan.name}.`)} icon="wa" kind={plan.featured ? 'yellow' : 'dark'}>Quero esse plano</LinkButton>
        </Card>)}/>
        <div className="mt-14"><h3 className="mb-5 font-display text-3xl font-extrabold tracking-tight">Serviços avulsos</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{extras.map(([icon, name, price]) => <article key={name} className="flex items-center gap-4 rounded-xl border border-white/15 bg-[#111118] p-4"><span className="text-[#ff64b6]"><Icon name={icon}/></span><div><h4 className="font-bold">{name}</h4><p className={`mt-1 text-sm ${muted}`}>{price}</p></div></article>)}</div>
        </div>
      </section>

      <section id="resultados" className="rounded-t-[2.5rem] border-t border-white/10 bg-[#10101a] sm:rounded-t-[5rem]">
        <div className={`${shell} py-16 sm:py-24`}>
          <Heading label="06 / Resultados">Resultados <span className="text-[#ff64b6]">esperados.</span></Heading>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{plans.map((plan) => <article key={plan.name} className="rounded-xl border border-white/15 bg-[#080910] p-5"><h3 className="font-mono text-sm font-bold text-[#faff56] uppercase">{plan.name}</h3><dl className="mt-4 grid grid-cols-2 gap-2"><div><dt className={`text-sm ${muted}`}>Visualizações</dt><dd className="mt-1 font-display text-xl font-bold">{plan.views}</dd></div><div><dt className={`text-sm ${muted}`}>Leads</dt><dd className="mt-1 font-display text-xl font-bold">{plan.leads}</dd></div></dl></article>)}</div>
          <p className={`mt-5 max-w-3xl text-sm leading-relaxed ${muted}`}>Estimativas mensais ilustrativas, não garantias. Use as faixas como referência para conversar sobre o mercado: os números variam conforme o nicho, a região e a verba de anúncios. O retorno também depende do atendimento da empresa.</p>
        </div>
      </section>

      <section id="faq" className={`${shell} grid gap-1 py-16 sm:py-24 lg:grid-cols-[.7fr_1.3fr] lg:gap-12`}>
        <Heading label="07 / FAQ">Perguntas <span className="text-[#faff56]">frequentes.</span></Heading>
        <div className="space-y-3">{faq.map(([question, answer]) => <details key={question} className="group rounded-xl border border-white/15 bg-[#111118]"><summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-base font-bold marker:hidden sm:px-5 [&::-webkit-details-marker]:hidden">{question}<span className="text-[#faff56] transition-transform group-open:rotate-45"><Icon name="plus"/></span></summary><p className={`px-4 pb-4 text-sm leading-relaxed sm:px-5 ${muted}`}>{answer}</p></details>)}</div>
      </section>

      <section id="contato" className="relative isolate overflow-hidden rounded-t-[2.5rem] border-t border-[#4545ff] bg-[#1b1ba5] sm:rounded-t-[5rem]">
        <Spark className="pointer-events-none absolute -bottom-32 -left-20 -z-10 w-96 text-[#2526c4]"/>
        <div className={`${shell} grid items-center gap-8 py-16 sm:py-24 lg:grid-cols-2 lg:gap-12`}>
          <div><Heading label="08 / Contato">E aí, vamos mudar <span className="text-[#faff56]">o futuro da sua empresa?</span></Heading><p className="mb-6 text-base text-white">Atendimento por agendamento.</p><LinkButton href={whatsapp} icon="wa">Pedir orçamento no WhatsApp</LinkButton></div>
          <QuoteForm/>
        </div>
      </section>
    </main>
    <footer className="bg-[#080910]">
      <div className={`${shell} grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-3`}>
        <div><Logo/><p className="mt-2 text-sm font-bold">VID-IA | Design & Publicidade</p></div>
        <div className={`space-y-2 text-sm ${muted}`}><p>Lagarto/SE · Atendemos todo o Brasil</p><p>Atendimento por agendamento</p><p>vidai.online</p></div>
        <div className="flex flex-col items-start">
          <a href="mailto:ronemarquesteci@gmail.com" className="flex min-h-11 items-center gap-2 text-sm hover:text-[#faff56]"><Icon name="mail" size={18}/>ronemarquesteci@gmail.com</a>
          <a href="mailto:contato@agenciavidai.online" className="flex min-h-11 items-center gap-2 text-sm hover:text-[#faff56]"><Icon name="mail" size={18}/>contato@agenciavidai.online</a>
          <a href={instagram} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 text-sm hover:text-[#faff56]"><Icon name="instagram" size={18}/>@agenciavidai</a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 text-sm hover:text-[#faff56]"><Icon name="wa" size={18}/>(79) 98125-4140</a>
        </div>
      </div>
    </footer>
    <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Pedir orçamento pelo WhatsApp" className="fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full border border-[#9af1b8] bg-[#32dc71] text-[#051b0e] shadow-[0_6px_24px_#0008] transition-colors hover:bg-[#7cf5a7] sm:right-6 sm:bottom-6"><Icon name="wa" size={29}/></a>
  </>
}
