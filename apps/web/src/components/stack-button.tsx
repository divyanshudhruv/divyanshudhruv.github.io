"use client";

import { cn } from "@homepage/ui/lib/utils";
import { Media, Row } from "@once-ui-system/core";
import { useState } from "react";

function extractDomain(url: string): string | null {
	try {
		const normalized = url.match(/^https?:\/\//) ? url : `https://${url}`;
		return new URL(normalized).hostname;
	} catch {
		return null;
	}
}

interface StackButtonProps {
	url: string;
	label: string;
	overrideMediaUrl?: string;
}

export function StackButton({
	url,
	label,
	overrideMediaUrl,
}: StackButtonProps) {
	const domain = extractDomain(url);
	const [useOverride, setUseOverride] = useState(false);

	const faviconSrc =
		overrideMediaUrl && useOverride
			? overrideMediaUrl
			: domain
				? `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
				: "/img.jpg";

	return (
		<a
			href={url}
			target="_blank"
			rel="noopener noreferrer"
			className="flex h-fit w-fit text-foreground no-underline"
		>
			<Row
				fitWidth
				fitHeight
				className={cn(
					"h-8 rounded-lg bg-border p-1.5 font-medium text-foreground",
					"transition-colors duration-200 ease-out",
					"hover:bg-black/10 dark:hover:bg-black/30",
				)}
				padding={0.25}
				gap={0.5}
				center
			>
				<Media
					src={faviconSrc}
					width={1.5}
					height={1.5}
					className="rounded-md"
					minWidth={1.5}
					unoptimized
					maxWidth={1.5}
					minHeight={1.5}
					maxHeight={1.5}
					onError={() => setUseOverride(true)}
				/>
				<span className="text-foreground opacity-[0.715]">{label}</span>
			</Row>
		</a>
	);
}
