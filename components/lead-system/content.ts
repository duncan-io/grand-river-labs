import { DIRECTOR_MONTHLY, formatUsd } from "@/lib/pricing";

export const questions = [
  {
    title: "How many leads were real?",
    copy: "Platforms count robocalls and repeat callers.",
  },
  {
    title: "What did each lead cost?",
    copy: "Spend is in four places. Leads are in one.",
  },
  {
    title: "Which source makes money?",
    copy: "Sales are in the CRM. Sources usually aren't.",
  },
  {
    title: "Is each vendor earning its fee?",
    copy: "Every agency grades its own homework.",
  },
];

export const steps = [
  {
    title: "Build",
    copy: "This is the hard part, and we do all of it. A tracking number for each source, hidden form fields that carry the source into your CRM, analytics key events verified end to end, booked jobs sent back to Google Ads, and your CRM connected to the dashboard.",
  },
  {
    title: "Attribute",
    copy: "Our attribution model matches every call, form, and CRM record, removes spam and duplicates, and gives each lead one source and one cost. That source stays with the lead through the booked job and the sale, so every vendor is measured on the same numbers, all the way to revenue.",
  },
  {
    title: "Report",
    copy: "The dashboard updates daily, by source, vendor, and location. A scorecard lands each month, and once a quarter we walk through it with you. Eight daily checks keep the tracking underneath it from quietly breaking.",
  },
];

type VendorRow = {
  vendor: string;
  covers: string;
  reported: number;
  verified: number;
  cplReported: string;
  cplVerified: string;
};

/* Sample data: Lakeshore Roofing (fictional), October. Every table on the page
   reconciles: 351 real leads, 168 booked jobs, 62 sold jobs, $375,200 revenue,
   $8,630 paid spend (Google Ads $4,830, LSA $3,800). Vendor figures reconcile
   with teaserSources; the SEO agency covers the Business Profile and organic. */

export const vendorRows: VendorRow[] = [
  {
    vendor: "Google Ads agency",
    covers: "Google Ads",
    reported: 120,
    verified: 96,
    cplReported: "$40",
    cplVerified: "$50",
  },
  {
    vendor: "Local Services Ads",
    covers: "Run in-house",
    reported: 83,
    verified: 74,
    cplReported: "$46",
    cplVerified: "$51",
  },
  {
    vendor: "SEO agency",
    covers: "Business Profile & organic",
    reported: 214,
    verified: 156,
    cplReported: "$8",
    cplVerified: "$12",
  },
];

export const vendorReportedTotal = vendorRows.reduce((sum, row) => sum + row.reported, 0);

export const vendorVerifiedTotal = vendorRows.reduce((sum, row) => sum + row.verified, 0);

export const vendorBarMax = Math.max(...vendorRows.map((row) => row.reported));

/* Lead to revenue, the month as a whole. */
export const funnelStages = [
  { label: "Real leads", value: 351, display: "351", note: "Spam and duplicates out" },
  { label: "Booked jobs", value: 168, display: "168", note: "183 never booked" },
  { label: "Sold jobs", value: 62, display: "62", note: "106 didn't sell" },
];

export const funnelRevenue = {
  display: "$375,200",
  note: "from 62 sold jobs, about $6,050 each",
};

/* Two paid sources that look the same on cost per lead. */
export const sourceCompare = [
  {
    source: "Google Ads",
    spend: "$4,830",
    cpl: "$50",
    leads: "96",
    booked: "42",
    sold: "11",
    revenue: "$61,900",
    roas: "13x",
  },
  {
    source: "Local Services Ads",
    spend: "$3,800",
    cpl: "$51",
    leads: "74",
    booked: "38",
    sold: "15",
    revenue: "$93,400",
    roas: "25x",
  },
];

export const stackPoints = [
  {
    title: "Works with what you have",
    copy: "Your CRM, ad accounts, analytics, and Business Profile stay as they are. We connect to them.",
  },
  {
    title: "Custom to your business",
    copy: "Your sources, your vendors, your locations, and what counts as a booked or sold job are set up for you. No template.",
  },
  {
    title: "Budget follows revenue",
    copy: "See which sources and vendors turn into sold jobs, and move budget toward them.",
  },
  {
    title: "Fewer leads slip through",
    copy: "Broken forms and tracking are caught within a day, so leads keep reaching your team.",
  },
];

export const teaserFeatures = [
  { title: "Real lead counts", copy: "Spam and duplicates out." },
  { title: "Attribution to revenue", copy: "Every lead tied to its booked job and sale." },
  { title: "Vendor scorecard", copy: "Reported vs. verified, side by side." },
  { title: "Every location in one view", copy: "Rolled up, or one at a time." },
];

export const teaserTabs = [
  "Overview",
  "Revenue",
  "Budget & vendors",
  "Locations",
  "Leads",
  "System health",
];

