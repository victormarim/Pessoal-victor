import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Search, FileText, Rocket, BarChart, Target, Brain, Users, Building, Building2, CheckCircle } from 'lucide-react'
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

const process = [
  {
    icon: Search,
    title: 'Diagnóstico Inicial',
    description: 'Análise profunda do seu negócio, identificando oportunidades e desafios específicos de marketing digital e IA.',
    step: '01'
  },
  {
    icon: FileText,
    title: 'Proposta Customizada',
    description: 'Desenvolvimento de um plano estratégico personalizado com objetivos claros, métricas e timeline de implementação.',
    step: '02'
  },
  {
    icon: Rocket,
    title: 'Implementação Prática',
    description: 'Execução hands-on das estratégias definidas, com acompanhamento próximo e ajustes em tempo real.',
    step: '03'
  },
  {
    icon: BarChart,
    title: 'Acompanhamento de Resultados',
    description: 'Monitoramento contínuo de KPIs, relatórios detalhados e otimização constante para maximizar resultados.',
    step: '04'
  }
]

const areas = [
  {
    icon: Target,
    title: 'Estratégia de Marketing Digital',
    description: 'Desenvolvimento de estratégias completas de marketing digital alinhadas aos objetivos de negócio.',
    items: ['Planejamento estratégico', 'Posicionamento de marca', 'Funil de conversão', 'Estratégia de conteúdo']
  },
  {
    icon: Brain,
    title: 'Implementação de IA em Marketing',
    description: 'Integração de ferramentas e processos de IA para automatizar e potencializar resultados.',
    items: ['Automação com IA', 'Personalização em escala', 'Chatbots inteligentes', 'Análise preditiva']
  },
  {
    icon: BarChart,
    title: 'Otimização de Performance',
    description: 'Análise e otimização de campanhas para maximizar ROI e alcançar metas de crescimento.',
    items: ['Analytics avançado', 'Testes A/B', 'Otimização de conversão', 'Attribution modeling']
  },
  {
    icon: Users,
    title: 'Treinamento de Equipes',
    description: 'Capacitação de times internos para autonomia na execução de estratégias de marketing com IA.',
    items: ['Workshops práticos', 'Mentoria de equipes', 'Processos e playbooks', 'Change management']
  }
]

const profiles = [
  {
    icon: Rocket,
    title: 'Startups',
    description: 'Construção de estratégias de growth marketing e implementação de IA desde o início para escalar rapidamente.',
    features: ['Growth hacking', 'MVP de marketing', 'Product-market fit', 'Métricas de tração']
  },
  {
    icon: Building,
    title: 'PMEs',
    description: 'Otimização de processos existentes e implementação de automação para competir com grandes players.',
    features: ['Automação de marketing', 'CRM inteligente', 'Otimização de budget', 'Escalabilidade']
  },
  {
    icon: Building2,
    title: 'Grandes Empresas',
    description: 'Transformação digital de marketing e implementação de IA em escala corporativa.',
    features: ['Transformação digital', 'Integração de sistemas', 'Governança de dados', 'Change management']
  }
]

export function Consulting() {
  return (
    <div className="min-h-screen">
      <PageHero
        title="Consultoria Estratégica"
        subtitle="Transforme seu marketing com estratégias personalizadas de Marketing Digital e Inteligência Artificial focadas em resultados mensuráveis"
        breadcrumb={['Início', 'Consultoria']}
      />

      {/* Como Funciona */}
      <Section>
        <motion.div {...fadeInUp} className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Como Funciona
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Um processo estruturado e transparente para garantir resultados concretos
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {process.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 h-full relative overflow-hidden">
                  <div className="absolute top-4 right-4 text-6xl font-bold text-slate-100">
                    {item.step}
                  </div>
                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </Section>

      {/* Áreas de Atuação */}
      <Section background="gray">
        <motion.div {...fadeInUp} className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Áreas de Atuação
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Soluções completas para todos os aspectos do seu marketing digital
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {areas.map((area, index) => {
            const Icon = area.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 h-full">
                  <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{area.title}</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">{area.description}</p>
                  <ul className="space-y-2">
                    {area.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center gap-2 text-slate-700">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </Section>

      {/* Para quem é */}
      <Section>
        <motion.div {...fadeInUp} className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Para Quem é a Consultoria
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Soluções adaptadas para cada estágio e tamanho de empresa
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {profiles.map((profile, index) => {
            const Icon = profile.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover className="p-8 h-full">
                  <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{profile.title}</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">{profile.description}</p>
                  <div className="pt-4 border-t border-slate-200">
                    <p className="font-semibold text-slate-900 mb-2">Foco em:</p>
                    <ul className="space-y-1 text-sm">
                      {profile.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-slate-600">• {feature}</li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </Section>

      {/* CTA Final */}
      <Section background="gray">
        <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Agende uma Conversa
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Vamos discutir como posso ajudar sua empresa a alcançar os próximos níveis de crescimento
            com Marketing Digital e Inteligência Artificial.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contato">
              <Button size="lg">
                Solicitar Consultoria
              </Button>
            </Link>
            <Link to="/sobre">
              <Button size="lg" variant="outline">
                Conhecer Mais
              </Button>
            </Link>
          </div>
        </motion.div>
      </Section>
    </div>
  )
}
