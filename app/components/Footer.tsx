const Footer = () => {
    return (
        <footer className="bg-[#28708A] py-10 flex items-center justify-center text-white">
            <div className="container">

                <div className="">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-2">

                        <p className="font-body text-[11px] text-primary-foreground/30">
                            © 2026 Odonto Vida. Todos os direitos reservados.
                        </p>
                        <p className="font-body text-[11px] text-primary-foreground/30">
                            CRO-MG 12345 · Responsável tecnico: Dr. Ricardo Castro
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