export const teaserKpis = [
  { label: "Real leads", value: "351", change: "+9% vs. Sep" },
  { label: "Booked jobs", value: "168", change: "+13% vs. Sep" },
  { label: "Sold jobs", value: "62", change: "+8% vs. Sep" },
  { label: "Revenue", value: "$375K", change: "+11% vs. Sep" },
  { label: "Cost per booked job", value: "$108", change: "−10% vs. Sep" },
  { label: "Return on ad spend", value: "18x", change: "Paid sources" },
];

export const teaserSources = [
  { source: "Business Profile", leads: 98, booked: 46, sold: 17, revenue: "$98,600", cpb: "—", roas: "—" },
  { source: "Google Ads", leads: 96, booked: 42, sold: 11, revenue: "$61,900", cpb: "$115", roas: "13x" },
  { source: "Local Services Ads", leads: 74, booked: 38, sold: 15, revenue: "$93,400", cpb: "$100", roas: "25x" },
  { source: "Organic & referrals", leads: 83, booked: 42, sold: 19, revenue: "$121,300", cpb: "—", roas: "—" },
];

/* The same month, split by location. Sums to the dashboard totals. */
export const locationRows = [
  { location: "Grand Rapids", leads: 162, booked: 81, sold: 34, close: "42%", cpb: "$105", revenue: "$214,900" },
  { location: "Holland", leads: 104, booked: 47, sold: 18, close: "38%", cpb: "$110", revenue: "$102,300" },
  { location: "Kalamazoo", leads: 85, booked: 40, sold: 10, close: "25%", cpb: "$112", revenue: "$58,000" },
];

export const locationTotal = {
  location: "All locations",
  leads: 351,
  booked: 168,
  sold: 62,
  close: "37%",
  cpb: "$108",
  revenue: "$375,200",
};

export const locationPoints = [
  {
    title: "Rolled up or one at a time",
    copy: "See the whole portfolio in one view, then open any location, brand, or business on its own.",
  },
  {
    title: "Compared like for like",
    copy: "Cost per booked job, close rate, and revenue are counted the same way everywhere, so the comparison is fair.",
  },
  {
    title: "One vendor, every location",
    copy: "An agency that runs several markets gets one scorecard, verified against each location's CRM records.",
  },
];

export const faqs = [
  {
    question: "Do we have to switch CRMs or software?",
    answer:
      "No. It's built around the CRM, phone line, forms, and ad accounts you already use. We connect to them and run call tracking and the dashboard on our side. Your team keeps working the way it does now.",
  },
  {
    question: "Isn't this just analytics and call tracking?",
    answer:
      "No. Analytics, call tracking, your ad accounts, and your CRM are the inputs. On their own, each one counts leads its own way, and none of them agree. The dashboard, the attribution model, and the way the data is matched and blended are ours. That's what turns four conflicting reports into one lead count, one cost per booked job, and one revenue figure for every source and vendor.",
  },
  {
    question: "How do you tie a lead to revenue?",
    answer:
      "The attribution model gives each lead one source when it comes in, then matches it to the record in your CRM. When that record is marked booked, and later sold with a job value, the revenue is credited back to the original source, campaign, and vendor. Revenue needs your CRM to record when a job sells and what it's worth. Without that, the dashboard reports through to booked jobs.",
  },
  {
    question: "Can we see all our locations or brands together?",
    answer:
      "Yes. If you run several locations, brands, or separate businesses, each one gets its own view and the portfolio gets a combined one. Leads, booked jobs, cost per booked job, close rate, and revenue are counted the same way across all of them, so you can compare them side by side and see how a shared vendor performs in each market.",
  },
  {
    question: "Who owns the accounts and the data?",
    answer:
      "Your analytics, ad accounts, Business Profile, domain, and CRM stay in your name, with us added as users. Call tracking, the dashboard, and the attribution model run on our side. Your accounts, and the history in them, stay with you if you ever stop working with us.",
  },
  {
    question: "How much does it cost?",
    answer: `A one-time build fee plus a monthly fee for the dashboard, reporting, and daily checks. Call tracking runs on our account, so there's no separate tool to sign up for. We scope both on the demo, based on how many sources, forms, ad accounts, vendors, and locations you run. It also runs alongside the [fractional marketing director](/fractional-marketing-director) engagement, where a director uses these numbers to plan with you every week. Advising starts at ${formatUsd(DIRECTOR_MONTHLY)}/month.`,
  },
  {
    question: "Will call tracking numbers hurt my Google Business Profile?",
    answer:
      "Not when it's set up properly. On the [Google Business Profile](/google-business-profile), the tracking number goes in as the primary phone and your main number stays listed as an additional phone, so the listing still matches your other listings. On the website, a script swaps the number for visitors, so your main number stays in the page itself.",
  },
];
