import { Link } from 'react-router-dom'
import { Mail, Linkedin, Twitter, Github } from 'lucide-react'

const navigation = {
  principal: [
    { name: 'Início', href: '/' },
    { name: 'Sobre', href: '/sobre' },
    { name: 'Contato', href: '/contato' },
  ],
  recursos: [
    { name: 'Blog', href: '/blog' },
    { name: 'Cursos', href: '/cursos' },
    { name: 'Palestras', href: '/palestras' },
    { name: 'Consultoria', href: '/consultoria' },
  ],
  social: [
    { name: 'LinkedIn', href: '#', icon: Linkedin },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'GitHub', href: '#', icon: Github },
  ],
}

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Sobre */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4">Prof. Marketing & IA</h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              Especialista em Marketing Digital e Inteligência Artificial, ajudando empresas e profissionais a alcançarem resultados extraordinários.
            </p>
            <div className="flex items-center gap-2 text-slate-400">
              <Mail className="w-5 h-5" />
              <a href="mailto:contato@exemplo.com" className="hover:text-white transition-colors">
                contato@exemplo.com
              </a>
            </div>
          </div>

          {/* Navegação */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2">
              {navigation.principal.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Recursos</h4>
            <ul className="space-y-2">
              {navigation.recursos.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato e Redes Sociais */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              {navigation.social.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                    aria-label={item.name}
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                )
              })}
            </div>
            <div className="mt-6">
              <p className="text-slate-400 text-sm mb-2">Newsletter</p>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Seu email"
                  className="flex-1 px-4 py-2 rounded-lg bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
                >
                  Assinar
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Prof. Marketing & IA. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="#" className="text-slate-400 hover:text-white transition-colors">
              Política de Privacidade
            </Link>
            <Link to="#" className="text-slate-400 hover:text-white transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
