import { describe, expect, it } from "vitest";

import {
  EGG_MANUAL_OFFER,
  FAQ_ITEMS,
  MANUAL_CHAPTERS,
  VERIFIED_TESTIMONIALS,
} from "@/lib/egg-manual-offer";

describe("egg manual offer", () => {
  it("keeps confirmed offer details without fictitious before-price", () => {
    expect(EGG_MANUAL_OFFER.currentPriceMt).toBe(197);
    expect("originalPriceMt" in EGG_MANUAL_OFFER).toBe(false);
    expect(EGG_MANUAL_OFFER.checkoutUrl).toBe("https://checkout.escalepay.com/2281193");
    expect(EGG_MANUAL_OFFER.metaPixelId).toBe("1517184270443666");
    expect(EGG_MANUAL_OFFER.supportEmail).toBe("manuaisdeavicultura@gmail.com");
    expect(EGG_MANUAL_OFFER.pageCount).toBe(62);
  });

  it("includes all 12 confirmed chapters, 10 FAQs, and keeps unverified testimonials empty", () => {
    expect(MANUAL_CHAPTERS).toHaveLength(12);
    expect(FAQ_ITEMS).toHaveLength(10);
    expect(VERIFIED_TESTIMONIALS).toHaveLength(0);
  });
});
