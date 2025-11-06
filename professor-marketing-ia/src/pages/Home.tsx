import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, Presentation, Target, ArrowRight } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Section } from '../components/ui/Section'
import { articles } from '../data/mockData'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
  viewport: { once: true }
}

const services = [
  {
    icon: BookOpen,
    title: 'Cursos Práticos',
    description: 'Aprenda estratégias de Marketing Digital e IA com cursos hands-on e aplicáveis ao mercado real.',
    link: '/cursos'
  },
  {
    icon: Presentation,
    title: 'Palestras Corporativas',
    description: 'Palestras inspiradoras sobre inovação, transformação digital e o futuro do marketing com IA.',
    link: '/palestras'
  },
  {
    icon: Target,
    title: 'Consultoria Estratégica',
    description: 'Consultoria personalizada para implementar IA e marketing digital com foco em resultados mensuráveis.',
    link: '/consultoria'
  }
]

const companyLogos = [
  { name: 'Empresa 1', grayscale: true },
  { name: 'Empresa 2', grayscale: true },
  { name: 'Empresa 3', grayscale: true },
  { name: 'Empresa 4', grayscale: true },
  { name: 'Empresa 5', grayscale: true },
  { name: 'Empresa 6', grayscale: true },
]

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Section className="py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeInUp} className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight">
              Transformando Negócios com{' '}
              <span className="text-blue-600">Marketing Digital</span> e{' '}
              <span className="text-blue-600">Inteligência Artificial</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Estratégias práticas de IA e Marketing Digital para impulsionar resultados reais no seu negócio
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/cursos">
                <Button size="lg">
                  Conheça os Cursos
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contato">
                <Button variant="outline" size="lg">
                  Fale Comigo
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-100 to-orange-100 flex items-center justify-center">
              <div className="text-center p-8">
                <p className="text-2xl font-bold text-slate-900">Professor de Marketing Digital & IA</p>
                <p className="text-lg text-slate-600 mt-4">Especialista em transformação digital e inteligência artificial aplicada a negócios</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Credibilidade */}
      <Section background="gray">
        <motion.div {...fadeInUp} className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">
            Confiado por profissionais de empresas líderes
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {companyLogos.map((logo, index) => (
              <div
                key={index}
                className="h-16 bg-slate-300 rounded-lg flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
              >
                <span className="text-sm font-semibold text-slate-700">{logo.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* Serviços */}
      <Section>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link to={service.link}>
                  <Card hover className="p-8 h-full transition-all duration-300 hover:scale-105">
                    <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                    <p className="text-slate-600 leading-relaxed mb-4">{service.description}</p>
                    <div className="flex items-center text-blue-600 font-medium">
                      Saiba mais <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </Section>

      {/* Últimos Artigos */}
      <Section background="gray">
        <motion.div {...fadeInUp}>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Últimos Artigos
            </h2>
            <p className="text-xl text-slate-600">
              Insights sobre Marketing Digital, IA e Transformação Digital
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {articles.slice(0, 3).map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover className="overflow-hidden h-full">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex gap-2 mb-3">
                      {article.tags.map(tag => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-slate-600 mb-4 line-clamp-2">{article.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-slate-500">
                      <span>{article.date}</span>
                      <span>{article.readTime} min de leitura</span>
                    </div>
                    <Link
                      to={`/blog/${article.slug}`}
                      className="text-blue-600 hover:underline mt-4 inline-flex items-center font-medium"
                    >
                      Ler mais <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/blog">
              <Button variant="outline" size="lg">
                Ver todos os artigos
              </Button>
            </Link>
          </div>
        </motion.div>
      </Section>
    </div>
  )
}
