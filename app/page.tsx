"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, Instagram, Facebook, Check, Loader2, Send } from "lucide-react"

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [showExtraFields, setShowExtraFields] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)

    // Convert checkbox services to a string list for Formspree
    const services = formData.getAll("services")
    formData.set("services", services.join(", "))

    // Prepare full phone number
    const countryCode = formData.get("countryCode")
    const phone = formData.get("phone")
    if (countryCode && phone) {
      formData.set("phone", `${countryCode} ${phone}`)
    }
    formData.delete("countryCode") // Remove helper field

    try {
      const response = await fetch("https://formspree.io/f/xldqqkke", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })

      if (response.ok) {
        setIsSuccess(true)
        if (formRef.current) formRef.current.reset()
        setShowExtraFields(false)
        setTimeout(() => setIsSuccess(false), 5000)
      } else {
        alert("Une erreur s'est produite lors de l'envoi du formulaire.")
      }
    } catch (error) {
      alert("Une erreur de connexion s'est produite.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleServiceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value === "Autres services médiatiques") {
      setShowExtraFields(e.target.checked)
    }
  }

  const countryCodes = [
    { code: "+216", flag: "🇹🇳" },
    { code: "+33", flag: "🇫🇷" },
    { code: "+1", flag: "🇺🇸" },
    { code: "+44", flag: "🇬🇧" },
    { code: "+49", flag: "🇩🇪" },
    { code: "+39", flag: "🇮🇹" },
    { code: "+34", flag: "🇪🇸" },
    { code: "+32", flag: "🇧🇪" },
    { code: "+41", flag: "🇨🇭" },
    { code: "+213", flag: "🇩🇿" },
    { code: "+212", flag: "🇲🇦" },
  ]

  return (
    <div
      className="min-h-screen w-full text-white overflow-x-hidden selection:bg-purple-500/30 bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: "url('/back.png')", backgroundColor: "#0a0a0a" }}
    >
      {/* Dark Overlay for readability */}
      <div className="fixed inset-0 bg-black/60 z-0" />

      <div className="relative z-10 flex flex-col min-h-screen">
        <main className="flex-grow container mx-auto px-4 py-12 md:py-20 flex flex-col items-center justify-center">

          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-200 via-white to-blue-200 mb-6 drop-shadow-2xl leading-tight p-2 font-sans tracking-tight">
              Bienvenue sur le formulaire de Sami Kalai
            </h1>
            <p className="text-lg md:text-xl text-gray-300 font-light">
              Veuillez remplir le formulaire ci-dessous pour démarrer votre projet.
            </p>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full max-w-2xl bg-black/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden"
          >
            {/* Success Overlay */}
            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 bg-[#0a0a0a]/90 backdrop-blur-md flex flex-col items-center justify-center text-center p-6"
                >
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                    <Check className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Message envoyé !</h3>
                  <p className="text-gray-400">Merci de nous avoir contactés. Nous reviendrons vers vous très bientôt.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-300 ml-1">Nom *</label>
                  <input
                    required
                    type="text"
                    name="name"
                    id="name"
                    placeholder="Votre nom"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all hover:bg-white/10"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="surname" className="text-sm font-medium text-gray-300 ml-1">Prénom *</label>
                  <input
                    required
                    type="text"
                    name="surname"
                    id="surname"
                    placeholder="Votre prénom"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all hover:bg-white/10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-gray-300 ml-1">Numéro de téléphone *</label>
                <div className="flex gap-2">
                  <div className="relative min-w-[120px]">
                    <select
                      name="countryCode"
                      className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all hover:bg-white/10 cursor-pointer"
                      defaultValue="+216"
                    >
                      {countryCodes.map((country) => (
                        <option key={country.code} value={country.code} className="bg-gray-900 text-white">
                          {country.flag} {country.code}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                  <input
                    required
                    type="tel"
                    name="phone"
                    id="phone"
                    placeholder="20 123 456"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all hover:bg-white/10"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <label className="text-sm font-medium text-gray-300 ml-1 block">Services souhaités</label>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    "Création de site web",
                    "Création de designs",
                    "Autres services médiatiques"
                  ].map((service) => (
                    <label
                      key={service}
                      className={`flex items-center p-4 rounded-xl border cursor-pointer transition-all duration-200 ${service === "Autres services médiatiques" && showExtraFields
                        ? "bg-purple-500/20 border-purple-400/50 shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                        : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20"
                        }`}
                    >
                      <input
                        type="checkbox"
                        name="services"
                        value={service}
                        onChange={service === "Autres services médiatiques" ? handleServiceChange : undefined}
                        className="w-5 h-5 rounded border-gray-600 text-purple-600 focus:ring-purple-500 bg-gray-900/50"
                      />
                      <span className="ml-3 text-gray-200 font-medium">{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              <AnimatePresence>
                {showExtraFields && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-6 overflow-hidden"
                  >
                    <div className="space-y-2 pt-2">
                      <label htmlFor="description" className="text-sm font-medium text-gray-300 ml-1">
                        Description du service
                      </label>
                      <textarea
                        name="service_description"
                        id="description"
                        rows={4}
                        placeholder="Décrivez votre besoin en détail..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all resize-none hover:bg-white/10"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-300 ml-1">Fichier joint (optionnel)</label>
                      <div className="relative group">
                        <input
                          type="file"
                          name="file"
                          id="file"
                          className="hidden"
                          accept="image/*,.pdf"
                          onChange={(e) => {
                            const fileName = e.target.files?.[0]?.name;
                            const label = document.getElementById('file-label');
                            if (label && fileName) label.textContent = fileName;
                          }}
                        />
                        <label
                          id="file-label"
                          htmlFor="file"
                          className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-white/20 rounded-xl cursor-pointer hover:border-purple-400/50 hover:bg-purple-500/10 transition-all text-gray-400 group-hover:text-purple-300"
                        >
                          <Upload className="w-6 h-6 mr-3" />
                          <span className="font-medium">Cliquez pour ajouter une image ou un document</span>
                        </label>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center group text-lg mt-4"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    Envoyer ma demande
                    <Send className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>

            </form>
          </motion.div>
        </main>

        {/* Footer */}
        <footer className="w-full py-8 text-center text-gray-400 text-sm bg-black/60 backdrop-blur-md border-t border-white/5">
          <div className="flex justify-center space-x-10 mb-6">
            <a
              href="https://www.instagram.com/sami__kalai/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-pink-500 transition-colors transform hover:scale-110 p-2"
            >
              <Instagram className="w-7 h-7" />
              <span className="sr-only">Instagram</span>
            </a>
            <a
              href="https://www.facebook.com/sami.kalai.sk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition-colors transform hover:scale-110 p-2"
            >
              <Facebook className="w-7 h-7" />
              <span className="sr-only">Facebook</span>
            </a>
          </div>
          <p className="font-medium tracking-wide">© {new Date().getFullYear()} Tous les droits sont réservés au développeur Sami Kalai</p>
        </footer>
      </div>
    </div>
  )
}
