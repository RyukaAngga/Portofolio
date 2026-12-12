import * as React from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export interface ProjectCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imgSrc: string
  title: string
  description: string
  link: string
  linkText?: string
  imageClassName?: string
  contentClassName?: string
}

const ProjectCard = React.forwardRef<HTMLDivElement, ProjectCardProps>(
  ({ className, imgSrc, title, description, link, linkText = "View Project", imageClassName, contentClassName, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#171412]/15 bg-[#f6f4f0] text-[#171412] shadow-sm transition-all duration-500 ease-in-out hover:-translate-y-2 hover:border-[#ff4829] hover:shadow-xl",
          className
        )}
        {...props}
      >
        {/* Card Image Section */}
        <div className={cn("aspect-video overflow-hidden bg-[#efe9df]", imageClassName)}>
          <img
            src={imgSrc}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            loading="lazy"
          />
        </div>

        {/* Card Content Section */}
        <div className={cn("flex flex-1 flex-col p-6", contentClassName)}>
          <h3 className="text-xl font-semibold text-[#171412] transition-colors duration-300 group-hover:text-[#ff4829]">
            {title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-[#77716e]">{description}</p>

          {/* Card Link/CTA */}
          <a
            href={link}
            target={link.startsWith("http") ? "_blank" : undefined}
            rel={link.startsWith("http") ? "noopener noreferrer" : undefined}
            className="group/button mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#ff4829] transition-all duration-300 hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            {linkText}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1" />
          </a>
        </div>
      </div>
    )
  }
)
ProjectCard.displayName = "ProjectCard"

export { ProjectCard }
