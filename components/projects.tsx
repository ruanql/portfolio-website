import React from 'react'
import SectionHeading from './section-heading'
import ProjectComingSoon from './project-coming-soon'

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 mb-28">
        <SectionHeading>My Projects</SectionHeading>
        <div>
        <ProjectComingSoon />
      </div>
    </section>
  )
}
