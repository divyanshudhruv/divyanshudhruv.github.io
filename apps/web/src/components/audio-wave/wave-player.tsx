"use client";

import { Button } from "@homepage/ui/components/button";
import { cn } from "@homepage/ui/lib/utils";
import { Loader2, Pause, Play } from "lucide-react";
import * as React from "react";
import type WaveSurfer from "wavesurfer.js";
import WavesurferPlayer from "@/components/audio-wave/audio-wave";

export interface WavePlayerProps {
	/** Audio source URL */
	src: string;
	/** Initial volume (0–1) */
	defaultVolume?: number;
	/** Audio bar color. Accepts any CSS value including var(--*) tokens @default "var(--muted-foreground)" */
	waveColor?: string;
	/** Progress bar color. Accepts any CSS value including var(--*) tokens @default "var(--primary)" */
	progressColor?: string;
	/** Waveform bar width in px @default 3 */
	barWidth?: number;
	/** Waveform bar gap in px @default 2 */
	barGap?: number;
	/** Rounded borders for bars @default 2 */
	barRadius?: number;
	/** Waveform height in px @default 64 */
	waveHeight?: number;
	/** Minimum pixels per second (zoom level) @default 1 */
	minPxPerSec?: number;
	/** Autoplay on mount */
	autoPlay?: boolean;
	/** Called when playback starts */
	onPlay?: () => void;
	/** Called when playback pauses */
	onPause?: () => void;
	/** Called when playback finishes */
	onFinish?: () => void;
	/** Called with current time on every audio process tick */
	onTimeUpdate?: (currentTime: number, duration: number) => void;
	className?: string;
}

function formatTime(t: number): string {
	const m = Math.floor(t / 60);
	const s = Math.floor(t % 60);
	return `${m}:${s.toString().padStart(2, "0")}`;
}

export function WavePlayer({
	src,
	defaultVolume = 0.8,
	waveColor,
	progressColor,
	barWidth,
	barGap,
	barRadius,
	waveHeight,
	minPxPerSec,
	autoPlay = false,
	onPlay,
	onPause,
	onFinish,
	onTimeUpdate,
	className,
}: WavePlayerProps) {
	const wavesurferRef = React.useRef<WaveSurfer | null>(null);

	const [isReady, setIsReady] = React.useState(false);
	const [isPlaying, setIsPlaying] = React.useState(false);
	const [duration, setDuration] = React.useState(0);
	const [currentTime, setCurrentTime] = React.useState(0);

	const togglePlay = () => wavesurferRef.current?.playPause();

	const handleReady = (ws: WaveSurfer) => {
		wavesurferRef.current = ws;
		ws.setVolume(defaultVolume);
		if (autoPlay) ws.play();
		setDuration(ws.getDuration());
		setIsReady(true);
	};

	const handlePlay = () => {
		setIsPlaying(true);
		onPlay?.();
	};

	const handlePause = () => {
		setIsPlaying(false);
		onPause?.();
	};

	const handleFinish = (_ws: WaveSurfer) => {
		setIsPlaying(false);
		onFinish?.();
	};

	const lastTimeUpdateRef = React.useRef(0);
	const handleTimeupdate = (ws: WaveSurfer) => {
		const t = ws.getCurrentTime();
		const now = Date.now();
		if (now - lastTimeUpdateRef.current > 250) {
			setCurrentTime(t);
			lastTimeUpdateRef.current = now;
		}
		onTimeUpdate?.(t, ws.getDuration());
	};

	const handleSeeking = (ws: WaveSurfer) => {
		setCurrentTime(ws.getCurrentTime());
	};

	const handleDestroy = () => {
		wavesurferRef.current = null;
		setIsReady(false);
		setIsPlaying(false);
		setCurrentTime(0);
		setDuration(0);
	};

	return (
		<div
			className={cn(
				"flex w-full items-center justify-center rounded-m border-transparent bg-transparent px-0",
				className,
			)}
		>
			<div className="flex w-full flex-row-reverse content-center items-center justify-center gap-4 border-0 px-12 py-4">
				<div className="flex items-center gap-1">
					<span className="w-fit shrink-0 text-right text-[13px] text-foreground tabular-nums">
						{formatTime(duration - currentTime)}
					</span>
				</div>
				<div className="relative w-full overflow-hidden rounded-sm">
					{!isReady && (
						<div
							className="absolute inset-0 z-10 flex items-center justify-center bg-transparent backdrop-blur-[2px]"
							style={{ height: waveHeight ?? 64 }}
						>
							<Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
						</div>
					)}
					<WavesurferPlayer
						url={src}
						waveColor={waveColor}
						progressColor={progressColor}
						height={waveHeight}
						barWidth={barWidth}
						barGap={barGap}
						barRadius={barRadius}
						minPxPerSec={minPxPerSec}
						dragToSeek
						onReady={handleReady}
						onPlay={handlePlay}
						onPause={handlePause}
						onFinish={handleFinish}
						onTimeupdate={handleTimeupdate}
						onSeeking={handleSeeking}
						onDestroy={handleDestroy}
					/>
				</div>

				<div className="flex items-center justify-between gap-3 rounded-m">
					<Button
						size="icon"
						variant="link"
						className="h-fit w-fit cursor-pointer rounded-m p-1 text-foreground"
						disabled={!isReady}
						onClick={togglePlay}
						aria-label={isPlaying ? "Pause" : "Play"}
					>
						{isPlaying ? <Pause size={17} /> : <Play size={17} />}
					</Button>
				</div>
			</div>
		</div>
	);
}

export default WavePlayer;
