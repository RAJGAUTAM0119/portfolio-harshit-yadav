"use client";

import { useState, useEffect } from "react";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";

const linkItems = [
	{ href: "#home", link: "Home" },
	{ href: "#about", link: "About" },
	{ href: "#projects", link: "Projects" },
	{ href: "#contact", link: "Contact" },
];

const Nav = () => {
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		// Prevent body scroll when menu is open
		if (isOpen) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "unset";
		}

		return () => {
			document.body.style.overflow = "unset";
		};
	}, [isOpen]);

	const handleScroll = (e: React.MouseEvent, href: string) => {
		e.preventDefault();
		const id = href.replace("#", "");
		const section = document.getElementById(id);
		// Close menu first and restore body scroll so scrollIntoView can run
		setIsOpen(false);
		document.body.style.overflow = "unset";
		if (section) {
			// Defer scroll to next frame so overflow is restored before scrolling
			requestAnimationFrame(() => {
				section.scrollIntoView({ behavior: "smooth", block: "start" });
			});
		}
	};

	return (
		<nav className="w-[100dvw] bg-[var(--background)]/95 z-[10000] fixed top-0 left-0 right-0 backdrop-blur-2xl border-b border-gray-200/50 dark:border-gray-700/50">
			{/* Top Bar */}
			<div className="flex justify-between items-center px-4 sm:px-6 md:px-10 lg:px-20 py-4">
				{/* Logo */}
				<div className="text-xl sm:text-2xl font-semibold text-[var(--foreground)]">
					Harshit Yadav
				</div>

				{/* Desktop Links */}
				<ul className="hidden md:flex gap-5 lg:gap-8">
					{linkItems.map((data, index) => (
						<li
							key={index}
							className="relative hover:text-[#c9f31d] after:absolute cursor-pointer 
                after:content-[''] after:w-0 hover:after:w-full after:h-0.5 
                after:bottom-0 after:bg-[#c9f31d] after:transition-all 
                after:duration-300 after:left-1/2 after:-translate-x-1/2"
						>
							<a
								href={data.href}
								onClick={(e) => handleScroll(e, data.href)}
								className="px-2 py-3 text-sm lg:text-base"
							>
								{data.link}
							</a>
						</li>
					))}
				</ul>

				{/* Hamburger - type=button, touch-manipulation removes 300ms delay on mobile */}
				<button
					type="button"
					className="md:hidden min-w-[48px] min-h-[48px] flex items-center justify-center text-2xl sm:text-3xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#c9f31d] rounded-lg text-[var(--foreground)] touch-manipulation"
					onClick={() => setIsOpen((prev) => !prev)}
					aria-label={isOpen ? "Close menu" : "Open menu"}
					aria-expanded={isOpen}
				>
					{isOpen ? <RxCross2 /> : <RxHamburgerMenu />}
				</button>
			</div>

			{/* Mobile Dropdown - solid background and visible when open */}
			<div
				className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
					isOpen
						? "max-h-96 opacity-100"
						: "max-h-0 opacity-0 pointer-events-none"
				}`}
			>
				<div className="bg-[var(--background)] border-t border-gray-200/50 dark:border-gray-700/50">
					<ul className="flex flex-col px-4 sm:px-6 pb-4 gap-1">
						{linkItems.map((data, index) => (
							<li key={index}>
								<a
									href={data.href}
									onClick={(e) => handleScroll(e, data.href)}
									className="block px-3 py-3 text-base rounded-md hover:text-[#c9f31d] hover:bg-[#c9f31d]/10 transition-colors duration-200 text-[var(--foreground)]"
								>
									{data.link}
								</a>
							</li>
						))}
					</ul>
				</div>
			</div>
		</nav>
	);
};

export default Nav;
