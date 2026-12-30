"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/contexts/LanguageContext"
import ProjectManagementIcon from "./icons/ProjectManagementIcon"
import WebScraperIcon from "./icons/WebScraperIcon"
import OcrIcon from "./icons/OcrIcon"

export default function Projects() {
  const { t, isLoading, language } = useLanguage()

  if (isLoading) {
    return null
  }

  const projects = [
    {
      title: t("projects.items.management.title"),
      description: t("projects.items.management.description"),
      icon: ProjectManagementIcon,
      demo: `/videos/projects-${language}.mp4`,
    },
    {
      title: t("projects.items.webScraper.title"),
      description: t("projects.items.webScraper.description"),
      icon: WebScraperIcon,
      demo: "https://youtu.be/_TcldXJD1Xc?si=eD0JcLLVqF-R5DN2",
    },
    {
      title: t("projects.items.ocr.title"),
      description: t("projects.items.ocr.description"),
      icon: OcrIcon,
      demo: "https://huggingface.co/spaces/FrancoCH/ocr-marcacion",
    },
  ]

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t("projects.title")}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t("projects.description")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col border border-gray-100 dark:border-gray-700 max-w-md mx-auto w-full min-w-0 [overflow-wrap:anywhere] md:last:col-span-2 xl:last:col-span-1"
              >
                <div className="p-6 flex flex-col flex-1">
                  <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 mb-6 flex items-center justify-center min-h-[320px]">
                    <div className="w-52 max-w-full aspect-square">
                      <IconComponent />
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto text-center px-4 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors text-sm font-medium focus-visible:outline-offset-4"
                  >
                    {t("projects.buttons.demo")}
                    <span className="sr-only">: {project.title}</span>
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}