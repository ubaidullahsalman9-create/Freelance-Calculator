import { calculateFiverrFee } from "@/lib/fiverr";

describe("calculateFiverrFee", () => {
  it("deducts 20% platform fee correctly with PayPal ($0 withdrawal fee)", () => {
    const result = calculateFiverrFee(100, "paypal");
    expect(result.platformFeeAmount).toBeCloseTo(20);
    expect(result.afterPlatformFee).toBeCloseTo(80);
    expect(result.withdrawalFee).toBe(0);
    expect(result.netAmount).toBeCloseTo(80);
  });

  it("applies 20% commission to order extras and tips", () => {
    // $100 order + $50 extras + $20 tip = $170 total gross
    const result = calculateFiverrFee(100, "paypal", 50, 20);
    expect(result.grossAmount).toBe(170);
    expect(result.platformFeeAmount).toBeCloseTo(34); // 20% of 170
    expect(result.afterPlatformFee).toBeCloseTo(136); // 80% of 170
    expect(result.netAmount).toBeCloseTo(136);
  });

  it("deducts Payoneer Account withdrawal fee ($3)", () => {
    const result = calculateFiverrFee(100, "payoneer");
    expect(result.withdrawalFee).toBe(3);
    expect(result.netAmount).toBeCloseTo(77); // 80 - 3
  });

  it("deducts local currency bank transfer withdrawal fee ($3)", () => {
    const result = calculateFiverrFee(100, "bank_transfer_local");
    expect(result.withdrawalFee).toBe(3);
    expect(result.netAmount).toBeCloseTo(77); // 80 - 3
  });

  it("deducts USD wire bank transfer withdrawal fee ($1)", () => {
    const result = calculateFiverrFee(100, "bank_transfer");
    expect(result.netAmount).toBeCloseTo(79); // 80 - 1
    expect(result.withdrawalFee).toBe(1);
  });

  it("deducts legacy revenue card withdrawal fee ($1)", () => {
    const result = calculateFiverrFee(100, "fiverr_revenue_card");
    expect(result.netAmount).toBeCloseTo(79); // 80 - 1
    expect(result.withdrawalFee).toBe(1);
  });

  it("supports custom withdrawal fee override", () => {
    const result = calculateFiverrFee(100, "bank_transfer_local", 0, 0, undefined, "PKR", 5.5);
    expect(result.withdrawalFee).toBe(5.5);
    expect(result.netAmount).toBeCloseTo(74.5); // 80 - 5.5
  });

  it("calculates optional USD to PKR conversion", () => {
    const result = calculateFiverrFee(100, "paypal", 0, 0, 278.5);
    expect(result.netAmount).toBeCloseTo(80);
    expect(result.netPkr).toBeCloseTo(80 * 278.5);
  });

  it("handles zero gross amount", () => {
    const result = calculateFiverrFee(0, "paypal");
    expect(result.netAmount).toBe(0);
  });

  it("throws on negative amounts or negative custom withdrawal fee", () => {
    expect(() => calculateFiverrFee(-50, "paypal")).toThrow();
    expect(() => calculateFiverrFee(100, "paypal", -10)).toThrow();
    expect(() => calculateFiverrFee(100, "paypal", 0, -5)).toThrow();
    expect(() => calculateFiverrFee(100, "paypal", 0, 0, undefined, "PKR", -1)).toThrow();
  });
});
