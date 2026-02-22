import React from "react";

export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="w-full border-t border-gray-200 dark:border-gray-700 bg-(--background)">
			<div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 py-6 sm:py-8">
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
