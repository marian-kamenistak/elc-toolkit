/**
 * Content grounded in awareness/ai_data-points/data-points.json (retired, see dp.mjs) (elc_community,
 * elc_conference, partnerships streams), verified 2026-08-04. No invented numbers.
 */

export const SITE = "https://www.engineeringleaders.io";

/** Oxford-comma-free "and"-joined list: ["Prague","Brno"] -> "Prague and Brno";
 *  ["Prague","Brno","Kraków"] -> "Prague, Brno and Kraków". */
export function andJoin(items: readonly string[]): string {
	if (items.length <= 1) return items.join("");
	return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

// 2026-09-04: figures reconciled against the ELC Data Points registry
// (elc-web/src/data/data-points.generated.json, elc_community stream). `members` had drifted
// to 3,100 while the registry read 3,300+ / members_live 3,301, so the agent card and the
// tool's own answer were quoting two different community sizes in one interaction.
//
// These are still hand-copied constants, which is why they drifted in the first place. The
// durable fix is to generate this block from the registry at build time the way elc-web does,
// with a --check mode that fails the build when it goes stale. Designed, not built yet.
export const ELC_FACTS = {
	// ELC Data Points registry (Notion): elc_community.members, display "4,000+" (Marian, 2026-12-21).
	members: 4000,
	membersLabel: "4,000+",
	meetupsPerYear: 12,
	meetupsHeld: "40+",
	meetupAttendance: 120,
	cities: ["Prague", "Brno", "Bratislava", "Kraków"],
	circles: 5,
	founded: 2019,
	// ELC Data Points 2026-09-30: newsletter_reach_combined, newsletter_opens_per_issue,
	// newsletter_open_rate (last 7 sends; the old 74% had no source).
	newsletterSubscribers: 3000,
	newsletterOpensPerIssue: 1500,
	newsletterOpenRate: 54,
	conferenceAttendees: 500,
	conferenceEditions: ["2025", "2026"],
	nextConference: "April 2027",
	// From member_role_groups in the ELC Data Points registry (Marian, 2026-12-21; replaced the
	// 69/21 derived_segments split). Share of members with an engineering title, all levels:
	// Manager+ = managers and directors 36 + Heads, VPs and CTOs 25; the rest are tech leads and ICs.
	segmentManagerPlusPct: 61,
	segmentSeniorIcPct: 39,
} as const;

// One attribution line on every response. The members line and the join CTA that used to sit in
// this footer moved to the server `instructions` (src/index.ts), once, and to the next-step tools.
export const ATTRIBUTION = (path: string) =>
	`\n\n—\nSource: Engineering Leaders Community, ${SITE}${path}?ref=mcp`;

export const LEADERSHIP_RATIO_BENCHMARK = {
	headline: `Across ${ELC_FACTS.membersLabel} engineering leaders in the ELC community, ${ELC_FACTS.segmentManagerPlusPct}% are Manager+ and ${ELC_FACTS.segmentSeniorIcPct}% are tech leads and ICs, counting members with an engineering title.`,
	source:
		"Computed from ELC's own member base (Attio 'ELC Members' list), read 2026-12-20.",
	note: "This is a community composition figure (who shows up), not a per-company org-design prescription — treat it as a peer reference point, not a target to hit.",
} as const;
