"use client";

import { cn } from "@homepage/ui/lib/utils";
import { AnimatePresence, domAnimation, LazyMotion, m } from "motion/react";
import Image from "next/image";
import { memo, useCallback, useState } from "react";

export interface HoverExpandImage {
	src: string;
	alt: string;
	code: string;
}

const CARD_TRANSITION = { duration: 0.15, ease: "easeInOut" } as const;

interface CardItemProps {
	image: HoverExpandImage;
	isActive: boolean;
	index: number;
	onActivate: (index: number) => void;
	activeGrow: number;
	height: string;
}

const CardItem = memo(function CardItem({
	image,
	isActive,
	index,
	onActivate,
	activeGrow,
	height,
}: CardItemProps) {
	const handleActivate = useCallback(
		() => onActivate(index),
		[onActivate, index],
	);

	return (
		<m.div
			role="button"
			tabIndex={0}
			aria-label={image.alt}
			aria-pressed={isActive}
			className="relative min-w-0 cursor-pointer overflow-hidden rounded-[20px] outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
			style={{ flexBasis: 0, flexShrink: 1, height }}
			animate={{ flexGrow: isActive ? activeGrow : 1 }}
			transition={CARD_TRANSITION}
			onClick={handleActivate}
			onFocus={handleActivate}
			onMouseEnter={handleActivate}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					handleActivate();
				}
			}}
		>
			<AnimatePresence>
				{isActive && (
					<m.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="absolute h-full w-full bg-linear-to-t from-black/40 to-transparent"
					/>
				)}
			</AnimatePresence>
			<AnimatePresence>
				{isActive && (
					<m.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="absolute flex h-full w-full flex-col items-end justify-end p-4"
					>
						<p className="text-left text-white/50 text-xs">{image.code}</p>
					</m.div>
				)}
			</AnimatePresence>
			<Image
				src={image.src}
				fill
				className="object-cover"
				alt={image.alt}
				sizes="(max-width: 768px) 46vw, 360px"
			/>
		</m.div>
	);
});

export interface HoverExpandProps {
	images: HoverExpandImage[];
	className?: string;
	/** Height of the strip. Default: `18rem` */
	height?: string;
	/**
	 * How much wider the expanded card grows relative to a collapsed one.
	 * With 8 cards, `6` makes the active card ~46% of the strip. Default: `6`
	 */
	activeGrow?: number;
}

function HoverExpand({
	images,
	className,
	height = "18rem",
	activeGrow = 6,
}: HoverExpandProps) {
	const [activeImage, setActiveImage] = useState<number | null>(0);

	if (images.length === 0) {
		return null;
	}

	return (
		<LazyMotion features={domAnimation}>
			<m.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3, delay: 0.2 }}
				className={cn("relative w-full", className)}
			>
				<div className="flex w-full items-stretch gap-1">
					{images.map((image, index) => (
						<CardItem
							key={image.src}
							activeGrow={activeGrow}
							height={height}
							image={image}
							index={index}
							isActive={activeImage === index}
							onActivate={setActiveImage}
						/>
					))}
				</div>
			</m.div>
		</LazyMotion>
	);
}

export { HoverExpand, HoverExpand as HoverExpand_001 };

/**
 * Skiper 52 HoverExpand_001 — React + Motion
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI is required when using the free version.
 * - No attribution required with Skiper UI Pro.
 *
 * Author: @gurvinder-singh02
 * Website: https://gxuri.me
 * Twitter: https://x.com/Gur__vi
 */