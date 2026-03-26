"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type ServiceType = {
    title: string;
    description: string;
    image: string;
};

export default function Service() {
    const services: ServiceType[] = [
        {
            title: "Clareamento Dental",
            description:
                "Recupere a cor natural dos seus dentes com segurança e resultados visíveis.",
            image: "/clareamento2.jpg",
        },
        {
            title: "Implantes Dentários",
            description:
                "Substitua dentes perdidos com conforto e aparência totalmente natural.",
            image: "/implante.jpg",
        },
        {
            title: "Ortodontia",
            description:
                "Alinhe seu sorriso com aparelhos modernos e discretos.",
            image: "/aparelho.jpg",
        },
        {
            title: "Limpeza e Prevenção",
            description:
                "Mantenha sua saúde bucal em dia com acompanhamento profissional.",
            image: "/limpeza.jpg",
        },
        {
            title: "Restauração",
            description:
                "Recupere dentes danificados com técnicas modernas e duradouras.",
            image: "/restaraução.jpg",
        },
        {
            title: "Aparelho Invisalign",
            description:
                "Atendimento rápido para dor e emergências dentárias.",
            image: "/invisalign2.jpg",
        },
    ];

    return (
        <section id="03" className="w-full bg-neutral-100 py-28 flex justify-center">
            <div className="w-11/12 md:w-4/5 mx-auto flex flex-col gap-16">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center space-y-4"
                >
                    <h2 className="text-5xl font-semibold tracking-tight bg-linear-to-r from-neutral-800 to-primary bg-clip-text text-transparent">
                        Tratamentos que oferecemos
                    </h2>

                    <p className="text-lg max-w-2xl mx-auto text-neutral-600 leading-relaxed">
                        Do check-up de rotina aos procedimentos mais avançados,
                        cada detalhe é pensado para oferecer segurança, conforto e excelência.
                    </p>
                </motion.div>

                {/* Grid */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        visible: {
                            transition: { staggerChildren: 0.1 },
                        },
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={{
                                hidden: { opacity: 0, y: 40 },
                                visible: { opacity: 1, y: 0 },
                            }}
                            transition={{ duration: 0.5 }}
                            className="group relative rounded-2xl overflow-hidden border border-neutral-200 bg-white shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
                        >
                            {/* Imagem */}
                            <div className="relative w-full h-60 overflow-hidden">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Overlay premium */}
                                <div className="absolute inset-0 bg-linear-to-t from-black/40 via-black/10 to-transparent opacity-80 group-hover:opacity-60 transition" />
                            </div>

                            {/* Conteúdo */}
                            <div className="p-6 flex flex-col">
                                <h3 className="text-xl font-semibold text-primary mb-2">
                                    {service.title}
                                </h3>

                                <p className="text-neutral-600 text-sm leading-relaxed">
                                    {service.description}
                                </p>

                                {/* Linha animada */}
                                <div className="mt-4 h-0.5 w-0 bg-primary group-hover:w-full transition-all duration-500" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}