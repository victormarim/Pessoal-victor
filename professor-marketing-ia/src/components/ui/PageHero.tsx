import * as React from "react"
import { cn } from "../../lib/utils"

export interface PageHeroProps {
  title: string
  subtitle?: string
  breadcrumb?: string[]
  className?: string
}

const PageHero: React.FC<PageHeroProps> = ({ title, subtitle, breadcrumb, className }) => {
  return (
    <div className={cn("bg-slate-50 py-16 md:py-20", className)}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav className="mb-4 text-sm">
            <ol className="flex items-center gap-2 text-slate-600">
              {breadcrumb.map((item, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <span>/</span>}
                  <li className={index === breadcrumb.length - 1 ? "text-slate-900 font-medium" : ""}>
                    {item}
                  </li>
                </React.Fragment>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xl text-slate-600 leading-relaxed max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}

export { PageHero }
