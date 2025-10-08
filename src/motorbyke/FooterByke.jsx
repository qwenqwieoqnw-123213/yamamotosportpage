export function FooterByke() {
    const linkGroups = [
        [
            { label: 'Aviso Legal', href: '#' },
            { label: 'Contacto', href: '#' }
        ],
        [
            { label: 'Política de Cookies', href: '#' },
            { label: 'Política de Devoluciones', href: '#' },
            { label: 'Política de Privacidad', href: '#' }
        ],
        [
            { label: 'Términos de Venta', href: '#' },
            { label: 'Términos del Servicio', href: '#' },
            { label: 'Términos y Condiciones', href: '#' }
        ]
    ];

    return (
        <footer className="bg-gray-900">
            <div className="mx-auto p-8 max-w-7xl">
                <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16">
                    {/* Logo */}
                    <div className="md:mt-5 flex justify-center md:block">
                        <img 
                            src="/logo.svg" 
                            alt="Logo Mundo Yamaha" 
                            className="h-12 w-auto md:h-14"
                        />
                    </div>

                    {/* Enlaces */}
                    {linkGroups.map((group, index) => (
                        <nav key={index} className="flex flex-col items-center md:items-start">
                            <ul className="space-y-2.5">
                                {group.map((link) => (
                                    <li key={link.label}>
                                        <a 
                                            href={link.href}
                                            className="text-xs text-white no-underline hover:text-gray-300 transition-colors"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>
            </div>
        </footer>
    );
}