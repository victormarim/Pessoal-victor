import { motion } from 'framer-motion'
import { Sparkles, Zap, Brain, BarChart, Cog, TrendingUp, Users } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { Section } from '../components/ui/Section'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { talks } from '../data/mockData'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
  viewport: { once: true }
}

const iconMap: { [key: string]: any } = {
  Sparkles,
  Zap,
  Brain,
  BarChart,
  Cog,
  TrendingUp,
}

export function Talks() {
  return (
    <div className="min-h-screen">
      <PageHero
        title="Palestras e Workshops"
        subtitle="Palestras inspiradoras e práticas sobre Marketing Digital, Inteligência Artificial e Transformação Digital para eventos corporativos"
        breadcrumb={['Início', 'Palestras']}
      />

      <Section>
        <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-lg text-slate-700 leading-relaxed">
            Compartilho conhecimento e insights práticos através de palestras personalizadas para eventos corporativos,
            conferências e workshops. Cada apresentação é adaptada ao contexto e necessidades específicas da sua audiência,
            combinando teoria sólida com casos práticos e acionáveis.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {talks.map((talk, index) => {
            const Icon = iconMap[talk.icon] || Sparkles
            return (
              <motion.div
                key={talk.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover className="p-6 h-full flex flex-col">
                  <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-blue-600" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {talk.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed mb-4 flex-grow">
                    {talk.description}
                  </p>

                  <div className="pt-4 border-t border-slate-200">
                    <div className="flex items-start gap-2 text-sm">
                      <Users className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600">
                        <span className="font-semibold">Para:</span> {talk.audience}
                      </span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </Section>

      {/* Formato Section */}
      <Section background="gray">
        <motion.div {...fadeInUp} className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 text-center">
            Formatos Disponíveis
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎤</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Palestras</h3>
              <p className="text-sm text-slate-600">45-60 minutos de conteúdo inspirador e prático</p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛠️</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Workshops</h3>
              <p className="text-sm text-slate-600">2-4 horas de atividades hands-on e práticas</p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Keynotes</h3>
              <p className="text-sm text-slate-600">Apresentações principais para grandes eventos</p>
            </Card>
          </div>
        </motion.div>
      </Section>

      {/* CTA Section */}
      <Section>
        <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Solicite uma Palestra
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Entre em contato para discutir como podemos criar uma apresentação personalizada
            que atenda às necessidades específicas do seu evento ou organização.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg">
              Solicitar Orçamento
            </Button>
            <Button size="lg" variant="outline">
              Ver Depoimentos
            </Button>
          </div>
        </motion.div>
      </Section>
    </div>
  )
}
