import { describe, expect, it } from "vitest";
import { DEALS, activeDeals, isDealActive } from "@/lib/deals";

describe("deals", () => {
  it("drops expired offers and keeps undated partner deals", () => {
    const today = new Date("2026-12-23T12:00:00Z");
    const live = activeDeals(DEALS, today);
    expect(live.some((deal) => deal.id === "higgsfield")).toBe(false);
    expect(live.some((deal) => deal.id === "elevenlabs")).toBe(true);
    expect(live.some((deal) => deal.id === "murf")).toBe(true);
    expect(DEALS.some((deal) => deal.id === "mistral-vibe" || deal.code === "LECHONK")).toBe(
      false,
    );
  });

  it("keeps a dated deal on its last listed day", () => {
    const higgsfield = DEALS.find((deal) => deal.id === "higgsfield");
    expect(higgsfield?.expiresAt).toBe("2026-12-22");
    expect(isDealActive(higgsfield!, new Date("2026-12-22T23:00:00Z"))).toBe(true);
    expect(isDealActive(higgsfield!, new Date("2026-12-23T00:00:00Z"))).toBe(false);
  });
});
