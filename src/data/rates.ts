/**
 * Single source of truth for platform fee rates, tax rates, and official reference sources.
 * Audited and verified against official platform documentation and tax authority schedules.
 */

export interface FeeRateRule {
  id: string;
  platform: string;
  category: string;
  name: string;
  ratePercent: number;
  rateDisplay: string;
  description: string;
  sourceUrl: string;
  sourceName: string;
  lastVerified: string; // ISO 8601
}

export interface TaxRule {
  id: string;
  jurisdiction: string;
  authority: string;
  section: string;
  taxYear: string;
  status: string;
  ratePercent: number;
  rateDisplay: string;
  regime: "Final Tax" | "Minimum / Adjustable" | "Adjustable Withholding";
  requiresProfessionalReview?: boolean;
  description: string;
  sourceUrl: string;
  sourceName: string;
  lastVerified: string;
}

export interface WithdrawalFeeRule {
  method: string;
  provider: string;
  feeUsd: number;
  description: string;
  sourceUrl: string;
  lastVerified: string;
}

export const PLATFORM_FEE_RATES: readonly FeeRateRule[] = [
  {
    id: "upwork-marketplace",
    platform: "Upwork",
    category: "Marketplace Service Fee",
    name: "Variable Marketplace Contract (0%–15%; 10% illustrative)",
    ratePercent: 10,
    rateDisplay: "0%–15%",
    description:
      "Upwork marketplace contracts carry a variable 0%–15% freelancer service fee locked per contract at proposal/offer stage (10% is used as an illustrative example).",
    sourceUrl: "https://support.upwork.com/hc/en-us/articles/211062538-Freelancer-Service-Fees",
    sourceName: "Upwork Help Center — Freelancer Service Fees",
    lastVerified: "2026-12-27T00:00:00Z",
  },
  {
    id: "upwork-direct-standard",
    platform: "Upwork",
    category: "Direct Contract Fee",
    name: "Direct Contract (Standard / Freelancer Basic)",
    ratePercent: 5,
    rateDisplay: "5%",
    description:
      "Standard Upwork Direct Contracts (bringing your own off-platform client) charge a 5% freelancer service fee.",
    sourceUrl: "https://support.upwork.com/hc/en-us/articles/211062538-Freelancer-Service-Fees",
    sourceName: "Upwork Help Center — Direct Contracts",
    lastVerified: "2026-12-27T00:00:00Z",
  },
  {
    id: "upwork-direct-plus",
    platform: "Upwork",
    category: "Direct Contract Fee",
    name: "Direct Contract (Active Freelancer Plus)",
    ratePercent: 0,
    rateDisplay: "0%",
    description:
      "Active Upwork Freelancer Plus subscribers pay a 0% freelancer service fee on Direct Contracts.",
    sourceUrl: "https://support.upwork.com/hc/en-us/articles/211062538-Freelancer-Service-Fees",
    sourceName: "Upwork Help Center — Freelancer Plus Direct Contracts",
    lastVerified: "2026-12-27T00:00:00Z",
  },
  {
    id: "fiverr-standard",
    platform: "Fiverr",
    category: "Seller Commission",
    name: "Flat Seller Fee",
    ratePercent: 20,
    rateDisplay: "20%",
    description: "Fiverr deducts a flat 20% commission from gross earnings on orders, gig extras, and tips.",
    sourceUrl: "https://help.fiverr.com/hc/en-us/articles/360010776317",
    sourceName: "Fiverr Help Center — Service Fees",
    lastVerified: "2026-12-27T00:00:00Z",
  },
] as const;

