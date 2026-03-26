"use client"
import { Phone, MapPin, Clock, Mail, LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

type ContatosType = {
    icon: LucideIcon,
    label: string,
    sub: string,
    href?: string
}

export default function Contact() {

    const contatos: ContatosType[] = [
        { icon: Phone, label: "(11) 99999-8888", sub: "WhatsApp · atendimento rápido", href: "https://wa.me/5511999998888" },
        { icon: Mail, label: "contato@odontovida.com.br", sub: "Resposta em até 24h", href: "mailto:contato@odontovida.com.br" },
        { icon: MapPin, label: "Rua Mario de Melo, 80 – Alipio de Melo", sub: "Minas Gerias, MG" },
        { icon: Clock, label: "Seg a Sex: 8h às 18h", sub: "Sábado: 8h às 12h" }
    ]

    return (
        <section id="contato" className="py-24 px-4 bg-white flex items-center justify-center">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.5 }}
                        className="space-y-8"
                    >
                        <div>
                            <p className="text-xs font-body font-semibold text-primary tracking-widest uppercase mb-3">
                                Contato
                            </p>
                            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-neutral-900 leading-tight">
                                Fale com a gente
                            </h2>
                            <p className="mt-3 text-[15px] font-body text-neutral-700 leading-relaxed">
                                Agende sua consulta ou tire dúvidas. Respondemos rápido.
                            </p>
                        </div>

                        <div className="space-y-5">
                            {contatos.map((item) => (
                                <div key={item.label} className="flex items-start gap-3.5">
                                    <div className="w-9 h-9 rounded-lg bg-primary/8 flex items-center justify-center shrink-0 mt-0.5">
                                        <item.icon className="w-4 h-4 text-primary" />
                                    </div>
                                    <div>
                                        {item.href ? (
                                            <a href={item.href} target="_blank" rel="noopener noreferrer" className="font-body text-sm font-medium text-neutral-800 hover:text-primary transition-colors">
                                                {item.label}
                                            </a>
                                        ) : (
                                            <p className="font-body text-sm font-medium text-neutral-800">{item.label}</p>
                                        )}
                                        <p className="font-body text-xs text-neutral-600 mt-0.5">{item.sub}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Map placeholder */}
                        <div className="rounded-xl overflow-hidden border border-neutral-200 h-60">

                            <iframe
                                title="Localização Odonto Vida"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d234.47296128559782!2d-44.004280295482836!3d-19.900481588468683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa696b9c401c137%3A0x315eda969e2b30a6!2sR.%20Mario%20de%20Melo%2C%2080%20-%20Al%C3%ADpio%20de%20Melo%2C%20Belo%20Horizonte%20-%20MG%2C%2030830-370!5e0!3m2!1spt-BR!2sbr!4v1774535941548!5m2!1spt-BR!2sbr"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="transition-all duration-500"
                            />
                        </div>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-white rounded-xl border shadow-lg border-neutral-200 p-7 space-y-4 h-fit"
                    >
                        <div>
                            <h3 className="font-heading font-bold text-lg text-neutral-900 mb-1">Agende sua consulta</h3>
                            <p className="font-body text-xs text-muted-foreground">Preencha os dados e entraremos em contato.</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="font-body text-xs font-medium text-neutral-700 mb-1.5 block">Nome</label>
                                <input
                                    type="text"
                                    placeholder="Seu nome completo"
                                    className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-neutral-100 font-body text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all"
                                />
                            </div>
                            <div>
                                <label className="font-body text-xs font-medium text-neutral-700 mb-1.5 block">Telefone</label>
                                <input
                                    type="tel"
                                    placeholder="(11) 99999-0000"
                                    className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-neutral-100 font-body text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="font-body text-xs font-medium text-neutral-700 mb-1.5 block">E-mail</label>
                            <input
                                type="email"
                                placeholder="seu@email.com"
                                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-neutral-100 font-body text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all"
                            />
                        </div>

                        <div>
                            <label className="font-body text-xs font-medium text-neutral-700 mb-1.5 block">Serviço de interesse</label>
                            <select className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-neutral-100 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all">
                                <option value="">Selecione</option>
                                <option value="limpeza">Limpeza e Prevenção</option>
                                <option value="clareamento">Clareamento Dental</option>
                                <option value="ortodontia">Ortodontia</option>
                                <option value="implantes">Implantes Dentários</option>
                                <option value="estetica">Facetas e Lentes</option>
                                <option value="canal">Tratamento de Canal</option>
                                <option value="avaliacao">Avaliação Geral</option>
                            </select>
                        </div>

                        <div>
                            <label className="font-body text-xs font-medium text-neutral-700 mb-1.5 block">Mensagem (opcional)</label>
                            <textarea
                                placeholder="Conte um pouco sobre o que você precisa..."
                                rows={3}
                                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-neutral-100 font-body text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full px-6 py-3 rounded-lg bg-primary text-white font-body font-semibold text-sm hover:bg-primary/90 transition-all duration-200 shadow-sm hover:shadow-md mt-2"
                        >
                            Enviar mensagem
                        </button>

                        <p className="text-[11px] text-muted-foreground font-body text-center pt-1">
                            Ao enviar, você concorda com nossa política de privacidade.
                        </p>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};


