import { INSIGHTS_DAYS, queryPosthogEvents } from "./api";
import type { InsightsDay } from "./types";

/** Dev-server traffic must never reach the public chart. */
function isLocalHost(host: unknown): boolean {
	if (typeof host !== "string" || host === "") {
		return false;
	}
	return /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(:\d+)?$/i.test(host);
}

export async function getInsightsData() {
	const events = await queryPosthogEvents();

	const dayMap = new Map<
		string,
		{ views: number; visitors: Set<string>; sessions: Set<string> }
	>();

	for (const evt of events) {
		if (isLocalHost(evt.properties.$host)) {
			continue;
		}
		const date = evt.timestamp.slice(0, 10);
		if (!dayMap.has(date)) {
			dayMap.set(date, {
				views: 0,
				visitors: new Set(),
				sessions: new Set(),
			});
		}
		const entry = dayMap.get(date);
		if (!entry) continue;
		entry.views += 1;
		entry.visitors.add(evt.distinct_id);
		const sessionId = evt.properties.$session_id as string | undefined;
		if (sessionId) {
			entry.sessions.add(sessionId);
		}
	}

	const today = new Date();
	const chartData: InsightsDay[] = [];

	for (let i = INSIGHTS_DAYS - 1; i >= 0; i--) {
		const d = new Date(today);
		d.setDate(d.getDate() - i);
		const key = d.toISOString().slice(0, 10);
		const entry = dayMap.get(key);

		chartData.push({
			date: key,
			views: entry?.views ?? 0,
			visitors: entry?.visitors.size ?? 0,
			sessions: entry?.sessions.size ?? 0,
		});
	}

	return { data: chartData };
}