export const WITHDRAWAL_FEES: readonly WithdrawalFeeRule[] = [
  {
    method: "paypal",
    provider: "PayPal via Fiverr",
    feeUsd: 0,
    description: "No Fiverr withdrawal fee ($1 min; PayPal may charge cross-border or FX conversion spreads).",
    sourceUrl: "https://help.fiverr.com/hc/en-us/articles/360011219218",
    lastVerified: "2026-12-31T00:00:00Z",
  },
  {
    method: "bank_transfer_local",
    provider: "Local Currency Bank Transfer (via Payoneer)",
    feeUsd: 3,
    description: "$3 Fiverr fee per withdrawal ($20 min; Payoneer applies currency conversion spreads).",
    sourceUrl: "https://help.fiverr.com/hc/en-us/articles/14257019400465-Setting-up-Payoneer-as-a-payout-method",
    lastVerified: "2026-12-31T00:00:00Z",
  },
  {
    method: "bank_transfer",
    provider: "USD Bank Wire / Direct Bank Transfer",
    feeUsd: 1,
    description: "$1 Fiverr fee per USD wire withdrawal where supported ($20 min).",
    sourceUrl: "https://help.fiverr.com/hc/en-us/articles/14257019400465-Setting-up-Payoneer-as-a-payout-method",
    lastVerified: "2026-12-31T00:00:00Z",
  },
  {
    method: "payoneer",
    provider: "Payoneer Account (USD Balance)",
    feeUsd: 3,
    description: "$3 Fiverr fee per withdrawal to a standalone Payoneer account ($10 min; Payoneer may charge downstream transfer/FX fees).",
    sourceUrl: "https://help.fiverr.com/hc/en-us/articles/14257019400465-Setting-up-Payoneer-as-a-payout-method",
    lastVerified: "2026-12-31T00:00:00Z",
  },
  {
    method: "fiverr_revenue_card",
    provider: "Fiverr Revenue Card (Legacy)",
    feeUsd: 1,
    description: "$1–$3 ($1 standard / $3 immediate; existing cardholders only, new cards discontinued).",
    sourceUrl: "https://help.fiverr.com/hc/en-us/articles/14257019400465-Setting-up-Payoneer-as-a-payout-method",
    lastVerified: "2026-12-31T00:00:00Z",
  },
] as const;

export const PAKISTAN_TAX_RATES: readonly TaxRule[] = [
  {
    id: "fbr-154a-pseb-active",
    jurisdiction: "Pakistan",
    authority: "Federal Board of Revenue (FBR)",
    section: "Section 154A(1)(a) & 154A(2)",
    taxYear: "Tax Year 2027 (Finance Act 2026)",
    status: "Active Filer (ATL) + Registered with PSEB",
    ratePercent: 0.25,
    rateDisplay: "0.25%",
    regime: "Final Tax",
    description: "Concessionary final tax deducted at source by authorized forex dealer bank upon realization of IT/ITES foreign remittances (extended through Tax Year 2029).",
    sourceUrl: "https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301",
    sourceName: "FBR Official Withholding Tax Rate Card",
    lastVerified: "2026-12-27T00:00:00Z",
  },
  {
    id: "fbr-154a-standard-active",
    jurisdiction: "Pakistan",
    authority: "Federal Board of Revenue (FBR)",
    section: "Section 154A(1)(a)",
    taxYear: "Tax Year 2027 (Finance Act 2026)",
    status: "Active Filer (ATL) without PSEB Registration",
    ratePercent: 1.0,
    rateDisplay: "1.00%",
    regime: "Minimum / Adjustable",
    description: "Standard withholding tax on IT/ITES or other service export proceeds deducted at bank realization.",
    sourceUrl: "https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301",
    sourceName: "FBR Official Withholding Tax Rate Card",
    lastVerified: "2026-12-27T00:00:00Z",
  },
  {
    id: "fbr-154a-inactive",
    jurisdiction: "Pakistan",
    authority: "Federal Board of Revenue (FBR)",
    section: "Section 154A read with Tenth Schedule",
    taxYear: "Tax Year 2027 (Finance Act 2026)",
    status: "Inactive Taxpayer / Non-Filer (Requires Professional Review)",
    ratePercent: 2.0,
    rateDisplay: "2.00% (Indicative)",
    regime: "Adjustable Withholding",
    requiresProfessionalReview: true,
    description: "Indicative 100% increased rate under Tenth Schedule for non-filers. Exact applicability on export remittances and return filing obligations should be reviewed with a qualified tax professional.",
    sourceUrl: "https://www.fbr.gov.pk/withholding-taxes-rate-card/174298/174301",
    sourceName: "FBR Official Withholding Tax Rate Card",
    lastVerified: "2026-12-27T00:00:00Z",
  },
] as const;
