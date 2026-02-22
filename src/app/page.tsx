import Nav from "./components/nav/Nav";
import Footer from "./components/footer/Footer";
import { About } from "./pages/About/About";
import { Contact } from "./pages/Contact/Contact";
import { Home } from "./pages/Home/Home";
import { Projects } from "./pages/Projects/Projects";

export default function Page() {
	return (
		<div className="flex flex-col min-h-screen w-full overflow-x-hidden">
			<header className="top-0 z-50 w-full">
				<Nav />
			</header>

			{/* pt-16 clears the fixed nav (~64px); gap-6 = spacing between sections only */}
			<main className="flex flex-col w-full min-w-0 gap-6 px-4 md:px-8 lg:px-12 pt-10 pb-6">
				<section id="home" className="w-full min-w-0 pt-20">
					<Home />
				</section>
				<section id="about" className="w-full min-w-0  pt-18">
					<About />
				</section>
				<section id="projects" className="w-full min-w-0 pt-18">
					<Projects />
				</section>
				<section id="contact" className="w-full min-w-0 pt-18">
					<Contact />
				</section>
			</main>
			<Footer />
		</div>
	);
}
