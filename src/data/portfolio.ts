// Every piece of copy on the home page lives here — no component needs editing.
//
// Placeholders to review before you ship:
//   profile.email    left blank on purpose. The "Copy email" button only renders
//                    once you add your address.
//   projects[2-4]    drafted examples. Replace them with your own work, and add
//                    a `href` to turn the whole card into a link.
//   about.facts[]    add an `href` to a fact's value to turn it into a link.
//   socials[].href   verify the handle is yours.

import type { IconType } from "react-icons";
import {
	BiLogoJavascript,
	BiLogoNodejs,
	BiLogoReact,
	BiLogoTailwindCss,
	BiLogoTypescript,
} from "react-icons/bi";

import { SiNextdotjs, SiPrisma, SiSupabase } from "react-icons/si";

export interface Profile {
	name: string;
	/** Rotated one at a time in the hero. */
	roles: string[];
	location: string;
	bio: string;
	resumeHref: string;
	/** Leave empty to hide the email button in the contact section. */
	email: string;
}

export const profile: Profile = {
	name: "Paolo Santos",
	roles: ["web developer", "musician", "streamer", "gamer"],
	location: "Philippines",
	bio: "Full-stack TypeScript developer based in the Philippines. I build fast, accessible interfaces with Next.js, React, Prisma, and Supabase — and I sweat the details, from database schemas to the last frame of an animation.",
	resumeHref: "/Resume-Paolo.pdf",
	email: "paolosantos117@gmail.com",
};

export interface AboutFact {
	label: string;
	value: string;
	/**
	 * External URL. When set, the fact value renders as a link that opens in a
	 * new tab; leave unset to keep it plain text.
	 */
	href?: string;
}

export interface About {
	/** Larger intro line, rendered as the section lead. */
	intro: string;
	/** Supporting copy, one entry per paragraph. */
	paragraphs: string[];
	/** Quick facts, rendered as a definition list beside the copy. */
	facts: AboutFact[];
}

export const about: About = {
	intro: "Hi, I'm Paolo — a front-end developer at Samsung Electronics Philippines and open-source maintainer based in Angono, Philippines, where I help grow the OSSPH developer community.",
	paragraphs: [
		"I build full-stack TypeScript apps with Next.js, React, Prisma, and Supabase, and I get a kick out of optimizing everything I touch — from database schemas down to PC hardware.",
		"Away from it, you'll usually find me experimenting with game mods or unwinding in games like League of Legends, Valorant, Warframe and Minecraft.",
	],
	facts: [
		{ label: "Based in", value: "Angono, Philippines" },
		{ label: "Focus", value: "Full-stack TypeScript" },
		{ label: "Community", value: "OSSPH", href: "https://www.ossph.org/" },
		{
			label: "Off the clock",
			value: "LoL · Valorant · Minecraft · Warframe",
		},
	],
};

export interface Skill {
	name: string;
	/** Mono descriptor shown under the name. */
	note: string;
	/**
	 * Brand colour class, backed by the --ts/--js/--react/--tailwind/--nodejs
	 * tokens in globals.css. Those values are tuned for the dark theme; on a
	 * light background the lighter three read faintly, which is acceptable
	 * because every mark sits next to a visible text label.
	 */
	colorClass: string;
	Icon: IconType;
}

export const skills: Skill[] = [
	{
		name: "TypeScript",
		note: "typed components",
		colorClass: "text-ts",
		Icon: BiLogoTypescript,
	},
	{
		name: "Next.js",
		note: "server-first React",
		colorClass: "text-white",
		Icon: SiNextdotjs,
	},
	{
		name: "Prisma",
		note: "type-safe ORM",
		colorClass: "text-white",
		Icon: SiPrisma,
	},
	{
		name: "Supabase",
		note: "PostgreSQL backend",
		colorClass: "text-supabase",
		Icon: SiSupabase,
	},
	{
		name: "React",
		note: "component architecture",
		colorClass: "text-react",
		Icon: BiLogoReact,
	},
	{
		name: "Tailwind CSS",
		note: "design systems",
		colorClass: "text-tailwind",
		Icon: BiLogoTailwindCss,
	},
	{
		name: "Node.js",
		note: "build tooling",
		colorClass: "text-nodejs",
		Icon: BiLogoNodejs,
	},
	{
		name: "JavaScript",
		note: "the runtime",
		colorClass: "text-js",
		Icon: BiLogoJavascript,
	},
];

export interface CareerEntry {
	period: string;
	role: string;
	/** Employer, rendered under the role. Keep the `at` out of `role`. */
	company: string;
	summary: string;
	stack: string[];
}

export const career: CareerEntry[] = [
	{
		period: "2023 — present",
		role: "Front End Engineer",
		company: "Samsung Eletronics Corporation Philippines",
		summary:
			"Building and maintaining production interfaces in TypeScript, React and Tailwind CSS — component systems, responsive layouts, and the accessibility details that usually get skipped.",
		stack: ["TypeScript", "React", "Tailwind CSS"],
	},
];

export interface Project {
	title: string;
	year: string;
	summary: string;
	stack: string[];
	/** TODO(real content): add a URL to make the whole card a link. */
	href?: string;
}

export const projects: Project[] = [
	{
		title: "Portfolio v2",
		year: "2025",
		summary:
			"This site: a server-first App Router rebuild with a token-driven design system and one orchestrated page-load animation instead of five.",
		stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
		href: "https://github.com/MahoMuri/portfolio-v2",
	},
	{
		title: "Curator",
		year: "2019",
		summary:
			"A discord bot that creates temporary and customizable Voice and Text channels that delete themselves when no longer in use for a clean and fresh looking server.",
		stack: ["TypeScript", "MongoDB", "Discord.js"],
		href: "https://top.gg/bot/816152179101663312",
	},
	{
		title: "create-bot-ts",
		year: "2022",
		summary:
			"Scaffold a modern, type-driven Discord.js bot with the folder structure that I'm confortable with.",
		stack: ["Node.js"],
		href: "https://www.npmjs.com/package/create-bot-ts",
	},
];

export interface Social {
	label: string;
	href: string;
}

export const socials: Social[] = [
	{ label: "GitHub", href: "https://github.com/MahoMuri" },
];
