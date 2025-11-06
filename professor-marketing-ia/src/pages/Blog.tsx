import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Search, ArrowRight, Calendar, Clock } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { Section } from '../components/ui/Section'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { articles } from '../data/mockData'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
  viewport: { once: true }
}

const categories = ['Todos', 'Marketing Digital', 'Inteligência Artificial', 'Estratégia', 'Ferramentas', 'Tendências']

export function Blog() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'Todos' || article.tags.includes(selectedCategory)
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen">
      <PageHero
        title="Blog"
        subtitle="Insights, estratégias e tendências sobre Marketing Digital e Inteligência Artificial"
        breadcrumb={['Início', 'Blog']}
      />

      <Section>
        {/* Search and Filter */}
        <motion.div {...fadeInUp} className="mb-12">
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar artigos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card hover className="overflow-hidden h-full flex flex-col">
                <div className="relative overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex gap-2 mb-3">
                    {article.tags.map(tag => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-slate-600 mb-4 line-clamp-2 flex-grow">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-slate-500 mb-4 pt-4 border-t border-slate-200">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{article.readTime} min</span>
                    </div>
                  </div>

                  <Link
                    to={`/blog/${article.slug}`}
                    className="text-blue-600 hover:underline inline-flex items-center font-medium"
                  >
                    Ler mais <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <motion.div {...fadeInUp} className="text-center py-12">
            <p className="text-xl text-slate-600">
              Nenhum artigo encontrado com esses critérios.
            </p>
          </motion.div>
        )}

        {/* Pagination/Load More */}
        {filteredArticles.length > 0 && (
          <motion.div {...fadeInUp} className="mt-12 text-center">
            <Button variant="outline" size="lg">
              Carregar Mais Artigos
            </Button>
          </motion.div>
        )}
      </Section>

      {/* Newsletter CTA */}
      <Section background="gray">
        <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Receba novos artigos no seu email
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Assine nossa newsletter e receba insights exclusivos sobre Marketing Digital e IA toda semana
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Seu melhor email"
              className="flex-1 px-6 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
            />
            <Button size="lg" type="submit">
              Assinar Newsletter
            </Button>
          </form>
        </motion.div>
      </Section>
    </div>
  )
}
