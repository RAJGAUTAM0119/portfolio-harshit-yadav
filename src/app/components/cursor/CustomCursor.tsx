"use client";

import { useEffect, useRef, useState } from "react";

const CursorFollower = () => {
	const followerRef = useRef<HTMLDivElement>(null);
	const cursorPos = useRef({ x: 0, y: 0 });
	const followerPos = useRef({ x: 0, y: 0 });
	const animationFrame = useRef<number>(1);
	const [isVisible, setIsVisible] = useState(false);
	const [isHovering, setIsHovering] = useState(false);
	// Don't render cursor on small viewports so hamburger menu can receive clicks
	const [showCursor, setShowCursor] = useState(false);

	useEffect(() => {
		const updateShowCursor = () => {
			const isTouch = window.matchMedia("(pointer: coarse)").matches;
			const isWideEnough = window.matchMedia("(min-width: 768px)").matches;
			setShowCursor(!isTouch && isWideEnough);
		};
		updateShowCursor();
		const mq = window.matchMedia("(min-width: 768px)");
		mq.addEventListener("change", updateShowCursor);
		return () => mq.removeEventListener("change", updateShowCursor);
	}, []);

	useEffect(() => {
		if (!showCursor) return;
		// Only run cursor logic when cursor is shown
		if (window.matchMedia("(pointer: coarse)").matches) return;

		const handleMouseMove = (e: MouseEvent) => {
			cursorPos.current = { x: e.clientX, y: e.clientY };
			if (!isVisible) setIsVisible(true);
		};

		const handleMouseOver = (e: MouseEvent) => {
			const target = e.target as HTMLElement;
			if (target.closest("a") || target.closest("button")) {
				setIsHovering(true);
			}
		};

		const handleMouseOut = (e: MouseEvent) => {
			const target = e.target as HTMLElement;
			if (target.closest("a") || target.closest("button")) {
				setIsHovering(false);
			}
		};

		const handleMouseLeave = () => setIsVisible(false);
		const handleMouseEnter = () => setIsVisible(true);

		// Lerp animation — reads from refs so always fresh values
		const animate = () => {
			const lerp = 0.1; // 0.05 = floaty, 0.2 = snappy

			followerPos.current.x +=
				(cursorPos.current.x - followerPos.current.x) * lerp;
			followerPos.current.y +=
				(cursorPos.current.y - followerPos.current.y) * lerp;

			if (followerRef.current) {
				followerRef.current.style.transform = `translate(${followerPos.current.x}px, ${followerPos.current.y}px)`;
			}

			animationFrame.current = requestAnimationFrame(animate);
		};

		window.addEventListener("mousemove", handleMouseMove);
		window.addEventListener("mouseover", handleMouseOver);
		window.addEventListener("mouseout", handleMouseOut);
		document.documentElement.addEventListener("mouseleave", handleMouseLeave);
		document.documentElement.addEventListener("mouseenter", handleMouseEnter);

		animationFrame.current = requestAnimationFrame(animate);

		return () => {
			window.removeEventListener("mousemove", handleMouseMove);
			window.removeEventListener("mouseover", handleMouseOver);
			window.removeEventListener("mouseout", handleMouseOut);
			document.documentElement.removeEventListener(
				"mouseleave",
				handleMouseLeave,
			);
			document.documentElement.removeEventListener(
				"mouseenter",
				handleMouseEnter,
			);
			if (animationFrame.current) cancelAnimationFrame(animationFrame.current);
		};
	}, [isVisible, showCursor]);

	// Don't render the cursor div at all on small viewports — ensures hamburger gets clicks
	if (!showCursor) return null;

	return (
		<div
			ref={followerRef}
			className={`
        fixed top-0 left-0 z-[9999] pointer-events-none
        -translate-x-1/2 -translate-y-1/2
        rounded-full border border-[#c9f31d]
        transition-[width,height,opacity,background-color] duration-300 ease-out
        ${isVisible ? "opacity-100" : "opacity-0"}
        ${isHovering ? "w-12 h-12 bg-[#c9f31d]/15" : "w-8 h-8 bg-transparent"}
      `}
		/>
	);
};

export default CursorFollower;
