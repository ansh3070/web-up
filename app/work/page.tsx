"use client"

import { motion } from "framer-motion"
import { ArrowRight, Code, Globe, Smartphone, Zap, ExternalLink, Github } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useState, useEffect } from "react"
import Loading from "@/components/loading"
import PageTransition from "@/components/page-transition"

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth"

    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)

    return () => {
      document.documentElement.style.scrollBehavior = "auto"
      clearTimeout(timer)
    }
  }, [])

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" },
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const services = [
    {
      icon: Globe,
      title: "Web Development",
      count: "~",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      count: "~",
    },
    {
      icon: Code,
      title: "Software Solutions",
      count: "~",
    },
    {
      icon: Zap,
      title: "Digital Growth",
      count: "~",
    },
  ]

  const categories = ["All", "Web Development", "Mobile Apps", "Software Solutions", "Digital Growth"]

  const projects = [
    {
      id: 1,
      title: "Raja nursery",
      category: "Web Development",
      description: "Modern plant nursery website with advance features",
      image: "/images/raja.jpg",
      tech: ["React", "Node.js", "MongoDB"],
      link: "#",
      github: "#",
    },
    {
      id: 2,
      title: "photo share web",
      category: "Web Development",
      description: "photo sharing app with real-time features across all devices",
      image: "/images/social.jpg",
      tech: ["React Native", "Firebase", "tewlwind CSS"],
      link: "#",
      github: "#",
    },
    {
      id: 3,
      title: "automatic video genrator using python",
      category: "Software Solutions",
      description: "video generation tool for content creators",
      image: "/images/vid.jpg",
      tech: ["js", "Python", ],
      link: "#",
      github: "#",
    },
    {
      id: 4,
      title: "Raja nursery marketing automation",
      category: "Digital Growth",
      description: "Automated marketing campaigns and lead generation",
      image: "/images/marketing.jpg",
      tech: ["instagram", "facebook", "youtube"],
      link: "#",
      github: "#",
    },
    {
      id: 5,
      title: "Restaurant Management",
      category: "Web Development",
      description: "food ordering restaurant management system",
      image: "/images/rest.jpg",
      tech: ["React", "Express", "MySQL"],
      link: "#",
      github: "#",
    },
    {
      id: 6,
      title: "Stuora Learning Platform",
      category: "Mobile Apps",
      description: "Educational app with interactive content and quizzes",
      image: "/images/1.jpg",
      tech: ["react", "node.js", "Firebase"],
      link: "#",
      github: "#",
    },
    {
      id: 7,
      title: "donation website",
      category: "Mobile Apps",
      description: "Donation platform for NGOs and charities",
      image: "/images/ngo.jpg",
      tech: ["html", "css", "js"],
      link: "#",
      github: "#",
    },
    {
      id: 8,
      title: "coutom workspace",
      category: "Software Solutions",
      description: "one click--open multiple software , web , app together",
      image: "/images/auto.jpg",
      tech: ["python"],
      link: "#",
      github: "#",
    },
  ]

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory)

  if (isLoading) {
    return <Loading />
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50"
        >
          <div className="container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/522341841_17846369976533311_7862717431278925222_n.jpg-yh6yXTFQL2RqiCRnqdbytvPGPrzcib.jpeg"
                alt="EvoDevs Logo"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                EvoDevs
              </span>
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link href="/#services" className="text-slate-600 hover:text-blue-600 transition-colors">
                Services
              </Link>
              <Link href="/work" className="text-blue-600 font-medium">
                Work
              </Link>
              <Link href="/about" className="text-slate-600 hover:text-blue-600 transition-colors">
                About
              </Link>
              <Link href="/about#contact" className="text-slate-600 hover:text-blue-600 transition-colors">
                Contact
              </Link>
            </nav>
          </div>
        </motion.header>

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-6">
          <div className="container mx-auto text-center">
            <motion.h1
              {...fadeInUp}
              className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-teal-600 to-blue-800 bg-clip-text text-transparent"
            >
              Our Work
            </motion.h1>
            <motion.p
              {...fadeInUp}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg sm:text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Discover the innovative solutions we've crafted for businesses across industries
            </motion.p>
          </div>
        </section>

        {/* Services Overview - Smaller Size */}
        <section className="py-12 px-4 sm:px-6 bg-white">
          <div className="container mx-auto">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-4"
            >
              {services.map((service, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <div className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-blue-50 to-teal-50 hover:from-blue-100 hover:to-teal-100 rounded-full border border-blue-100 hover:border-blue-200 transition-all duration-300 group">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <service.icon className="h-4 w-4 text-white" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-sm font-semibold text-slate-800">{service.title}</h3>
                      <p className="text-xs text-blue-600">{service.count}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-12 px-4 sm:px-6 bg-slate-50">
          <div className="container mx-auto">
            <motion.div {...fadeInUp} className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg"
                      : "bg-white text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  {category}
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 px-4 sm:px-6 bg-white">
          <div className="container mx-auto">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div key={project.id} variants={fadeInUp} layout className="group">
                  <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 bg-white group-hover:scale-105">
                    <div className="relative overflow-hidden">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        width={400}
                        height={300}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <a
                          href={project.link}
                          className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                        >
                          <ExternalLink className="h-4 w-4 text-slate-700" />
                        </a>
                        <a
                          href={project.github}
                          className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                        >
                          <Github className="h-4 w-4 text-slate-700" />
                        </a>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="mb-2">
                        <span className="text-sm text-blue-600 font-medium">{project.category}</span>
                      </div>
                      <h3 className="text-xl font-semibold mb-3 text-slate-800 group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate-600 mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, techIndex) => (
                          <span key={techIndex} className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-full">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 bg-gradient-to-r from-blue-600 to-teal-600">
          <div className="container mx-auto text-center">
            <motion.div {...fadeInUp} className="max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">Ready to Start Your Project?</h2>
              <p className="text-lg sm:text-xl text-blue-100 mb-12">
                Let's create something amazing together. Get in touch to discuss your next big idea.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/about#contact">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-4"
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 sm:px-6 bg-slate-800 text-white">
          <div className="container mx-auto text-center">
            <Link href="/" className="inline-flex items-center space-x-3 mb-4">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/522341841_17846369976533311_7862717431278925222_n.jpg-yh6yXTFQL2RqiCRnqdbytvPGPrzcib.jpeg"
                alt="EvoDevs Logo"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="text-2xl font-bold">EvoDevs</span>
            </Link>
            <p className="text-slate-400">© 2024 EvoDevs. Evolving businesses through technology.</p>
          </div>
        </footer>
      </div>
    </PageTransition>
  )
}
