"use client"
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
    {
        name: "Carla Mendes",
        initials: "CM",
        treatment: "Clareamento",
        text: "Eu tinha receio do resultado ficar artificial, mas a Dra. Ana foi super transparente sobre o que esperar. Ficou natural e estou muito feliz com meu sorriso.",
        rating: 5,
    },
    {
        name: "Roberto Almeida",
        initials: "RA",
        treatment: "Implante",
        text: "Procurei várias clínicas antes de decidir. O que me convenceu foi a consulta inicial — ela explicou tudo com calma, mostrou a tomografia e tirou cada dúvida. O resultado ficou excelente.",
        rating: 5,
    },
    {
        name: "Patrícia Souza",
        initials: "PS",
        treatment: "Odontopediatria",
        text: "Minha filha de 6 anos tinha pavor de dentista. Depois de duas visitas aqui, ela já pede pra voltar. O jeito que tratam as crianças faz toda diferença.",
        rating: 5,
    },
];

const TestimonialsSection = () => {
    return (
        <section id="04" className="py-24 px-4 bg-white">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5 }}
                    className="max-w-lg mb-14"
                >
                    <p className="text-xs font-body font-semibold text-primary tracking-widest uppercase mb-3">
                        Depoimentos
                    </p>
                    <h2 className="text-3xl lg:text-4xl font-heading font-bold text-neutral-900 leading-tight">
                        Quem já veio, recomenda
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.4, delay: index * 0.08 }}
                            className="bg-white shadow-md rounded-xl p-8 border border-neutral-200 flex flex-col"
                        >
                            <div className="flex gap-0.5 mb-4">
                                {Array.from({ length: t.rating }).map((_, i) => (
                                    <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
                                ))}
                            </div>

                            <p className="font-body text-[13px] text-neutral-700 leading-[1.7] mb-6 flex-1">
                                "{t.text}"
                            </p>

                            <div className="flex items-center gap-3 pt-4 border-t border-neutral-300">
                                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                                    <span className="font-heading font-bold text-xs text-primary">{t.initials}</span>
                                </div>
                                <div>
                                    <p className="font-body font-semibold text-[13px] text-neutral-900">{t.name}</p>
                                    <p className="font-body text-[11px] text-neutral-700">{t.treatment}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;