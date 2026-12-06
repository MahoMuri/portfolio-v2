"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

/**
 * The contact section has no backend to post to, so the primary action copies
 * the address instead. Only rendered when `profile.email` is set.
 */
export function CopyEmailButton() {
	const [copied, setCopied] = useState(false);
	const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		return () => {
			if (timeoutRef.current) clearTimeout(timeoutRef.current);
		};
	}, []);

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(profile.email);
			setCopied(true);
			if (timeoutRef.current) clearTimeout(timeoutRef.current);
			timeoutRef.current = setTimeout(() => setCopied(false), 2400);
		} catch {
			// Clipboard access can be blocked by permissions or an insecure
			// origin. Fall back to opening the visitor's mail client.
			window.location.href = `mailto:${profile.email}`;
		}
	}

	return (
		<Button type="button" onClick={copyEmail} className="h-11 sm:h-9">
			{copied ? <Check aria-hidden /> : <Copy aria-hidden />}
			{copied ? "Email copied" : "Copy email"}
			<span className="sr-only">({profile.email})</span>
			<span aria-live="polite" className="sr-only">
				{copied ? "Email address copied to clipboard" : ""}
			</span>
		</Button>
	);
}
