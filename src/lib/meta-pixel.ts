import { EGG_MANUAL_OFFER } from "@/lib/egg-manual-offer";

type FbqCommand = "init" | "track" | "trackCustom";

type FbqFunction = ((
  command: FbqCommand,
  eventNameOrId: string,
  params?: Record<string, unknown>,
) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  push?: (...args: unknown[]) => number;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: FbqFunction;
    _fbq?: FbqFunction;
    __agroMetaPixelInitialized?: string;
    __agroMetaPixelScheduled?: boolean;
    __agroMetaViewContentTracked?: boolean;
    __agroMetaLastCheckoutTs?: number;
  }
}

const PIXEL_SCRIPT_ID = "meta-pixel-fbevents";
const PIXEL_SCRIPT_SRC = "https://connect.facebook.net/en_US/fbevents.js";
const CHECKOUT_DEBOUNCE_MS = 1200;

/**
 * Inicializa o Meta Pixel uma única vez no browser e dispara PageView.
 * Evita duplicação de script e de eventos em navegações ou re-renders.
 */
export function initMetaPixel(pixelId: string = EGG_MANUAL_OFFER.metaPixelId): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  if (window.__agroMetaPixelInitialized === pixelId) {
    return;
  }

  if (!window.fbq) {
    const fbqStub: FbqFunction = function (...args: unknown[]) {
      if (fbqStub.callMethod) {
        fbqStub.callMethod(...args);
      } else {
        fbqStub.queue?.push(args);
      }
    };
    fbqStub.queue = [];
    fbqStub.loaded = true;
    fbqStub.version = "2.0";
    fbqStub.push = (...args: unknown[]) => {
      fbqStub.queue?.push(args);
      return fbqStub.queue?.length ?? 0;
    };
    window.fbq = fbqStub;
    if (!window._fbq) {
      window._fbq = fbqStub;
    }
  }

  if (!document.getElementById(PIXEL_SCRIPT_ID)) {
    const script = document.createElement("script");
    script.id = PIXEL_SCRIPT_ID;
    script.async = true;
    script.defer = true;
    script.src = PIXEL_SCRIPT_SRC;
    const firstScript = document.getElementsByTagName("script")[0];
    if (firstScript?.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    } else {
      document.head.appendChild(script);
    }
  }

  window.fbq("init", pixelId);
  window.fbq("track", "PageView");
  window.__agroMetaPixelInitialized = pixelId;
}

/**
 * Agenda a inicialização do Meta Pixel fora do caminho crítico de renderização
 * (LCP / hidratação), mantendo o carregamento imediato caso o utilizador clique
 * num botão de compra antes do tempo ocioso.
 */
export function scheduleMetaPixelInit(pixelId: string = EGG_MANUAL_OFFER.metaPixelId): () => void {
  if (
    typeof window === "undefined" ||
    window.__agroMetaPixelInitialized === pixelId ||
    window.__agroMetaPixelScheduled
  ) {
    return () => {};
  }

  window.__agroMetaPixelScheduled = true;
  const run = () => initMetaPixel(pixelId);

  if (typeof window.requestIdleCallback === "function") {
    const idleId = window.requestIdleCallback(run, { timeout: 1800 });
    return () => window.cancelIdleCallback(idleId);
  }

  const timerId = window.setTimeout(run, 1200);
  return () => window.clearTimeout(timerId);
}

/**
 * Dispara ViewContent uma única vez por carregamento da página quando o visitante
 * visualiza a apresentação do produto.
 */
export function trackViewContent(): void {
  if (typeof window === "undefined" || window.__agroMetaViewContentTracked) {
    return;
  }

  if (!window.fbq) {
    initMetaPixel();
  }

  window.fbq?.("track", "ViewContent", {
    content_name: EGG_MANUAL_OFFER.title,
    content_category: "Manual Digital PDF",
    content_type: "product",
    value: EGG_MANUAL_OFFER.currentPriceMt,
    currency: EGG_MANUAL_OFFER.currency,
  });
  window.__agroMetaViewContentTracked = true;
}

/**
 * Dispara InitiateCheckout no clique de qualquer botão de compra (com debounce curto
 * para impedir disparos duplicados por duplo clique).
 *
 * IMPORTANTE: O evento `Purchase` NÃO é disparado aqui no clique do botão.
 * `Purchase` só deve ser disparado após confirmação real de pagamento na EscalePay
 * (via integração de Pixel/API de Conversões/postback no painel externo da EscalePay).
 */
export function trackInitiateCheckout(source?: string): void {
  if (typeof window === "undefined") {
    return;
  }

  const now = Date.now();
  if (
    window.__agroMetaLastCheckoutTs &&
    now - window.__agroMetaLastCheckoutTs < CHECKOUT_DEBOUNCE_MS
  ) {
    return;
  }
  window.__agroMetaLastCheckoutTs = now;

  if (!window.fbq) {
    initMetaPixel();
  }

  window.fbq?.("track", "InitiateCheckout", {
    content_name: EGG_MANUAL_OFFER.title,
    content_type: "product",
    num_items: 1,
    value: EGG_MANUAL_OFFER.currentPriceMt,
    currency: EGG_MANUAL_OFFER.currency,
    ...(source ? { cta_source: source } : {}),
  });
}
