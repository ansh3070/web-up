"use client"

import type React from "react"

import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowRight,
  Code,
  Globe,
  Smartphone,
  Zap,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
  Twitter,
  Linkedin,
  Github,
  Instagram,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState, useEffect } from "react"
import Loading from "@/components/loading"
import PageTransition from "@/components/page-transition"

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [formData, setFormData] = useState({ email: "", problem: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" },
  }

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth"

    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => {
      document.documentElement.style.scrollBehavior = "auto"
      clearTimeout(timer)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Validate form data
      if (!formData.email || !formData.problem) {
        setSubmitMessage("Please fill in all fields")
        setIsSubmitting(false)
        return
      }

      // Use API route instead of direct Firestore access
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email.trim(),
          problem: formData.problem.trim(),
        }),
      })

      const result = await response.json()

      if (response.ok) {
        setSubmitMessage(result.message)
        setFormData({ email: "", problem: "" })

        setTimeout(() => {
          setIsPopupOpen(false)
          setSubmitMessage("")
        }, 2000)
      } else {
        throw new Error(result.error || "Failed to submit")
      }
    } catch (error: any) {
      console.error("Error submitting form: ", error)
      setSubmitMessage("Something went wrong. Please contact us directly at evodevs.offlicial@gmail.com")
    }

    setIsSubmitting(false)
  }

  const testimonials = [
    {
      name: "Raja Nursery",
      role: "Bilaspur (Est. 1984)",
      content:
        "We're truly impressed with the clean, professional website created for our nursery. It beautifully showcases our work and makes it easier for customers to connect with us. The QR code integration has made customer engagement smooth and quick. We've already seen an increase in inquiries! Highly recommended work — simple, smart, and effective.",
      avatar: "/images/raja-nursery-logo.jpg",
    },
    {
      name: "Stuora",
      role: "-education ",
      content:
        "EvoDevs built a great web app for Stuora with a clean, professional UI. The email support and smart cheat detection in the test system work perfectly. Our team and students love the experience",
      avatar: "/images/stu.jpeg",
    },
    {
      name: "Michael Chen",
      role: "Founder, GrowthLab",
      content:
        "Working with EvoDevs was a game-changer. They delivered a custom software solution that streamlined our entire business process.",
      avatar: "/images/lab.jpg",
    },
    {
      name: "the ancient cafe",
      role: "london (Est. 1999)",
      content:
        "EvoDevs did an amazing job creating our cafe’s website. It looks elegant, works smoothly, and really captures our vibe. Customers find it easy to browse and order. We couldn’t be happier",
      avatar: "/images/caf.jpg",
    },
  ]

  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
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
      description: "Custom websites that drive results",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Native and cross-platform solutions",
    },
    {
      icon: Code,
      title: "Software Solutions",
      description: "Tailored tech solutions for your business",
    },
    {
      icon: Zap,
      title: "Digital Growth",
      description: "Strategies to scale your online presence",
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
            <div className="flex items-center space-x-3">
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
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#services" className="text-slate-600 hover:text-blue-600 transition-colors">
                Services
              </a>
              <Link href="/work" className="text-slate-600 hover:text-blue-600 transition-colors">
                Work
              </Link>
              <Link href="/about" className="text-slate-600 hover:text-blue-600 transition-colors">
                About
              </Link>
              <a href="#contact" className="text-slate-600 hover:text-blue-600 transition-colors">
                Contact
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden bg-white border-t border-slate-200"
              >
                <nav className="container mx-auto px-4 py-4 space-y-4">
                  <a
                    href="#services"
                    className="block text-slate-600 hover:text-blue-600 transition-colors py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Services
                  </a>
                  <Link
                    href="/work"
                    className="block text-slate-600 hover:text-blue-600 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Work
                  </Link>
                  <Link
                    href="/about"
                    className="block text-slate-600 hover:text-blue-600 transition-colors py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    About
                  </Link>
                  <Link
                    href="#contact"
                    className="block text-slate-600 hover:text-blue-600 transition-colors py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Contact
                  </Link>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-6">
          <div className="container mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-8"
            >
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/522341841_17846369976533311_7862717431278925222_n.jpg-yh6yXTFQL2RqiCRnqdbytvPGPrzcib.jpeg"
                alt="EvoDevs Logo"
                width={120}
                height={120}
                className="mx-auto mb-8 rounded-2xl shadow-2xl"
              />
            </motion.div>

            <motion.h1
              {...fadeInUp}
              className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-teal-600 to-blue-800 bg-clip-text text-transparent"
            >
              EvoDevs
            </motion.h1>

            <motion.p
              {...fadeInUp}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg sm:text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              We analyze, innovate, and deliver tech solutions that help businesses thrive online
            </motion.p>

            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                onClick={() => setIsPopupOpen(true)}
                className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-lg px-8 py-4"
              >
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Link href="/work">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-lg px-8 py-4 border-2 border-blue-200 hover:border-blue-400 bg-transparent"
                >
                  View Our Work
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 px-4 sm:px-6 bg-white">
          <div className="container mx-auto">
            <motion.div {...fadeInUp} className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-slate-800">What We Do</h2>
              <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
                Comprehensive tech solutions tailored to your business needs
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8"
            >
              {services.map((service, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-blue-50 to-teal-50 hover:from-blue-100 hover:to-teal-100">
                    <CardContent className="p-4 sm:p-6 md:p-8 text-center">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl flex items-center justify-center">
                        <service.icon className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-slate-800">{service.title}</h3>
                      <p className="text-sm sm:text-base text-slate-600">{service.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4 sm:px-6 bg-gradient-to-r from-blue-600 to-teal-600">
          <div className="container mx-auto text-center">
            <motion.div {...fadeInUp} className="max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-white">Why Choose EvoDevs?</h2>
              <div className="grid sm:grid-cols-3 gap-6 sm:gap-8 mt-12">
                {["Expert Analysis", "Custom Solutions", "Proven Results"].map((item, index) => (
                  <motion.div
                    key={index}
                    {...fadeInUp}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="flex items-center justify-center space-x-3 text-white"
                  >
                    <CheckCircle className="h-6 w-6 text-teal-200 flex-shrink-0" />
                    <span className="text-lg font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 px-4 sm:px-6 bg-white">
          <div className="container mx-auto">
            <motion.div {...fadeInUp} className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-slate-800">What Our Clients Say</h2>
              <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
                Don't just take our word for it - hear from businesses we've helped evolve
              </p>
            </motion.div>

            <motion.div {...fadeInUp} className="max-w-4xl mx-auto relative">
              <div className="overflow-hidden">
                <motion.div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
                >
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="w-full flex-shrink-0 px-4">
                      <Card className="bg-gradient-to-br from-blue-50 to-teal-50 border-0 shadow-xl">
                        <CardContent className="p-6 sm:p-8 md:p-12 text-center">
                          <div className="mb-6">
                            <Image
                              src={testimonial.avatar || "/placeholder.svg"}
                              alt={testimonial.name}
                              width={80}
                              height={80}
                              className="rounded-full mx-auto mb-4 shadow-lg object-cover"
                            />
                            <h3 className="text-xl font-semibold text-slate-800">{testimonial.name}</h3>
                            <p className="text-blue-600 font-medium">{testimonial.role}</p>
                          </div>
                          <blockquote className="text-base sm:text-lg md:text-xl text-slate-600 italic leading-relaxed">
                            "{testimonial.content}"
                          </blockquote>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={prevTestimonial}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white shadow-lg rounded-full p-3 hover:bg-blue-50 transition-colors"
              >
                <ChevronLeft className="h-6 w-6 text-blue-600" />
              </button>
              <button
                onClick={nextTestimonial}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white shadow-lg rounded-full p-3 hover:bg-blue-50 transition-colors"
              >
                <ChevronRight className="h-6 w-6 text-blue-600" />
              </button>

              {/* Dots Indicator */}
              <div className="flex justify-center mt-8 space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentTestimonial ? "bg-blue-600" : "bg-slate-300"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 sm:px-6 bg-slate-50">
          <div className="container mx-auto text-center">
            <motion.div {...fadeInUp} className="max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-slate-800">Let's Get Started!</h2>
              <p className="text-lg sm:text-xl text-slate-600 mb-12">
                Press the button given below and describe your problem, we'll try our best to provide best and effective
                tech solutions
              </p>

              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="grid sm:grid-cols-3 gap-6 sm:gap-8 mb-12"
              >
                <motion.div variants={fadeInUp} className="flex flex-col items-center space-y-3">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center">
                    <Mail className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">Email Us</h3>
                    <p className="text-slate-600">evodevs.offlicial@gmail.com</p>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="flex flex-col items-center space-y-3">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center">
                    <Phone className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">Call Us</h3>
                    <p className="text-slate-600">+91 9111005300</p>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="flex flex-col items-center space-y-3">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center">
                    <MapPin className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">Visit Us</h3>
                    <p className="text-slate-600">San Francisco, CA</p>
                  </div>
                </motion.div>
              </motion.div>

              <Button
                size="lg"
                onClick={() => setIsPopupOpen(true)}
                className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-lg px-12 py-4"
              >
                Describe Your Problem
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 sm:px-6 bg-slate-800 text-white">
          <div className="container mx-auto">
            <div className="flex flex-col items-center space-y-8">
              <div className="flex items-center space-x-3">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/522341841_17846369976533311_7862717431278925222_n.jpg-yh6yXTFQL2RqiCRnqdbytvPGPrzcib.jpeg"
                  alt="EvoDevs Logo"
                  width={40}
                  height={40}
                  className="rounded-lg"
                />
                <span className="text-2xl font-bold">EvoDevs</span>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="flex space-x-6"
              >
                {[
                  { icon: Twitter, href: "#", label: "Twitter" },
                  { icon: Linkedin, href: "#", label: "LinkedIn" },
                  { icon: Github, href: "#", label: "GitHub" },
                  { icon: Instagram, href: "#", label: "Instagram" },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    variants={fadeInUp}
                    href={social.href}
                    className="w-12 h-12 bg-slate-700 hover:bg-gradient-to-r hover:from-blue-600 hover:to-teal-600 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </motion.div>

              <div className="text-center">
                <p className="text-slate-400 mb-2">© 2024 EvoDevs. Evolving businesses through technology.</p>
                <p className="text-slate-500 text-sm">Crafted with ❤️ for ambitious businesses</p>
              </div>
            </div>
          </div>
        </footer>

        {/* Popup Form */}
        <AnimatePresence>
          {isPopupOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setIsPopupOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setIsPopupOpen(false)}
                  className="absolute top-4 left-4 w-8 h-8 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="p-8 pt-12">
                  <h3 className="text-2xl font-bold text-center mb-2 bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                    Tell Us About Your Project
                  </h3>
                  <p className="text-slate-600 text-center mb-6">
                    Free consultation - We'll help you find the best solution
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                        Email Address
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        required
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label htmlFor="problem" className="block text-sm font-medium text-slate-700 mb-2">
                        Describe Your Problem
                      </label>
                      <Textarea
                        id="problem"
                        value={formData.problem}
                        onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                        placeholder="Tell us about your project, challenges, or goals..."
                        rows={4}
                        required
                        className="w-full resize-none"
                      />
                    </div>

                    {submitMessage && (
                      <div
                        className={`text-center p-3 rounded-lg ${
                          submitMessage.includes("Thank you") ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                        }`}
                      >
                        {submitMessage}
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                    >
                      {isSubmitting ? "Submitting..." : "Submit"}
                    </Button>

                    <p className="text-xs text-slate-500 text-center">🎉 Free consultation • No commitment required</p>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}
