import About from "./components/About";
import Contact from "./components/Contact";
import CtaSection from "./components/CtaSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Reports from "./components/Reports";
import Service from "./components/Services";

export default function Home() {
	return (
		<div className="min-h-screen">

			<Header />
			<HeroSection />
			<About />
			<Service />
			<Reports />
			<CtaSection />
			<Contact />
			<Footer />

		</div>
	);
};

