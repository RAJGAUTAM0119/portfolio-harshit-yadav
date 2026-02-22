import React from "react";

export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="w-full border-t border-gray-200 dark:border-gray-700 bg-(--background)">
			<div className="flex flex-col sm:flex-row justify-between items-center gap-3 px-4 md:px-8 lg:px-12 py-4">
				<p className="text-sm sm:text-base text-(--foreground) font-medium">
					© {year} Harshit Yadav
				</p>
				<div className="flex gap-6">
					<a
						href="#home"
						className="text-sm text-gray-500 hover:text-[#c9f31d] transition-colors"
					>
						Back to top
					</a>
					<a
						href="#contact"
						className="text-sm text-gray-500 hover:text-[#c9f31d] transition-colors"
					>
						Contact
					</a>
				</div>
			</div>
		</footer>
	);
}
