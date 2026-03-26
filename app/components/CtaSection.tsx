"use client"
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const CtaSection = () => {
    return (
        <section className="py-20 px-6 bg-[#28708A]">
            <div className="mx-auto container">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5 }}
                    className="max-w-2xl mx-auto text-center"
                >
                    <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-4">
                        Que tal dar o primeiro passo
                        <br className="hidden sm:block" />
                         para um sorriso mais saudável?
                    </h2>
                    <p className="font-body text-[15px] text-neutral-200/75 mb-8 max-w-md mx-auto leading-relaxed">
                        Agende uma avaliação sem compromisso. Vamos conversar sobre suas
                        necessidades e montar o melhor plano para você.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <a
                            href="#contato"
                            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-white font-body font-semibold text-sm hover:brightness-105 transition-all duration-200 shadow-lg"
                        >
                            Agendar avaliação gratuita
                            <ArrowRight className="w-4 h-4" />
                        </a>
                        <a
                            href="https://wa.me/5511999998888"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg border border-neutral-200/30 text-white font-body font-medium text-sm hover:bg-primary-foreground/5 transition-all duration-200"
                        >
                            Chamar no WhatsApp
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CtaSection;