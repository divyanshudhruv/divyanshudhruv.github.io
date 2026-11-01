import { HoverExpand } from "@homepage/ui/skiper-ui/hover-expand";
import { Column, Flex } from "@once-ui-system/core";
import { ProjectsBlock } from "@/components/projects-block";
import { ActionRow } from "@/components/section-ui/action-row";
import {
	SectionHeading,
	SectionRoot,
	SectionText,
} from "@/components/section-ui/section-heading";
import { projectsData } from "@/content/projects";
import { socials } from "@/content/socials";

/** First few projects, at gallery resolution (the list uses `size=96`). */
const galleryImages = projectsData.slice(0, 8).flatMap((project) => {
	const src = project.imageUrl;
	if (!src) {
		return [];
	}
	return [
		{
			src: src.replace(/size=\d+/, "size=512"),
			alt: project.title,
			code: project.title,
		},
	];
});

export default function ProjectsSection({ id }: { id: string }) {
	return (
		<SectionRoot id={id}>
			<SectionHeading before="Featured" highlight="projects." />
			<SectionText>
				Some of my favourite projects that I've worked on:
			</SectionText>
			<Column fillWidth marginTop={1}>
				<ProjectsBlock projects={projectsData} />
			</Column>
			<Flex fillWidth marginTop={1}>
				<HoverExpand images={galleryImages} />
			</Flex>
			<ActionRow
				buttons={[
					{
						text: "View more",
						boxColor: "bg-rose-500",
						pattern: "linkedin",
						href: socials.linkedin,
					},
					{
						text: "View on Github",
						boxColor: "bg-indigo-500",
						pattern: "arrow",
						href: socials.github,
					},
				]}
			/>
		</SectionRoot>
	);
}