import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";

import galinhas360 from "@/assets/galinhas-poedeiras-360.webp";
import galinhas480 from "@/assets/galinhas-poedeiras-480.webp";
import galinhas880 from "@/assets/galinhas-poedeiras-880.webp";
import alimentacao320 from "@/assets/preview/alimentacao-320.webp";
import alimentacao600 from "@/assets/preview/alimentacao-600.webp";
import capa240 from "@/assets/preview/capa-240.webp";
import capa320 from "@/assets/preview/capa-320.webp";
import capa560 from "@/assets/preview/capa-560.webp";
import indice320 from "@/assets/preview/indice-320.webp";
import indice640 from "@/assets/preview/indice-640.webp";
import manejo320 from "@/assets/preview/manejo-320.webp";
import manejo600 from "@/assets/preview/manejo-600.webp";
import producaoOvos320 from "@/assets/preview/producao-ovos-320.webp";
import producaoOvos600 from "@/assets/preview/producao-ovos-600.webp";
import vacinacao320 from "@/assets/preview/vacinacao-320.webp";
import vacinacao600 from "@/assets/preview/vacinacao-600.webp";
import { CheckoutButton } from "@/components/sales/CheckoutButton";
import {
  ManualCover3D,
  OpenBookMockup,
  SmartphoneMockup,
  TabletMockup,
} from "@/components/sales/DeviceMockups";
import {
  AlertIcon,
  BookIcon,
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  FileIcon,
  LockIcon,
  MailIcon,
  PhoneIcon,
  ShieldIcon,
  XCircleIcon,
} from "@/components/sales/Icons";
import type { PreviewPageItem } from "@/components/sales/PreviewGallery";
import {
  EDUCATIONAL_BENEFITS,
  EGG_MANUAL_OFFER,
  FAQ_ITEMS,
  FOR_WHO_NO,
  FOR_WHO_YES,
  HERO_HIGHLIGHTS,
  MANUAL_CHAPTERS,
  OBJECTIONS,
  PAIN_POINTS,
  PROBLEM_CONSEQUENCES,
  VERIFIED_TESTIMONIALS,
} from "@/lib/egg-manual-offer";
import { trackViewContent } from "@/lib/meta-pixel";

// Carregamento só quando o visitante se aproxima da Secção 8 (poupa JS e RAM no arranque)
const PreviewGallery = lazy(() => import("@/components/sales/PreviewGallery"));

const CAPA_SRCSET = `${capa240} 240w, ${capa320} 360w, ${capa560} 560w`;
const INDICE_SRCSET = `${indice320} 300w, ${indice640} 640w`;
const ALIMENTACAO_SRCSET = `${alimentacao320} 300w, ${alimentacao600} 600w`;
const VACINACAO_SRCSET = `${vacinacao320} 300w, ${vacinacao600} 600w`;
const GALINHAS_SRCSET = `${galinhas360} 360w, ${galinhas480} 480w, ${galinhas880} 880w`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: EGG_MANUAL_OFFER.seoTitle },
      { name: "description", content: EGG_MANUAL_OFFER.seoDescription },
      { property: "og:title", content: EGG_MANUAL_OFFER.seoTitle },
      { property: "og:description", content: EGG_MANUAL_OFFER.seoDescription },
      { property: "og:type", content: "product" },
      { property: "product:price:amount", content: String(EGG_MANUAL_OFFER.currentPriceMt) },
      { property: "product:price:currency", content: EGG_MANUAL_OFFER.currency },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        type: "image/webp",
        href: capa240,
        imageSrcSet: CAPA_SRCSET,
        imageSizes: "(max-width: 639px) 205px, 275px",
        fetchPriority: "high",
      },
    ],
  }),
  component: SalesLandingPage,
});

