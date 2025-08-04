"use client"

import { motion } from "framer-motion"
import {
  ArrowRight,
  Code,
  Mail,
  Phone,
  MapPin,
  Twitter,
  Linkedin,
  Github,
  Instagram,
  Users,
  Target,
  Lightbulb,
  Award,
  CheckCircle,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useState } from "react"
import Loading from "@/components/loading"
import PageTransition from "@/components/page-transition"

export default function AboutPage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth"

    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)

    // Check if we need to scroll to contact section
    if (window.location.hash === "#contact") {
      setTimeout(() => {
        const contactSection = document.getElementById("contact")
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth" })
        }
      }, 2000) // Wait for loading to complete
    }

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

  const teamMembers = [
    {
      name: "Ansh Rajput",
      role: "Founder & Full-Stack Developer",
      image: "/images/ansh.jpg",
      bio: "5+ years of experience in building scalable web applications and leading development teams.",
    },
    {
      name: "Sourya Pratap Singh",
      role: "Marketing Strategist & SEO Expert",
      image: "/images/sourya.jpg",
      bio: "Digital marketing specialist with a focus on SEO, content strategy, and brand growth.",
    },
    {
      name: "Harshita Sahu",
      role: "Lead Designer & UX Expert",
      image: "/images/harshita.jpg",
      bio: "Creative designer with 4+ years of experience in creating user-centered digital experiences.",
    },
  ]

  const platforms = [
    {
      category: "Frontend Technologies",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      category: "Backend Technologies",
      items: ["Node.js", "Python", "PHP", "Java", "C#"],
    },
    {
      category: "Mobile Development",
      items: ["React Native", "Flutter", "Swift", "Kotlin", "Ionic", "Xamarin"],
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS", "Google Cloud", "Azure"],
    },
    {
      category: "Design & Tools",
      items: ["Figma", "Adobe XD", "Sketch", "Photoshop", "Webflow"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "Firebase", "MySQL", "PostgreSQL"],
    },
  ]

  const achievements = [
    {
      icon: Users,
      number: "100%",
      label: "Happy Clients",
      description: "Businesses transformed",
    },
    {
      icon: Code,
      number: "20+",
      label: "Projects Completed",
      description: "Successful deliveries",
    },
    {
      icon: Award,
      number: "++",
      label: "Years Experience",
      description: "In the industry",
    },
    {
      icon: Target,
      number: "99%",
      label: "Success Rate",
      description: "Client satisfaction",
    },
  ]

  const featuredWork = [
    
    {
      id: 6,
      title: "Stuora Learning Platform",
      category: "Mobile Apps",
      description: "Educational app with interactive content and quizzes",
      image: "/images/1.jpg",
      tech: ["react", "node.js", "Firebase"],
      results: ", 4.8★ app store rating",
      link: "#",
      github: "#",
    },
    
    {
      id: 1,
      title: "Raja nursery",
      category: "Web Development",
      description: "Modern plant nursery website with advance features",
      image: "/images/raja.jpg",
      tech: ["React", "Node.js", "MongoDB"],
      link: "#",
      github: "#",
      results: " 5.0★ by owner",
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
      results: " 5.0★ by owner",
    },
  ]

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
              <Link href="/work" className="text-slate-600 hover:text-blue-600 transition-colors">
                Work
              </Link>
              <Link href="/about" className="text-blue-600 font-medium">
                About
              </Link>
              <a href="#contact" className="text-slate-600 hover:text-blue-600 transition-colors">
                Contact
              </a>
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
              About EvoDevs
            </motion.h1>
            <motion.p
              {...fadeInUp}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg sm:text-xl md:text-2xl text-slate-600 mb-12 max-w-4xl mx-auto leading-relaxed"
            >
              We're a passionate team of developers, designers, and digital strategists dedicated to transforming
              businesses through innovative technology solutions.
            </motion.p>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20 px-4 sm:px-6 bg-white">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div {...fadeInUp}>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center mr-4">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">Our Mission</h2>
                </div>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  To empower businesses of all sizes with cutting-edge technology solutions that drive growth, improve
                  efficiency, and create meaningful connections with their customers.
                </p>
                <ul className="space-y-3">
                  {["Innovation-driven solutions", "Client-focused approach", "Quality & reliability"].map(
                    (item, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-slate-700">{item}</span>
                      </li>
                    ),
                  )}
                </ul>
              </motion.div>

              <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-teal-600 to-blue-600 rounded-full flex items-center justify-center mr-4">
                    <Lightbulb className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">Our Vision</h2>
                </div>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  To be the leading technology partner that businesses trust to navigate the digital landscape and
                  achieve sustainable growth through innovative solutions.
                </p>
                <ul className="space-y-3">
                  {["Global impact", "Sustainable technology", "Future-ready solutions"].map((item, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0" />
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-20 px-4 sm:px-6 bg-gradient-to-r from-blue-600 to-teal-600">
          <div className="container mx-auto">
            <motion.div {...fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Our Achievements</h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                Numbers that reflect our commitment to excellence and client success
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {achievements.map((achievement, index) => (
                <motion.div key={index} variants={fadeInUp} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <achievement.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">{achievement.number}</div>
                  <div className="text-xl font-semibold text-blue-100 mb-1">{achievement.label}</div>
                  <div className="text-blue-200 text-sm">{achievement.description}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Featured Work */}
        <section className="py-20 px-4 sm:px-6 bg-white">
          <div className="container mx-auto">
            <motion.div {...fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-800">Featured Work</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Showcasing some of our most impactful projects and the results we achieved
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {featuredWork.map((project, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 bg-white group">
                    <div className="relative overflow-hidden">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        width={400}
                        height={300}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-3 text-slate-800 group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate-600 mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech, techIndex) => (
                          <span key={techIndex} className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-full">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="text-sm text-green-600 font-medium">{project.results}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 px-4 sm:px-6 bg-slate-50">
          <div className="container mx-auto">
            <motion.div {...fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-800">Meet Our Team</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                The talented individuals behind EvoDevs who make innovation possible
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {teamMembers.map((member, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="text-center hover:shadow-xl transition-all duration-300 border-0 bg-white">
                    <CardContent className="p-6">
                      <Image
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        width={200}
                        height={200}
                        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                      />
                      <h3 className="text-xl font-semibold mb-2 text-slate-800">{member.name}</h3>
                      <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                      <p className="text-slate-600 text-sm">{member.bio}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Platforms & Technologies */}
        <section className="py-20 px-4 sm:px-6 bg-white">
          <div className="container mx-auto">
            <motion.div {...fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-800">Platforms & Technologies</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                We work with cutting-edge technologies to deliver the best solutions
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {platforms.map((platform, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-blue-50 to-teal-50">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-4 text-slate-800">{platform.category}</h3>
                      <div className="flex flex-wrap gap-2">
                        {platform.items.map((item, itemIndex) => (
                          <span
                            key={itemIndex}
                            className="px-3 py-1 bg-white text-slate-700 text-sm rounded-full border border-slate-200 hover:border-blue-300 hover:text-blue-600 transition-colors"
                          >
                            {item}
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

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 sm:px-6 bg-slate-50">
          <div className="container mx-auto text-center">
            <motion.div {...fadeInUp} className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-slate-800">Get In Touch</h2>
              <p className="text-xl text-slate-600 mb-12">
                Ready to start your next project? Let's discuss how we can help your business evolve.
              </p>

              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="grid md:grid-cols-3 gap-8 mb-12"
              >
                <motion.div variants={fadeInUp} className="flex flex-col items-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center">
                    <Mail className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-2">Email Us</h3>
                    <p className="text-slate-600">evodevs.offlicial@gmail.com</p>
                   
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="flex flex-col items-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center">
                    <Phone className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-2">Call Us</h3>
                    <p className="text-slate-600">+91 9111005300</p>
                
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="flex flex-col items-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center">
                    <MapPin className="h-8 w-8 text-white" />
                  </div>
                </motion.div>
              </motion.div>

              {/* Social Media */}
              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="flex justify-center space-x-6 mb-12"
              >
                {[
                  { icon: Twitter, href: "https://x.com/_EvoDevs", label: "Twitter" },
                  { icon: Linkedin, href: "#", label: "LinkedIn" },
                  { icon: Github, href: "#", label: "GitHub" },
                  { icon: Instagram, href: "https://www.instagram.com/evodevs.official/", label: "Instagram" },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    variants={fadeInUp}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-slate-700 hover:bg-gradient-to-r hover:from-blue-600 hover:to-teal-600 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5 text-white" />
                  </motion.a>
                ))}
              </motion.div>

              <motion.div {...fadeInUp} className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold mb-4 text-slate-800">Business Hours</h3>
                <div className="grid md:grid-cols-2 gap-6 text-left">
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-2">Weekdays</h4>
                    <p className="text-slate-600">Monday - Friday: 9:00 AM - 6:00 PM PST</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-2">Weekends</h4>
                    <p className="text-slate-600">Saturday: 10:00 AM - 4:00 PM PST</p>
                    <p className="text-slate-600">Sunday: Closed</p>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <p className="text-slate-600">
                    <strong>Emergency Support:</strong> Available 24/7 for critical issues
                  </p>
                </div>
              </motion.div>

              <motion.div {...fadeInUp} className="mt-12">
                <Link href="/#contact">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-lg px-12 py-4"
                  >
                    Start Your Project
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </motion.div>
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
