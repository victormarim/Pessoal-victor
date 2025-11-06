import { motion } from 'framer-motion'
import { CheckCircle, Clock, Video } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { Section } from '../components/ui/Section'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { courses } from '../data/mockData'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
  viewport: { once: true }
}

export function Courses() {
  return (
    <div className="min-h-screen">
      <PageHero
        title="Cursos e Treinamentos"
        subtitle="Aprenda as estratégias mais avançadas de Marketing Digital e Inteligência Artificial com cursos práticos e focados em resultados"
        breadcrumb={['Início', 'Cursos']}
      />

      <Section>
        <div className="grid md:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card hover className="p-8 h-full flex flex-col">
                <div className="mb-4">
                  <Badge>{course.category}</Badge>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                  {course.title}
                </h3>

                <p className="text-slate-600 leading-relaxed mb-6">
                  {course.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold text-slate-900 mb-3">O que você vai aprender:</h4>
                  <ul className="space-y-2">
                    {course.topics.map((topic, topicIndex) => (
                      <li key={topicIndex} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6 border-t border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Video className="w-4 h-4" />
                        <span>{course.format}</span>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full" size="lg">
                    Saiba Mais
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="gray">
        <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Não encontrou o curso ideal?
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Entre em contato para conhecer nossos treinamentos in-company personalizados
            ou para receber orientação sobre qual curso é mais adequado para você.
          </p>
          <Button size="lg" variant="outline">
            Fale Conosco
          </Button>
        </motion.div>
      </Section>
    </div>
  )
}
