"use client"
import { motion } from "framer-motion";
import { Calendar, HandCoins, Heart, LucideIcon, MapPin, Phone } from "lucide-react";
import Image from "next/image";

type CardDataType = {
    data: string;
    text: string
}

export default function About() {

    const cardData: CardDataType[] = [
        { data: "3.200+", text: "Pacientes atendidos" },
        { data: "13", text: "Anos de atuação" },
        { data: "97%", text: "Satisfação" },
    ]

    return (
        <section
            id="02"
            className="min-h-screen w-full bg-white pt-16 md:pt-24 flex items-center justify-center"
        >
            <div className="w-11/12 md:w-3/4 flex flex-col lg:flex-row gap-12">

                {/* IMAGEM */}
                <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="w-full lg:w-2/5 aspect-4/5 relative">
                    <Image
                        src="/ricardo.png"
                        alt="Foto de uma dentista"
                        fill
                        className="rounded-2xl object-cover"
                    />

                    {/* Overlay */}
                    <div className="absolute bottom-6 left-6 right-6 bg-white/70 backdrop-blur-md rounded-xl p-5 border border-neutral-200 shadow-sm">
                        <p className="font-semibold text-neutral-800">
                            Dr. Ricardo Castro
                        </p>
                        <p className="text-sm text-neutral-500">
                            Cirurgião-Dentista · CRO-MG 12345
                        </p>
                        <p className="text-sm text-primary mt-1 font-medium">
                            Especialista em Ortodontia
                        </p>
                    </div>
                </motion.div>

                {/* CONTEÚDO */}
                <motion.div
                    initial={{ x: 100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="w-full lg:w-3/5 flex flex-col gap-8 py-12">

                    <div className="flex flex-col">
                        <h3 className="text-4xl lg:text-5xl font-semibold text-neutral-800 leading-tight">
                            Sobre a Odonto <span className="text-primary">Vida</span>
                        </h3>
                        <div className="hidden md:flex w-36 h-1 bg-primary/70 rounded-2xl" />
                    </div>

                    <div className="flex flex-col gap-4">
                        <p className="text-neutral-600 text-lg leading-relaxed">
                            A Odonto Vida é uma clínica odontológica que oferece atendimento
                            humanizado, sempre priorizando o conforto, a confiança e a saúde
                            bucal de cada paciente em todas as etapas do cuidado.
                        </p>

                        <p className="text-neutral-600 text-lg leading-relaxed">
                            Com uma equipe de profissionais qualificados e o apoio de tecnologia
                            moderna, a clínica proporciona tratamentos seguros, eficazes e
                            resultados que valorizam a estética e o bem-estar do seu sorriso.
                        </p>

                        <div className="flex items-center gap-2 mt-2">
                            <MapPin className="text-primary" size={22} />
                            <p className="text-neutral-600  leading-relaxed">
                                Localizada na <strong>Rua Mario de Melo, 80 - Alípio de Melo, Belo Horizonte - MG</strong>
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <Calendar className="text-primary" size={22} />
                            <p className="text-neutral-600  leading-relaxed">
                                De <strong>segunda a sexta</strong> das 08:00 as 17:00
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <Phone className="text-primary" size={22} />
                            <p className="text-neutral-600  leading-relaxed">
                                +55 31 3471-2145
                            </p>
                        </div>

                    </div>

                    {/* CARDS */}
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                        {cardData.map((card, i) =>
                            <div key={i} className="rounded-2xl bg-neutral-100 shadow-md flex flex-col items-center justify-center p-6 hover:shadow-lg transition">
                                <p className="text-2xl md:text-3xl text-primary font-bold">{card.data}</p>
                                <p className="text-sm text-neutral-700 mt-1">{card.text}</p>
                            </div>
                        )}
                    </div>

                </motion.div>

            </div>
        </section>
    );
}