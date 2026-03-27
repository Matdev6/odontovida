"use client"

import { Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

type NavLinkType = {
    label: string,
    sectionId: string
}

export default function Header() {

    const [open, setOpen] = useState<boolean>(false)
    const [scrolled, setScrolled] = useState<boolean>(false)

    const navLinks: NavLinkType[] = [
        { label: "Inicio", sectionId: "01" },
        { label: "Sobre", sectionId: "02" },
        { label: "Serviço", sectionId: "03" },
        { label: "Relatos", sectionId: "04" },
        { label: "Contatos", sectionId: "05" }
    ]

    const scrollToSection = (sectionId: string) => {
        const section = document.getElementById(sectionId)

        section?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    }

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener("scroll", onScroll)

        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    return (
        <header
            className={`w-full h-20 left-0 z-50 flex items-center justify-center fixed top-0 transition-all duration-300
            ${scrolled
                    ? "bg-linear-to-b from-white/20 to-white/5 backdrop-blur-lg border-b border-white/20 shadow-md"
                    : "bg-transparent"
                }
        `}
        >
            <nav
                className={`w-3/4 h-full justify-between flex items-center transition-colors duration-300
                ${scrolled ? "text-neutral-800" : "text-white"}
            `}
            >
                <h2 className="text-3xl font-light">
                    Odonto <span className="text-primary">Vida</span>
                </h2>

                <ul className="hidden md:flex items-center gap-8 text-sm">
                    {navLinks.map((item) => (
                        <li key={item.sectionId}>
                            <a
                                className="cursor-pointer hover:opacity-70 transition"
                                onClick={() => scrollToSection(item.sectionId)}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <button className="hidden md:flex px-6 py-2.5 bg-primary/90 backdrop-blur-sm rounded-xl text-sm text-white font-medium hover:opacity-90 transition">
                    Agendar consulta
                </button>

                <button onClick={() => setOpen(prev => !prev)} className="flex md:hidden">
                    {open ?
                        <X />
                        :
                        <Menu />
                    }

                </button>
            </nav>
            <AnimatePresence>
                {open &&
                    <div onClick={() => setOpen(false)} className="h-screen w-full absolute top-0 left-0 bg-black/30 flex flex-row-reverse">
                        <motion.nav 
                            className="w-full h-max bg-white p-6 flex flex-col gap-4 mt-20"
                            initial={{ y: -150, opacity: 0 }}
                            exit={{ y: -150, opacity: 0 }}  
                            whileInView={{ y: 0, opacity: 1 }}  
                        >
                            <ul>
                                {navLinks.map((item) => (
                                    <li className="p-2" key={item.sectionId}>
                                        <a
                                            className="cursor-pointer hover:opacity-70 transition text-sm text-neutral-900"
                                            onClick={() => scrollToSection(item.sectionId)}
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>


                            <button className="px-6 py-2.5 bg-primary/90 backdrop-blur-sm rounded-xl text-sm text-white font-medium hover:opacity-90 transition">
                                Agendar consulta
                            </button>

                        </motion.nav>
                    </div>

                }
            </AnimatePresence>
        </header>
    )
}