const PREVIEW_PAGES: PreviewPageItem[] = [
  {
    id: "capa",
    label: "Capa",
    pageTag: "Página 1",
    title: "Capa oficial do manual",
    description:
      "Manual de Criação de Galinhas Poedeiras e Produção de Ovos em Moçambique, edição digital AgroManuais com 62 páginas em formato PDF.",
    srcSm: capa320,
    srcLg: capa560,
    lgWidth: 560,
    alt: "Capa real do Manual de Criação de Galinhas Poedeiras e Produção de Ovos em Moçambique",
  },
  {
    id: "indice",
    label: "Índice",
    pageTag: "Página 5",
    title: "Índice completo dos 12 capítulos",
    description:
      "Organização clara por tema: introdução, raças, selecção, alimentação, saúde e vacinação, manejo diário, ovos, renovação, bem-estar, custos, legislação e FAQ.",
    srcSm: indice320,
    srcLg: indice640,
    lgWidth: 640,
    alt: "Índice real do manual com os 12 capítulos organizados em duas colunas",
  },
  {
    id: "alimentacao",
    label: "Alimentação",
    pageTag: "Página 18",
    title: "Alimentação e nutrição",
    description:
      "Explicação simples dos nutrientes essenciais, ração comercial versus ingredientes locais disponíveis em Moçambique, água limpa e suplementos.",
    srcSm: alimentacao320,
    srcLg: alimentacao600,
    lgWidth: 600,
    alt: "Amostra da página sobre alimentação e nutrição de galinhas poedeiras",
  },
  {
    id: "vacinacao",
    label: "Vacinação",
    pageTag: "Página 28",
    title: "Saúde e prevenção com vacinação",
    description:
      "Orientações sobre prevenção de doenças comuns, calendário simplificado de vacinação e cuidados básicos de higiene e conservação das vacinas.",
    srcSm: vacinacao320,
    srcLg: vacinacao600,
    lgWidth: 600,
    alt: "Amostra da página sobre vacinação e cuidados sanitários",
  },
  {
    id: "manejo",
    label: "Manejo Diário",
    pageTag: "Página 36",
    title: "Rotina diária e semanal",
    description:
      "Lista prática de tarefas diárias e semanais para alimentação, recolha de ovos, limpeza do galinheiro, inspecção das aves e controlo de pragas.",
    srcSm: manejo320,
    srcLg: manejo600,
    lgWidth: 600,
    alt: "Amostra da página sobre manejo diário de galinhas poedeiras",
  },
  {
    id: "ovos",
    label: "Ovos",
    pageTag: "Página 42",
    title: "Produção e armazenamento de ovos",
    description:
      "Boas práticas para apoiar a postura (incluindo luz 14–16 h/dia) e conservar ovos em locais quentes sem refrigeração imediata.",
    srcSm: producaoOvos320,
    srcLg: producaoOvos600,
    lgWidth: 600,
    alt: "Amostra da página sobre produção e armazenamento de ovos",
  },
];

function GalleryPlaceholder({ onActivate }: { onActivate?: () => void }) {
  return (
    <div className="flex min-h-[380px] flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-card p-6 text-center">
      <img
        src={capa240}
        alt="Capa oficial do manual"
        width={180}
        height={254}
        loading="lazy"
        decoding="async"
        className="rounded-lg border border-border object-cover"
      />
      {onActivate ? (
        <button
          type="button"
          onClick={onActivate}
          className="cursor-pointer rounded-lg border border-forest bg-forest px-4 py-2 text-xs font-semibold text-white"
        >
          Abrir amostras das páginas
        </button>
      ) : (
        <p className="text-xs text-muted-foreground">A carregar galeria...</p>
      )}
    </div>
  );
}

