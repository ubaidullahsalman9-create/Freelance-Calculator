/**
 * Fiverr platform fee calculation.
 *
 * Official Fiverr Help Center Rules:
 *   - Fiverr charges a standard 20% seller service fee on completed orders.
 *   - The seller receives 80% of the total purchase amount.
 *   - The 20% commission applies to the base order, order extras, and tips.
 *   - This seller fee is separate from the buyer service fees charged at checkout.
 *   - Detailed Payoneer payout documentation lists:
 *     PayPal $0, Local Currency Bank Transfer $3, USD Bank Wire $1,
 *     Payoneer Account $3, Legacy Fiverr Revenue Card $1–$3 (existing cardholders only).
 *     (Note: Fiverr's general withdrawal page and detailed Payoneer payout article
 *      occasionally describe bank transfer tiers differently by region/currency.)
 *
 * Sources:
 *   - https://help.fiverr.com/hc/en-us/articles/360010776317 (service fee)
 *   - https://help.fiverr.com/hc/en-us/articles/14257019400465-Setting-up-Payoneer-as-a-payout-method (detailed Payoneer/bank fees)
 */

export type FiverrWithdrawalMethod =
  | "paypal"
  | "bank_transfer_local"
  | "bank_transfer"
  | "payoneer"
  | "fiverr_revenue_card";

export interface FiverrWithdrawalOption {
  label: string;
  fee: number; // flat fee in USD per withdrawal
  feeNote: string;
}

export const FIVERR_WITHDRAWAL_OPTIONS: Record<
  FiverrWithdrawalMethod,
  FiverrWithdrawalOption
> = {
  paypal: {
    label: "PayPal ($0)",
    fee: 0,
    feeNote: "No Fiverr withdrawal fee ($1 min; PayPal may charge FX/receiving fees)",
  },
  bank_transfer_local: {
    label: "Bank Transfer — Local Currency ($3)",
    fee: 3,
    feeNote: "$3 Fiverr fee via Payoneer ($20 min; Payoneer FX spread applies)",
  },
  bank_transfer: {
    label: "Bank Transfer — USD Wire ($1)",
    fee: 1,
    feeNote: "$1 Fiverr fee for USD wire transfers where supported ($20 min)",
  },
  payoneer: {
    label: "Payoneer Account ($3)",
    fee: 3,
    feeNote: "$3 Fiverr fee to transfer into your Payoneer USD balance ($10 min)",
  },
  fiverr_revenue_card: {
    label: "Fiverr Revenue Card — Legacy ($1–$3)",
    fee: 1,
    feeNote: "$1 standard / $3 immediate (existing cardholders only; new cards discontinued)",
  },
};

export interface FiverrResult {
  orderAmount: number;
  extrasAmount: number;
  tipAmount: number;
  grossAmount: number; // orderAmount + extrasAmount + tipAmount
  platformFeeRate: number; // 0.20
  platformFeeAmount: number; // grossAmount * 0.20
  afterPlatformFee: number; // 80% of gross
  withdrawalMethod: FiverrWithdrawalMethod;
  withdrawalFee: number;
  netAmount: number; // afterPlatformFee - withdrawalFee
  exchangeRate?: number;
  targetCurrency?: string;
  netConverted?: number;
  netPkr?: number;
}

/**
 * Calculates Fiverr net seller earnings: 20% commission on base order, extras, and tips,
 * plus withdrawal method fee (with optional override) and optional multi-currency conversion.
 */
export function calculateFiverrFee(
  orderAmount: number,
  withdrawalMethod: FiverrWithdrawalMethod = "paypal",
  extrasAmount: number = 0,
  tipAmount: number = 0,
  exchangeRate?: number,
  targetCurrency: string = "PKR",
  customWithdrawalFee?: number
): FiverrResult {
  if (orderAmount < 0) throw new Error("orderAmount must be non-negative");
  if (extrasAmount < 0) throw new Error("extrasAmount must be non-negative");
  if (tipAmount < 0) throw new Error("tipAmount must be non-negative");
  if (customWithdrawalFee !== undefined && customWithdrawalFee < 0) {
    throw new Error("customWithdrawalFee must be non-negative");
  }

  const grossAmount = orderAmount + extrasAmount + tipAmount;
  const platformFeeRate = 0.2; // Standard 20%
  const platformFeeAmount = grossAmount * platformFeeRate;
  const afterPlatformFee = grossAmount - platformFeeAmount;
  const withdrawalFee =
    customWithdrawalFee !== undefined
      ? customWithdrawalFee
      : (FIVERR_WITHDRAWAL_OPTIONS[withdrawalMethod]?.fee ?? 0);
  const netAmount = Math.max(0, afterPlatformFee - withdrawalFee);
  const netConverted =
    exchangeRate && exchangeRate > 0 ? netAmount * exchangeRate : undefined;
  const netPkr = netConverted;

  return {
    orderAmount,
    extrasAmount,
    tipAmount,
    grossAmount,
    platformFeeRate,
    platformFeeAmount,
    afterPlatformFee,
    withdrawalMethod,
    withdrawalFee,
    netAmount,
    exchangeRate,
    targetCurrency,
    netConverted,
    netPkr,
  };
}
