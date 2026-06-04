import Link from 'next/link'

const navigation = {
  produto: [
    { name: 'Funcionalidades', href: '#features' },
    { name: 'Precos', href: '#pricing' },
    { name: 'Como funciona', href: '#how-it-works' },
  ],
  empresa: [
    { name: 'Sobre nos', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Carreiras', href: '#' },
  ],
  suporte: [
    { name: 'Central de ajuda', href: '#' },
    { name: 'Contato', href: '#' },
    { name: 'Status', href: '#' },
  ],
  legal: [
    { name: 'Privacidade', href: '#' },
    { name: 'Termos', href: '#' },
    { name: 'Cookies', href: '#' },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">T</span>
              </div>
              <span className="font-bold text-xl text-foreground">TalentMatch</span>
            </Link>
            <p className="text-muted-foreground max-w-xs leading-relaxed">
              Conectando talentos as melhores oportunidades. 
              Simplifique seu recrutamento com tecnologia inteligente.
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Produto</h3>
                <ul className="mt-4 space-y-3">
                  {navigation.produto.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold text-foreground">Empresa</h3>
                <ul className="mt-4 space-y-3">
                  {navigation.empresa.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Suporte</h3>
                <ul className="mt-4 space-y-3">
                  {navigation.suporte.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold text-foreground">Legal</h3>
                <ul className="mt-4 space-y-3">
                  {navigation.legal.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-sm text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} TalentMatch. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