function SalesLandingPage() {
  const productSectionRef = useRef<HTMLElement | null>(null);
  const gallerySectionRef = useRef<HTMLElement | null>(null);
  const [galleryReady, setGalleryReady] = useState(false);

  // Dispara ViewContent uma única vez quando o visitante alcança a apresentação do produto
  useEffect(() => {
    const target = productSectionRef.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      trackViewContent();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          trackViewContent();
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Só carrega o JS da galeria quando o visitante se aproxima da Secção 8
  useEffect(() => {
    if (galleryReady) return;
    const target = gallerySectionRef.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setGalleryReady(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setGalleryReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [galleryReady]);

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      {/* Navegação superior sólida (sem backdrop-blur para poupar GPU/RAM em Android antigo) */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-forest">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3.5 sm:h-16 sm:px-6 lg:px-8">
          <a href="#inicio" className="flex min-w-0 items-center gap-2 text-white">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-gold/15 text-gold ring-1 ring-gold/40">
              <BookIcon className="h-4 w-4" />
            </span>
            <div className="min-w-0 leading-tight">
              <span className="block truncate text-xs font-bold tracking-wide text-white sm:text-sm">
                AGROMANUAIS
              </span>
              <span className="hidden text-[11px] text-white/70 sm:block">
                Guia Digital · Moçambique
              </span>
            </div>
          </a>

          <nav
            className="hidden items-center gap-6 text-sm font-medium text-white/80 md:flex"
            aria-label="Secções da página"
          >
            <a href="#conteudos" className="hover:text-white">
              Conteúdos
            </a>
            <a href="#demonstracao" className="hover:text-white">
              Ver por dentro
            </a>
            <a href="#oferta" className="hover:text-white">
              Oferta
            </a>
            <a href="#faq" className="hover:text-white">
              Dúvidas
            </a>
          </nav>

          <CheckoutButton
            label={`Obter · ${EGG_MANUAL_OFFER.priceLabel}`}
            source="header"
            size="sm"
            className="shrink-0"
          />
        </div>
      </header>

      <main className="pb-24 lg:pb-0">
        {/* ============================================================
            SECÇÃO 1 — HERO / PRIMEIRA IMPRESSÃO (Nível 1 de Consciência)
        ============================================================ */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-forest py-9 text-white sm:py-16 lg:py-22"
        >
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            <div className="space-y-5 sm:space-y-6 lg:col-span-7">
              <p className="border-l-2 border-gold pl-3 text-[11px] font-semibold uppercase tracking-widest text-gold sm:text-xs">
                Manual Digital em PDF · Realidade de Moçambique
              </p>

              <h1 className="font-display text-[1.6rem] font-bold leading-[1.16] tracking-tight text-white sm:text-4xl lg:text-[2.7rem]">
                Quer começar a criar galinhas poedeiras e produzir ovos, mas não sabe por onde
                começar?
              </h1>

              <p className="max-w-2xl text-[15px] leading-relaxed text-white/85 sm:text-lg">
                Conheça um manual digital com orientações sobre criação de galinhas poedeiras,
                alimentação, instalações, vacinação, manejo e produção de ovos, pensado para quem
                deseja aprender na realidade de Moçambique.
              </p>

              <ul className="grid gap-2 text-sm text-white/90 sm:grid-cols-2 sm:gap-2.5">
                {HERO_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:gap-6 sm:pt-6">
                <div>
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-white/70">
                    Valor único
                  </span>
                  <span className="font-display text-4xl font-bold tracking-tight text-gold sm:text-[2.75rem]">
                    {EGG_MANUAL_OFFER.priceLabel}
                  </span>
                </div>

                <div className="flex-1 sm:max-w-sm">
                  <CheckoutButton
                    label="QUERO RECEBER O MEU MANUAL"
                    source="hero"
                    size="lg"
                    fullWidth
                  />
                  <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-white/75 sm:justify-start">
                    <FileIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>Produto digital em PDF · Checkout oficial EscalePay</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Mockup 3D da capa (LCP prioritário: apenas 14 KB em telemóvel!) */}
            <div className="relative flex items-end justify-center pt-1 lg:col-span-5 lg:justify-end">
              <div className="relative flex items-end justify-center">
                <ManualCover3D
                  src={capa240}
                  srcSet={CAPA_SRCSET}
                  sizes="(max-width: 639px) 205px, 275px"
                  alt="Capa em 3D do Manual de Criação de Galinhas Poedeiras e Produção de Ovos em Moçambique"
                  priority
                  className="w-[200px] sm:w-[255px] lg:w-[275px]"
                />
                <div className="-ml-10 mb-1 hidden w-[130px] shrink-0 sm:block lg:-ml-12 lg:w-[142px]">
                  <SmartphoneMockup
                    src={indice320}
                    sizes="142px"
                    alt="Índice real do manual aberto num smartphone"
                    label="Índice · AgroManuais"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 2 — IDENTIFICAÇÃO COM AS DORES (Nível 2 de Consciência)
        ============================================================ */}
        <section className="py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-forest-mid">
                O ponto de partida
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                Começar uma criação de galinhas poedeiras pode trazer muitas dúvidas...
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Quem dá os primeiros passos na avicultura de postura raramente encontra informação
                organizada e adaptada ao contexto de Moçambique. É comum enfrentar estas
                dificuldades:
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {PAIN_POINTS.map((point, idx) => (
                <div
                  key={point.title}
                  className="rounded-xl border border-border bg-card p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-forest">
                      0{idx + 1}
                    </span>
                    <AlertIcon className="h-4 w-4 text-forest-mid/70" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold leading-snug text-foreground sm:text-lg">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 3 — INTENSIFICAÇÃO DO PROBLEMA
        ============================================================ */}
        <section className="section-deferred border-y border-border bg-card py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              <div className="space-y-4 lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-forest-mid">
                  Por que se preparar antes
                </p>
                <h2 className="font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl">
                  Um dos erros mais comuns é começar sem conhecer os cuidados necessários.
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  As galinhas poedeiras respondem directamente ao ambiente, à nutrição e à higiene.
                  Quando a criação começa apenas por tentativa e erro, pequenos descuidos
                  acumulam-se rapidamente.
                </p>
                <div className="rounded-xl border-l-4 border-gold bg-background p-4 text-sm leading-relaxed text-foreground">
                  Aprender os fundamentos antes de investir ou expandir não elimina o trabalho do
                  dia a dia, mas ajuda a tomar decisões mais conscientes e a evitar prejuízos
                  desnecessários.
                </div>
              </div>

              <ol className="space-y-3.5 lg:col-span-7">
                {PROBLEM_CONSEQUENCES.map((item, idx) => (
                  <li
                    key={item.title}
                    className="flex gap-3.5 rounded-xl border border-border bg-background p-4 sm:gap-4 sm:p-5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-forest text-xs font-bold text-gold">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 4 — MUDANÇA DE PERSPECTIVA (Nível 3 de Consciência)
        ============================================================ */}
        <section className="section-deferred py-14 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="overflow-hidden rounded-2xl border border-border bg-card lg:col-span-6">
              <img
                src={galinhas360}
                srcSet={GALINHAS_SRCSET}
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 90vw, 560px"
                alt="Galinhas poedeiras saudáveis num ambiente de criação organizado"
                width={360}
                height={270}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="space-y-5 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-forest-mid">
                Uma abordagem mais preparada
              </p>
              <h2 className="font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                Criar galinhas poedeiras não é apenas ter aves. É saber como cuidar delas.
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Uma boa preparação passa por compreender cinco pilares que trabalham juntos:
                escolher bem as aves, oferecer alimentação e água adequadas, manter o ambiente limpo
                e ventilado, acompanhar a saúde preventiva e conservar correctamente os ovos.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Ter um material de consulta organizado e directo, escrito a pensar na realidade de
                Moçambique, permite rever cada etapa com calma antes de agir.
              </p>

              <div className="grid grid-cols-1 gap-2.5 pt-1 text-sm font-medium text-foreground sm:grid-cols-2 sm:gap-3">
                <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2.5">
                  <CheckIcon className="h-4 w-4 shrink-0 text-forest-mid" />
                  <span>Alimentação equilibrada</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2.5">
                  <CheckIcon className="h-4 w-4 shrink-0 text-forest-mid" />
                  <span>Espaço e higiene</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2.5">
                  <CheckIcon className="h-4 w-4 shrink-0 text-forest-mid" />
                  <span>Prevenção e vacinação</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2.5">
                  <CheckIcon className="h-4 w-4 shrink-0 text-forest-mid" />
                  <span>Manejo e conservação</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 5 — APRESENTAÇÃO DO PRODUTO (Nível 4 + ViewContent)
        ============================================================ */}
        <section
          ref={productSectionRef}
          id="produto"
          className="section-deferred border-y border-border bg-secondary/45 py-14 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-forest-mid">
                Apresentação do manual
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                Conheça o manual que pode ajudar na sua preparação.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                O <strong>{EGG_MANUAL_OFFER.title}</strong> ({EGG_MANUAL_OFFER.publisher}) é um guia
                educativo digital em PDF com <strong>{EGG_MANUAL_OFFER.pageCount} páginas</strong>,
                estruturado em <strong>{EGG_MANUAL_OFFER.chapterCount} capítulos</strong> pensados
                para quem quer aprender passo a passo na realidade de Moçambique.
              </p>
            </div>

            <div className="mt-10 grid items-center gap-8 sm:mt-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <OpenBookMockup
                  leftSrc={indice320}
                  leftSrcSet={INDICE_SRCSET}
                  leftAlt="Página real do índice do manual"
                  rightSrc={alimentacao320}
                  rightSrcSet={ALIMENTACAO_SRCSET}
                  rightAlt="Página real do capítulo de alimentação e nutrição"
                />
              </div>

              <div className="flex flex-col items-center gap-6 lg:col-span-5">
                <div className="flex w-full items-end justify-center gap-3 sm:gap-4">
                  <SmartphoneMockup
                    src={capa240}
                    sizes="145px"
                    alt="Capa do manual no telemóvel"
                    label="AgroManuais"
                    className="w-[42%] max-w-[148px]"
                  />
                  <TabletMockup
                    src={vacinacao320}
                    srcSet={VACINACAO_SRCSET}
                    sizes="205px"
                    alt="Página de vacinação num tablet"
                    caption="Cap. 5 · Vacinação"
                    className="w-[56%] max-w-[205px]"
                  />
                </div>

                <div className="w-full rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
                  <p className="font-semibold text-foreground">
                    Guia educativo para consulta prática
                  </p>
                  <p className="mt-1.5">
                    Disponível em formato PDF para ler no telemóvel, tablet ou computador. Como
                    consta na nota inicial do próprio manual (pág. 4), trata-se de um guia
                    orientador que <strong>não substitui o acompanhamento veterinário</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 6 — CONTEÚDOS DO MANUAL (12 capítulos confirmados)
        ============================================================ */}
        <section id="conteudos" className="section-deferred py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-forest-mid">
                Estrutura real do PDF · 62 páginas
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                Tudo o que vai encontrar dentro do manual.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Os 12 capítulos abaixo correspondem exactamente ao conteúdo real do ficheiro PDF,
                acompanhados de uma página extra com vídeos recomendados.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {MANUAL_CHAPTERS.map((chapter) => (
                <article
                  key={chapter.number}
                  className="flex flex-col rounded-xl border border-border bg-card p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest text-xs font-bold text-gold">
                      {chapter.number}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-forest-mid">
                      Capítulo {chapter.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold leading-snug text-foreground sm:text-lg">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {chapter.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-border pt-3 text-xs font-medium text-foreground/85">
                    {chapter.highlights.map((hl) => (
                      <li key={hl} className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                          aria-hidden="true"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <p className="mx-auto mt-8 max-w-3xl rounded-xl border border-border bg-card px-4 py-4 text-center text-xs leading-relaxed text-muted-foreground sm:px-5 sm:text-sm">
              <strong className="text-foreground">Nota de transparência:</strong> o manual não é um
              projecto arquitectónico de engenharia, mas reúne orientações práticas sobre espaço (1
              m² por 5 galinhas), ventilação, cama limpa, higiene, redes contra pragas, materiais
              locais e custos estimados em MZN ao longo dos capítulos 5, 6, 9, 10 e nas perguntas
              frequentes.
            </p>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 7 — BENEFÍCIOS EDUCATIVOS
        ============================================================ */}
        <section className="section-deferred border-y border-border bg-card py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-forest-mid">
                Valor educativo
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                Com mais conhecimento, as suas decisões podem ser mais conscientes.
              </h2>
            </div>

            <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {EDUCATIONAL_BENEFITS.map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex gap-3.5 rounded-xl border border-border bg-background p-5 sm:p-6"
                >
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-forest-mid" />
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{benefit.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 8 — MOCKUPS E DEMONSTRAÇÃO (Carrega só ao rolar perto)
        ============================================================ */}
        <section
          ref={gallerySectionRef}
          id="demonstracao"
          className="section-deferred py-14 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-forest-mid">
                Pré-visualização real
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                Veja o que está a adquirir.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Explore amostras reais da capa, do índice e de páginas interiores do manual. Alterne
                entre visualização em página, telemóvel ou tablet.
              </p>
            </div>

            <div className="mt-8 sm:mt-10">
              {galleryReady ? (
                <Suspense fallback={<GalleryPlaceholder />}>
                  <PreviewGallery pages={PREVIEW_PAGES} />
                </Suspense>
              ) : (
                <GalleryPlaceholder onActivate={() => setGalleryReady(true)} />
              )}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 9 — PARA QUEM É ESTE MANUAL?
        ============================================================ */}
        <section className="section-deferred border-y border-border bg-card py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-forest-mid">
                Alinhamento de expectativas
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                Para quem é este manual?
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 md:gap-6">
              <div className="rounded-2xl border border-forest-mid/35 bg-secondary/40 p-5 sm:p-8">
                <h3 className="flex items-center gap-2.5 font-display text-lg font-bold text-forest sm:text-xl">
                  <CheckCircleIcon className="h-5 w-5 shrink-0 text-forest-mid" />
                  Este manual é para si se:
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-foreground sm:text-base">
                  {FOR_WHO_YES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-forest-mid" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-background p-5 sm:p-8">
                <h3 className="flex items-center gap-2.5 font-display text-lg font-bold text-foreground sm:text-xl">
                  <XCircleIcon className="h-5 w-5 shrink-0 text-muted-foreground" />
                  Este manual não é para si se:
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {FOR_WHO_NO.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 10 — AUTORIDADE E CREDIBILIDADE (Apenas factos reais)
        ============================================================ */}
        <section className="section-deferred py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-10 lg:p-12">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="space-y-4 lg:col-span-8">
                  <p className="text-xs font-semibold uppercase tracking-widest text-forest-mid">
                    Transparência e compromisso
                  </p>
                  <h2 className="font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl">
                    Conhecimento é uma parte importante de uma criação bem preparada.
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Este material digital, identificado pela marca{" "}
                    <strong className="text-foreground">{EGG_MANUAL_OFFER.publisher}</strong>, foi
                    organizado especificamente para a realidade de Moçambique — contemplando raças
                    disponíveis no país, alternativas locais de alimentação, doenças mais comuns,
                    conservação de ovos em climas quentes, estimativas em meticais (MZN) e noções da
                    legislação local.
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Por respeito a quem compra, o próprio manual deixa claro na sua nota inicial
                    (pág. 4) que é um guia educativo e recomenda o acompanhamento de um veterinário
                    ou técnico especializado sempre que possível.
                  </p>
                </div>

                <div className="space-y-3 rounded-xl border border-border bg-background p-5 lg:col-span-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-forest-mid">
                    Dados confirmados
                  </div>
                  <dl className="space-y-2.5 text-sm">
                    <div className="flex justify-between gap-2 border-b border-border pb-2">
                      <dt className="text-muted-foreground">Edição</dt>
                      <dd className="font-semibold text-foreground">
                        {EGG_MANUAL_OFFER.publisher}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-border pb-2">
                      <dt className="text-muted-foreground">Formato</dt>
                      <dd className="font-semibold text-foreground">PDF digital</dd>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-border pb-2">
                      <dt className="text-muted-foreground">Extensão</dt>
                      <dd className="font-semibold text-foreground">
                        {EGG_MANUAL_OFFER.pageCount} páginas
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-border pb-2">
                      <dt className="text-muted-foreground">Foco</dt>
                      <dd className="font-semibold text-foreground">{EGG_MANUAL_OFFER.market}</dd>
                    </div>
                    <div className="pt-1">
                      <dt className="text-xs text-muted-foreground">Contacto oficial de apoio</dt>
                      <dd className="mt-0.5 break-all text-xs font-semibold text-forest">
                        <a
                          href={`mailto:${EGG_MANUAL_OFFER.supportEmail}`}
                          className="hover:underline"
                        >
                          {EGG_MANUAL_OFFER.supportEmail}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 11 — PROVA SOCIAL (Oculta enquanto não houver depoimentos reais)
        ============================================================ */}
        {VERIFIED_TESTIMONIALS.length > 0 && (
          <section
            id="depoimentos"
            className="section-deferred border-t border-border bg-secondary/35 py-14 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-semibold uppercase tracking-widest text-forest-mid">
                  Opiniões verificadas
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold text-foreground sm:text-3xl">
                  O que dizem leitores do manual
                </h2>
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {VERIFIED_TESTIMONIALS.map((item) => (
                  <blockquote key={item.id} className="rounded-xl border border-border bg-card p-6">
                    <p className="text-sm leading-relaxed text-foreground">“{item.quote}”</p>
                    <footer className="mt-4 text-xs font-semibold text-forest-mid">
                      {item.name} · {item.location}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            SECÇÃO 12 — QUEBRA DE OBJECÇÕES
        ============================================================ */}
        <section className="section-deferred border-t border-border bg-card py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-forest-mid">
                Esclarecimentos directos
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                Talvez esteja a pensar...
              </h2>
            </div>

            <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
              {OBJECTIONS.map((obj, idx) => (
                <div
                  key={obj.question}
                  className={
                    idx === OBJECTIONS.length - 1
                      ? "rounded-xl border border-border bg-background p-5 sm:p-6 md:col-span-2"
                      : "rounded-xl border border-border bg-background p-5 sm:p-6"
                  }
                >
                  <h3 className="text-base font-bold text-forest sm:text-lg">{obj.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {obj.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 13 — OFERTA PRINCIPAL (Nível 5 — Pronto para comprar)
        ============================================================ */}
        <section
          id="oferta"
          className="section-deferred bg-forest py-14 text-white sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-2xl border border-gold/40 bg-forest-mid/25 p-5 sm:rounded-3xl sm:p-10 lg:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="flex justify-center lg:col-span-5">
                  <ManualCover3D
                    src={capa240}
                    srcSet={CAPA_SRCSET}
                    sizes="(max-width: 639px) 195px, 245px"
                    alt="Capa oficial do Manual de Criação de Galinhas Poedeiras e Produção de Ovos"
                    className="w-[195px] sm:w-[245px]"
                  />
                </div>

                <div className="space-y-5 sm:space-y-6 lg:col-span-7">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                      Oferta oficial · Produto digital em PDF
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                      Comece a sua jornada de aprendizagem sobre galinhas poedeiras.
                    </h2>
                    <p className="mt-3 text-sm font-medium text-white/85 sm:text-base">
                      {EGG_MANUAL_OFFER.title} ({EGG_MANUAL_OFFER.publisher})
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-sm text-white/90 sm:text-base">
                    <li className="flex items-start gap-2.5">
                      <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                      <span>Manual completo em PDF com 62 páginas</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                      <span>12 capítulos práticos adaptados à realidade de Moçambique</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                      <span>
                        Raças, alimentação, 9 doenças comuns, vacinação, manejo e ovos em clima
                        quente
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                      <span>Estimativas em MZN, comercialização e noções de legislação local</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                      <span>Página extra com 8 vídeos recomendados (pág. 61)</span>
                    </li>
                  </ul>

                  <div className="rounded-2xl border border-white/15 bg-forest/80 p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-white/75">
                        Preço do manual digital
                      </span>
                      <span className="text-xs text-white/75">Leitura em telemóvel ou PC</span>
                    </div>
                    <p className="mt-1 font-display text-4xl font-bold text-gold sm:text-5xl">
                      {EGG_MANUAL_OFFER.priceLabel}
                    </p>
                    <div className="mt-5">
                      <CheckoutButton
                        label={`QUERO O MEU MANUAL POR ${EGG_MANUAL_OFFER.priceLabel}`}
                        source="main_offer"
                        size="lg"
                        fullWidth
                      />
                    </div>
                    <p className="mt-3 text-center text-xs text-white/75">
                      Ao clicar, será redireccionado para o checkout oficial da EscalePay.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 14 — SEGURANÇA E PAGAMENTO
        ============================================================ */}
        <section className="section-deferred py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-forest-mid">
                Processo simples e transparente
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                Saiba como funciona a sua compra.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-3 md:gap-6">
              <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-forest">
                  <LockIcon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-forest-mid">
                  Passo 1
                </p>
                <h3 className="mt-1 text-base font-semibold text-foreground">
                  Aceda ao checkout oficial
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Clique no botão de compra para abrir a página oficial da{" "}
                  <strong>EscalePay</strong>, onde o pedido de {EGG_MANUAL_OFFER.priceLabel} é
                  processado.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-forest">
                  <ShieldIcon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-forest-mid">
                  Passo 2
                </p>
                <h3 className="mt-1 text-base font-semibold text-foreground">
                  Conclua o pagamento
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Escolha um dos métodos de pagamento apresentados directamente no checkout da
                  EscalePay e preencha os seus dados com atenção.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-forest">
                  <PhoneIcon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-forest-mid">
                  Passo 3
                </p>
                <h3 className="mt-1 text-base font-semibold text-foreground">
                  Receba o seu PDF digital
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Após a confirmação do pagamento, o acesso e as instruções de descarga do ficheiro
                  PDF são disponibilizados conforme indicado na EscalePay.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-4 text-center sm:flex-row sm:px-6 sm:text-left">
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <MailIcon className="h-4 w-4 shrink-0 text-forest-mid" />
                <span>Precisa de ajuda com alguma dúvida sobre o manual?</span>
              </div>
              <a
                href={`mailto:${EGG_MANUAL_OFFER.supportEmail}`}
                className="break-all text-sm font-semibold text-forest underline-offset-4 hover:underline"
              >
                {EGG_MANUAL_OFFER.supportEmail}
              </a>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 15 — PERGUNTAS FREQUENTES (Native <details> — 0 KB JS!)
        ============================================================ */}
        <section
          id="faq"
          className="section-deferred border-t border-border bg-card py-14 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-forest-mid">
                Tire as suas dúvidas
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                Perguntas frequentes
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {FAQ_ITEMS.map((item) => (
                <details
                  key={item.id}
                  name="faq-group"
                  className="faq-item rounded-xl border border-border bg-background"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground select-none sm:text-base">
                    <span>{item.question}</span>
                    <ChevronDownIcon className="faq-chevron h-4 w-4 shrink-0 text-forest-mid transition-transform duration-150" />
                  </summary>
                  <div className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÃO 16 — FECHO DA VENDA
        ============================================================ */}
        <section className="section-deferred border-t border-gold/25 bg-forest py-14 text-white sm:py-20 lg:py-24">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              Antes de começar a sua criação, procure compreender os cuidados que as galinhas
              poedeiras necessitam.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-lg">
              Investir primeiro no seu conhecimento é uma forma prudente de preparar melhor o
              espaço, a alimentação, a prevenção sanitária e o manejo diário das suas aves. Tenha
              este guia digital sempre à mão no seu telemóvel por apenas{" "}
              <strong className="text-gold">{EGG_MANUAL_OFFER.priceLabel}</strong>.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <CheckoutButton
                label="QUERO RECEBER O MEU MANUAL"
                source="closing"
                size="lg"
                className="w-full sm:w-auto sm:min-w-[320px]"
              />
              <span className="text-xs text-white/70">
                {EGG_MANUAL_OFFER.format} · {EGG_MANUAL_OFFER.pageCount} páginas ·{" "}
                {EGG_MANUAL_OFFER.priceLabel}
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé discreto e transparente */}
      <footer className="border-t border-white/10 bg-[#0d2d20] pb-28 pt-10 text-white/75 lg:pb-10">
        <div className="mx-auto max-w-6xl space-y-5 px-4 text-center text-xs leading-relaxed sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-2 border-b border-white/10 pb-5 sm:flex-row">
            <span className="font-semibold tracking-wide text-white">
              {EGG_MANUAL_OFFER.publisher.toUpperCase()} · {EGG_MANUAL_OFFER.shortTitle}
            </span>
            <a
              href={`mailto:${EGG_MANUAL_OFFER.supportEmail}`}
              className="break-all text-white/85 underline-offset-4 hover:text-gold hover:underline"
            >
              Apoio: {EGG_MANUAL_OFFER.supportEmail}
            </a>
          </div>

          <p className="mx-auto max-w-4xl text-white/65">
            Aviso importante: este produto é um manual educativo digital em PDF. As informações
            apresentadas têm finalidade informativa e orientadora, não garantem resultados
            financeiros ou produtivos específicos e não substituem o acompanhamento de um médico
            veterinário ou técnico agro-pecuário qualificado. Os resultados de qualquer criação
            dependem da dedicação, manejo, saúde das aves, custos locais e condições de mercado.
          </p>

          <p className="text-white/50">
            © {new Date().getFullYear()} {EGG_MANUAL_OFFER.publisher} · Moçambique. Todos os
            direitos reservados.
          </p>
        </div>
      </footer>

      {/* Barra fixa inferior em telemóvel — fundo sólido sem backdrop-blur */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/35 bg-forest px-3.5 py-2.5 lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="shrink-0 leading-tight">
            <span className="block text-[10px] font-medium uppercase tracking-wider text-white/75">
              Manual PDF
            </span>
            <span className="font-display text-lg font-bold text-gold sm:text-xl">
              {EGG_MANUAL_OFFER.priceLabel}
            </span>
          </div>
          <CheckoutButton
            label="QUERO O MANUAL"
            source="sticky_mobile"
            size="md"
            className="min-w-0 flex-1"
          />
        </div>
      </div>
    </div>
  );
}
