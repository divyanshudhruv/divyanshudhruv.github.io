"use client";

import { Flex, Row, Text } from "@once-ui-system/core";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Inline } from "@/components/inline";
import PremiumButton from "@/components/premium-button";
import { pfpOverlays } from "@/content/pfp-overlays";
import { socials } from "@/content/socials";

const WavePlayer = dynamic(
	() =>
		import("@/components/audio-wave/wave-player").then((m) => ({
			default: m.WavePlayer,
		})),
	{ ssr: false },
);

const pfpDurations = pfpOverlays.map(() => 3000);

export default function HeroSection({ id }: { id: string }) {
	const [pfpIndex, setPfpIndex] = useState(0);
	const [pfp, setPfp] = useState(pfpOverlays[0]);
	const [pfpFade, setPfpFade] = useState(true);

	useEffect(() => {
		const duration = pfpDurations[pfpIndex] ?? 3000;
		const timeout = setTimeout(() => {
			setPfpFade(false);
			setTimeout(() => {
				setPfpIndex((prev) => (prev + 1) % pfpOverlays.length);
				setPfp(pfpOverlays[(pfpIndex + 1) % pfpOverlays.length]);
				setPfpFade(true);
			}, 500);
		}, duration * 2);
		return () => clearTimeout(timeout);
	}, [pfpIndex]);

	return (
		<Flex
			id={id}
			direction="column"
			horizontal="start"
			vertical="start"
			align="left"
			fillWidth
			gap={1}
		>
			<Flex fit className="relative">
				<div
					className={`absolute top-0 left-0 z-[9999] size-[128px] scale-[1.25] overflow-hidden rounded-2xl transition-opacity duration-500 ${pfpFade ? "opacity-100" : "opacity-0"}`}
				>
					<Image
						src={pfp}
						alt=""
						fill
						className="object-cover"
						sizes="128px"
					/>
				</div>
				<div className="size-[128px] overflow-hidden rounded-2xl">
					<Image
						src="https://i.pinimg.com/736x/bf/d9/8c/bfd98c0376634716e58cabeea9fbcd5d.jpg"
						alt=""
						width={128}
						height={128}
						className="size-full object-cover"
					/>
				</div>
			</Flex>
			<Inline className="wrap-break-word font-display font-normal font-s text-foreground opacity-90">
				<>
					Hi I'm Divyanshu Dhruv — intern at{" "}
					<span className="text-muted-foreground">
						Dopler. Previously at Next Bench.
					</span>
				</>
			</Inline>
			<Text
				variant="label-default-xl"
				onBackground="neutral-weak"
				align="left"
				className="font-medium opacity-85"
			>
				<b>
					Hi lol, I am an 18 y/o developer who is passionate about building
					products that solve real-world problems. I enjoy working on end-to-end
					projects, but I thrive when I can get my hands dirty with both code
					and pixels. I make music too.
				</b>
			</Text>
			<Flex
				fillWidth
				fitHeight
				direction="row"
				horizontal="start"
				gap={1}
				m={{ direction: "column-reverse" }}
			>
				<Row
					gap={1}
					horizontal="start"
					vertical="center"
					className="transition-colors duration-400"
				>
					<PremiumButton
						text="Github"
						className="w-fit"
						boxColor="bg-orange-500"
						href={socials.github}
					/>
					{/* <PremiumButton
            text="Linkedin"
            className="w-fit"
            boxColor="bg-sky-500"
            href={socials.linkedin}
          /> */}
				</Row>
				<Flex fillWidth className="pr-0 md:pr-40">
					<WavePlayer
						src="/struct.mp3"
						waveHeight={28}
						waveColor="var(--muted-foreground)"
						progressColor="var(--foreground)"
						className="h-[44px] w-full rounded-full border border-border bg-transparent bg-linear-to-br from-background/60 to-muted/50 shadow-[0_2px_2px_-1px_rgba(0,0,0,0.1)] dark:from-accent/60 dark:to-muted/60"
					/>
				</Flex>
			</Flex>
		</Flex>
	);
}
