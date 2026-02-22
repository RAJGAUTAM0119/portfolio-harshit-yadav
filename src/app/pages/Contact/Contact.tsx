"use client";

import React, { useState } from "react";
import { HiEnvelope, HiMapPin } from "react-icons/hi2";

export const Contact = () => {
	const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
		"idle",
	);

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setStatus("sending");
		// Use Formspree or your API; for now simulate success
		await new Promise((r) => setTimeout(r, 800));
		setStatus("sent");
	};

	return (
		<section
			id="contact"
			className="min-h-[80vh] py-12 sm:py-16 md:py-20 flex flex-col"
		>
			<h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-500 dark:text-gray-400 tracking-wide mb-2">
				Contact
			</h2>
			<p className="text-lg sm:text-xl text-foreground mb-8 sm:mb-10 max-w-2xl">
				Have a project in mind? Drop a message and I&apos;ll get back soon.
			</p>

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 w-full max-w-4xl">
				{/* Contact info */}
				<div className="flex flex-col gap-4 sm:gap-6">
					<a
						href="mailto:harshityadav1122334455@gmail.com"
						className="flex items-center gap-3 text-foreground hover:text-[#c9f31d] transition-colors min-w-0"
					>
						<span className="p-2 rounded-lg bg-[#c9f31d]/15 border border-[#c9f31d]/30 shrink-0">
							<HiEnvelope className="w-5 h-5 sm:w-6 sm:h-6" />
						</span>
						<span className="text-base sm:text-lg min-w-0 break-all">
							harshityadav1122334455@gmail.com
						</span>
					</a>
					<div className="flex items-center gap-3 text-foreground">
						<span className="p-2 rounded-lg bg-[#c9f31d]/15 border border-[#c9f31d]/30">
							<HiMapPin className="w-5 h-5 sm:w-6 sm:h-6" />
						</span>
						<span className="text-base sm:text-lg">India</span>
					</div>
				</div>

				{/* Form */}
				<form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
					<div className="flex flex-col sm:flex-row gap-4 sm:gap-4">
						<label className="flex-1 flex flex-col gap-1.5">
							<span className="text-sm font-medium text-foreground">Name</span>
							<input
								type="text"
								name="name"
								required
								placeholder="Your name"
								className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900/80 text-foreground placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#c9f31d]/50 focus:border-[#c9f31d] transition-colors"
							/>
						</label>
						<label className="flex-1 flex flex-col gap-1.5">
							<span className="text-sm font-medium text-foreground">Email</span>
							<input
								type="email"
								name="email"
								required
								placeholder="you@example.com"
								className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900/80 text-foreground placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#c9f31d]/50 focus:border-[#c9f31d] transition-colors"
							/>
						</label>
					</div>
					<label className="flex flex-col gap-1.5">
						<span className="text-sm font-medium text-foreground">Message</span>
						<textarea
							name="message"
							required
							rows={4}
							placeholder="Tell me about your project..."
							className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900/80 text-foreground placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#c9f31d]/50 focus:border-[#c9f31d] transition-colors resize-y min-h-[120px]"
						/>
					</label>
					<button
						type="submit"
						disabled={status === "sending"}
						className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#c9f31d] hover:bg-[#b8e018] text-black font-bold text-base transition-all hover:shadow-lg hover:shadow-[#c9f31d]/30 disabled:opacity-70 disabled:cursor-not-allowed"
					>
						{status === "sending"
							? "Sending..."
							: status === "sent"
								? "Message sent!"
								: "Send message"}
					</button>
					{status === "error" && (
						<p className="text-sm text-red-500">
							Something went wrong. Try emailing directly.
						</p>
					)}
				</form>
			</div>
		</section>
	);
};
