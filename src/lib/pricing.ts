export type Billing = "yearly" | "monthly";

export const BILLING: readonly { id: Billing; label: string }[] = [
	{ id: "yearly", label: "Yearly" },
	{ id: "monthly", label: "Monthly" },
];

export interface Plan {
	price: string;
	period: string;
	href: string;
}

export interface Tier {
	name: string;
	price: string;
	period: string;
	use: string;
	limit: string;
	developers: string;
	instances: string;
	cta: string;
	href: string;
	/** Set only for tiers that you can also pay each month. */
	monthly?: Plan;
}

export function planOf(tier: Tier, billing: Billing): Plan {
	return billing === "monthly" && tier.monthly ? tier.monthly : tier;
}

const CONTACT = "mailto:zerodot@7angle.com?subject=Zerodot%20Enterprise";

export const TIERS: Tier[] = [
	{
		name: "Hobby",
		price: "$49",
		period: "one-time",
		use: "Keep your changes private. Internal use only.",
		limit: "For an individual, not a company.",
		developers: "1",
		instances: "1",
		cta: "Buy Hobby",
		href: "https://buy.polar.sh/polar_cl_UcLtahyBIulIZQ7W43747TDloC5rDYGcYnD2C2N9f5A",
	},
	{
		name: "Team",
		price: "$199",
		period: "per year",
		use: "Keep your changes private. Use in a product for sale.",
		limit: "For companies under $1M yearly revenue.",
		developers: "Up to 10",
		instances: "Up to 5",
		cta: "Buy Team",
		href: "https://buy.polar.sh/polar_cl_b4dj7FVcakgTxcs8BjDDfCE2y5hPq7XheLMZw1gCSM3",
		monthly: {
			price: "$19",
			period: "per month",
			href: "https://buy.polar.sh/polar_cl_YpBxgm3dh8tWgZcI8WlU4KqdwUdBeCSYGIyLw2d071k",
		},
	},
	{
		name: "Business",
		price: "$999",
		period: "per year",
		use: "Keep your changes private. Use in a product for sale.",
		limit: "For companies of any revenue.",
		developers: "Up to 100",
		instances: "Unlimited",
		cta: "Buy Business",
		href: "https://buy.polar.sh/polar_cl_PhIbwDtajfuVkHmHbyMTmehV153856pVwfjCL1fzBpG",
		monthly: {
			price: "$99",
			period: "per month",
			href: "https://buy.polar.sh/polar_cl_jlPpNw0uaK4JVcRpM8pCCp3nSIoB5ANyJLuZu0xXvJ8",
		},
	},
	{
		name: "Enterprise",
		price: "From $9,999",
		period: "per year",
		use: "All uses, and zerodot inside a product that you distribute.",
		limit: "For large companies and OEM. Custom contract.",
		developers: "Unlimited",
		instances: "Unlimited",
		cta: "Contact us",
		href: CONTACT,
	},
];
