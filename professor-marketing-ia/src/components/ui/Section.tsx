import * as React from "react"
import { cn } from "../../lib/utils"

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  background?: "white" | "gray"
  container?: boolean
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, background = "white", container = true, children, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          "py-16 md:py-24",
          background === "gray" && "bg-slate-50",
          background === "white" && "bg-white",
          className
        )}
        {...props}
      >
        {container ? (
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            {children}
          </div>
        ) : (
          children
        )}
      </section>
    )
  }
)
Section.displayName = "Section"

export { Section }
