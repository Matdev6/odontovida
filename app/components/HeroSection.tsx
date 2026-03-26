"use client";
import { ArrowRight, Star, Shield, Clock, StarHalf, Pin } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const HeroSection = () => {
    return (
        <section id="01" className="relative min-h-screen flex items-center overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0">
                <Image
                    src={"/hero.jpg"}
                    alt="Interior do consultório Odonto Vida"
                    width={1920}
                    height={1080}
                    className="w-full h-full object-cover"
                />

                {/* Overlay igual da imagem */}
                <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/50 to-black-10" />
            </div>

            <div className="relative z-10 w-11/12 md:w-4/5 mx-auto px-6 lg:px-12 py-32">
                <div className="max-w-xl">

                    {/* Avaliação */}
                    <motion.div
                        initial={{ x: -200, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="flex -space-x-0.5">
                                {[...Array(5)].map((_, i) => i == 4 ?
                                    <StarHalf key={i} className="w-4 h-4 fill-primary text-primary" />
                                    :
                                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                                )}
                            </div>
                            <span className="text-xs text-white/70">
                                Avaliação 4.7 · +200 avaliações no Google
                            </span>
                        </div>
                    </motion.div>

                    {/* Título */}
                    <motion.h1
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] text-white mb-5"
                    >
                        Seu sorriso em
                        <br />
                        boas mãos.
                    </motion.h1>

                    {/* Texto */}
                    <motion.p
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-base sm:text-lg text-white/80 leading-relaxed mb-8 max-w-md"
                    >
                        Cuidamos da sua saúde bucal com atenção individualizada, tecnologia
                        atualizada e o respeito que você merece. Da prevenção à reabilitação.
                    </motion.p>

                    {/* Botões */}
                    <motion.div

                        className="flex flex-col sm:flex-row gap-3 mb-12"
                    >
                        <a
                            href="#contato"
                            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#45A182] text-white font-semibold text-sm hover:bg-green-600 transition-all shadow-lg"
                        >
                            Agendar minha consulta
                            <ArrowRight className="w-4 h-4" />
                        </a>

                        <a
                            href="https://wa.me/5511999998888"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg border border-white/20 text-white text-sm hover:bg-white/10 transition-all"
                        >
                            Falar pelo WhatsApp
                        </a>
                    </motion.div>

                    {/* Infos */}
                    <motion.div

                        className="flex flex-wrap gap-6"
                    >
                        {[
                            { icon: Shield, text: "CRO-MG 12345" },
                            { icon: Clock, text: "15+ anos de experiência" },
                            { icon: Pin, text: "Belo Horizonte - MG" },
                        ].map((item) => (
                            <div key={item.text} className="flex items-center gap-2">
                                <item.icon className="w-4 h-4 text-primary" />
                                <span className="text-xs text-white/60">{item.text}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;