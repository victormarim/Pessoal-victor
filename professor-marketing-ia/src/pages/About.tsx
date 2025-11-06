import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Download, Sparkles, Brain, TrendingUp, Users, BarChart, Rocket } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { Section } from '../components/ui/Section'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
  viewport: { once: true }
}

const expertise = [
  { icon: TrendingUp, text: 'Marketing Digital Estratégico' },
  { icon: Brain, text: 'Inteligência Artificial para Negócios' },
  { icon: Sparkles, text: 'Automação de Marketing' },
  { icon: BarChart, text: 'Analytics e Data-Driven Marketing' },
  { icon: Rocket, text: 'Transformação Digital' },
  { icon: Users, text: 'Growth Hacking' },
]

const education = [
  { title: 'Doutorado em Marketing Digital', institution: 'Universidade Federal', year: '2020' },
  { title: 'Mestrado em Inteligência Artificial', institution: 'Instituto de Tecnologia', year: '2016' },
  { title: 'MBA em Gestão Estratégica', institution: 'Escola de Negócios', year: '2014' },
  { title: 'Bacharelado em Administração', institution: 'Universidade Estadual', year: '2012' },
]

export function About() {
  return (
    <div className="min-h-screen">
      <PageHero
        title="Sobre Mim"
        subtitle="Especialista em Marketing Digital e Inteligência Artificial com mais de 10 anos de experiência transformando negócios"
        breadcrumb={['Início', 'Sobre']}
      />

      <Section>
        <div className="grid md:grid-cols-3 gap-12">
          {/* Biografia */}
          <motion.div {...fadeInUp} className="md:col-span-2">
            <div className="prose prose-lg max-w-none">
              <p className="text-slate-700 leading-relaxed mb-6">
                Com mais de uma década de experiência na interseção entre Marketing Digital e Inteligência Artificial,
                dedico minha carreira a ajudar empresas e profissionais a navegarem pela transformação digital com
                confiança e alcançarem resultados extraordinários.
              </p>

              <p className="text-slate-700 leading-relaxed mb-6">
                Ao longo da minha jornada, tive o privilégio de trabalhar com startups em crescimento acelerado,
                PMEs buscando escalar suas operações e grandes corporações implementando estratégias de transformação digital.
                Em cada projeto, combinei conhecimento técnico profundo em IA com estratégias práticas de marketing
                para gerar impacto mensurável.
              </p>

              <p className="text-slate-700 leading-relaxed mb-6">
                Como professor e palestrante, já capacitei mais de 5.000 profissionais em todo o país, compartilhando
                não apenas conhecimento teórico, mas insights práticos e aplicáveis que podem ser implementados
                imediatamente. Acredito que o verdadeiro aprendizado acontece quando teoria encontra prática.
              </p>

              <p className="text-slate-700 leading-relaxed mb-6">
                Minha missão é democratizar o acesso ao conhecimento em Marketing Digital e IA, mostrando que
                essas tecnologias não são apenas para grandes empresas ou especialistas técnicos. Com as estratégias
                certas e orientação adequada, qualquer negócio pode aproveitar o poder da IA para crescer e prosperar.
              </p>

              <p className="text-slate-700 leading-relaxed">
                Quando não estou ensinando ou consultando, dedico tempo à pesquisa sobre as últimas tendências
                em IA e marketing, garantindo que meu conteúdo esteja sempre atualizado com o que há de mais
                recente e relevante no mercado.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-8"
            >
              <Link to="/cursos">
                <Button size="lg">
                  Ver Cursos Disponíveis
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Áreas de Expertise */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Áreas de Expertise</h3>
                <ul className="space-y-3">
                  {expertise.map((item, index) => {
                    const Icon = item.icon
                    return (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-blue-600" />
                        </div>
                        <span className="text-slate-700">{item.text}</span>
                      </li>
                    )
                  })}
                </ul>
              </Card>
            </motion.div>

            {/* Formação */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Formação</h3>
                <ul className="space-y-4">
                  {education.map((item, index) => (
                    <li key={index} className="border-l-2 border-blue-600 pl-4">
                      <p className="font-semibold text-slate-900">{item.title}</p>
                      <p className="text-sm text-slate-600">{item.institution}</p>
                      <p className="text-sm text-slate-500">{item.year}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>

            {/* Download CV */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 bg-slate-50 border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-2">Currículo Completo</h3>
                <p className="text-sm text-slate-600 mb-4">
                  Baixe meu currículo completo em PDF
                </p>
                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4" />
                  Download CV
                </Button>
              </Card>
            </motion.div>
          </div>
        </div>
      </Section>
    </div>
  )
}
