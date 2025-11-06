import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Mail, Linkedin, MapPin, Send } from 'lucide-react'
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

const contactSchema = z.object({
  name: z.string().min(2, 'Nome deve ter ao menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  subject: z.string().min(1, 'Selecione um assunto'),
  message: z.string().min(20, 'Mensagem deve ter ao menos 20 caracteres')
})

type ContactFormData = z.infer<typeof contactSchema>

const subjectOptions = [
  { value: '', label: 'Selecione um assunto' },
  { value: 'curso', label: 'Curso' },
  { value: 'palestra', label: 'Palestra' },
  { value: 'consultoria', label: 'Consultoria' },
  { value: 'outro', label: 'Outro' },
]

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    console.log('Form data:', data)
    setIsSubmitting(false)
    setSubmitSuccess(true)
    reset()

    // Reset success message after 5 seconds
    setTimeout(() => setSubmitSuccess(false), 5000)
  }

  return (
    <div className="min-h-screen">
      <PageHero
        title="Entre em Contato"
        subtitle="Tem alguma dúvida ou quer saber mais sobre cursos, palestras ou consultoria? Estou aqui para ajudar!"
        breadcrumb={['Início', 'Contato']}
      />

      <Section>
        <div className="grid md:grid-cols-3 gap-12">
          {/* Contact Form */}
          <motion.div {...fadeInUp} className="md:col-span-2">
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Envie uma Mensagem</h2>

              {submitSuccess && (
                <div className="mb-6 p-4 bg-green-100 border border-green-300 rounded-lg text-green-800">
                  Mensagem enviada com sucesso! Retornarei em breve.
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-900 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    {...register('name')}
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="Seu nome"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-900 mb-2">
                    Email *
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="seu@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-900 mb-2">
                    Assunto *
                  </label>
                  <select
                    {...register('subject')}
                    id="subject"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  >
                    {subjectOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {errors.subject && (
                    <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-900 mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    {...register('message')}
                    id="message"
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none"
                    placeholder="Conte-me sobre seu projeto ou dúvida..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    'Enviando...'
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar Mensagem
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Email */}
            <Card className="p-6">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Email</h3>
              <a
                href="mailto:contato@exemplo.com"
                className="text-slate-600 hover:text-blue-600 transition-colors"
              >
                contato@exemplo.com
              </a>
            </Card>

            {/* Location */}
            <Card className="p-6">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Localização</h3>
              <p className="text-slate-600">São Paulo, SP</p>
              <p className="text-sm text-slate-500 mt-1">Atendimento remoto em todo Brasil</p>
            </Card>

            {/* Social Media */}
            <Card className="p-6">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                <Linkedin className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Redes Sociais</h3>
              <div className="space-y-2">
                <a
                  href="#"
                  className="block text-slate-600 hover:text-blue-600 transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="#"
                  className="block text-slate-600 hover:text-blue-600 transition-colors"
                >
                  Twitter
                </a>
                <a
                  href="#"
                  className="block text-slate-600 hover:text-blue-600 transition-colors"
                >
                  Instagram
                </a>
              </div>
            </Card>

            {/* Availability */}
            <Card className="p-6 bg-blue-50 border-blue-200">
              <h3 className="text-lg font-bold text-slate-900 mb-2">Horário de Atendimento</h3>
              <p className="text-sm text-slate-700">
                Segunda a Sexta: 9h às 18h
              </p>
              <p className="text-sm text-slate-600 mt-2">
                Responderei sua mensagem em até 24 horas úteis
              </p>
            </Card>
          </motion.div>
        </div>
      </Section>
    </div>
  )
}
