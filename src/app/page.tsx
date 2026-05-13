'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  X,
  Globe,
  Thermometer,
  Clock,
  Moon as MoonIcon,
  Wind,
  Mountain,
  Scale,
  Rocket,
  ArrowRight,
  ChevronDown,
  Info,
  Star,
  Orbit,
  Zap,
} from 'lucide-react'
import { planets, sunData, solarSystemStats, type Planet } from '@/data/planets'

// ===== Star Field Background =====
function StarField() {
  const stars = useMemo(() =>
    Array.from({ length: 200 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.7 + 0.3,
      duration: Math.random() * 3 + 2,
    })),
    []
  )

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((star, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [star.opacity, star.opacity * 0.3, star.opacity],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

// ===== Navigation =====
function Navigation({ onNavigate }: { onNavigate: (section: string) => void }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 shadow-2xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <motion.div
            className="flex items-center gap-2 sm:gap-3 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => onNavigate('hero')}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <span className="text-lg sm:text-xl font-bold text-white">
              المجموعة الشمسية
            </span>
          </motion.div>

          <div className="hidden md:flex items-center gap-1">
            {[
              { id: 'hero', label: 'الرئيسية' },
              { id: 'planets', label: 'الكواكب' },
              { id: 'sun', label: 'الشمس' },
              { id: 'compare', label: 'المقارنة' },
              { id: 'facts', label: 'حقائق' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="px-4 py-2 text-sm text-white/70 hover:text-white rounded-lg hover:bg-white/10 transition-all duration-200"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

// ===== Hero Section =====
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.png"
          alt="المجموعة الشمسية"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 sm:mb-8">
            <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
            <span className="text-xs sm:text-sm text-white/90">رحلة استكشافية عبر الفضاء</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-4 sm:mb-6 leading-tight"
        >
          المجموعة{' '}
          <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
            الشمسية
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-white/70 max-w-2xl sm:max-w-3xl mx-auto mb-8 sm:mb-10 leading-relaxed"
        >
          استكشف عجائب كوكبنا الثمانية والشمس التي تضيء عالمنا. رحلة مذهلة عبر
          الفضاء لاكتشاف أسرار النظام الشمسي الذي نعيش فيه
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#planets">
            <Button
              size="lg"
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-full shadow-xl shadow-orange-500/25 cursor-pointer"
            >
              <Rocket className="w-5 h-5 ml-2" />
              استكشف الكواكب
              <ArrowRight className="w-4 h-4 mr-2" />
            </Button>
          </a>
          <a href="#sun">
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-full cursor-pointer"
            >
              <Globe className="w-5 h-5 ml-2" />
              تعرّف على الشمس
            </Button>
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-3xl sm:max-w-4xl mx-auto"
        >
          {[
            { value: solarSystemStats.planetsCount, label: 'كواكب', icon: Globe },
            { value: solarSystemStats.age, label: 'عمر النظام', icon: Clock },
            { value: solarSystemStats.knownMoons, label: 'قمر طبيعي', icon: MoonIcon },
            { value: solarSystemStats.dwarfPlanets, label: 'كواكب قزمة', icon: Orbit },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/10 hover:border-white/20 transition-all hover:bg-white/10"
            >
              <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 mx-auto mb-1 sm:mb-2" />
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs sm:text-sm text-white/50">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12 sm:mt-16"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 sm:w-10 sm:h-10 text-white/30 mx-auto" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// ===== Planet Card =====
function PlanetCard({ planet, onClick, index }: { planet: Planet; onClick: () => void; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className="group cursor-pointer bg-gradient-to-b from-white/[0.08] to-white/[0.02] backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 hover:border-white/25 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10"
      >
        {/* Planet Image */}
        <div className="relative h-40 sm:h-48 md:h-56 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10" />
          <motion.img
            src={planet.image}
            alt={planet.nameAr}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-3 sm:top-4 right-3 sm:right-4 z-20">
            <Badge
              className="bg-white/15 backdrop-blur-md text-white border-white/20 text-xs sm:text-sm px-2 sm:px-3 py-1"
            >
              {planet.typeAr}
            </Badge>
          </div>
          <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 z-20 flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full shadow-lg"
              style={{ backgroundColor: planet.color, boxShadow: `0 0 12px ${planet.color}` }}
            />
            <span className="text-white/60 text-xs sm:text-sm">#{planet.order}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 md:p-6">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1">
            {planet.nameAr}
          </h3>
          <p className="text-xs sm:text-sm text-white/40 mb-3 sm:mb-4 font-mono">
            {planet.nameEn}
          </p>

          <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-3 sm:mb-4 line-clamp-2">
            {planet.description.slice(0, 120)}...
          </p>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4 sm:mb-5">
            {[
              { icon: Globe, label: 'القطر', value: planet.diameterKm },
              { icon: MoonIcon, label: 'الأقمار', value: planet.moons },
              { icon: Thermometer, label: 'الحرارة', value: planet.temperature.split('°')[0] + '°م' },
              { icon: Clock, label: 'الدورة', value: planet.orbitalPeriod },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 rounded-lg sm:rounded-xl p-2 sm:p-3">
                <div className="flex items-center gap-1 sm:gap-2 mb-1">
                  <item.icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/40" />
                  <span className="text-[10px] sm:text-xs text-white/40">{item.label}</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-white/90">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-white/10">
            <span className="text-xs sm:text-sm text-white/40">
              اضغط للمزيد
            </span>
            <motion.div
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors"
            >
              <ArrowRight className="w-4 h-4 text-white/60 group-hover:text-white transition-colors rotate-180" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ===== Planets Section =====
function PlanetsSection({ onSelectPlanet }: { onSelectPlanet: (planet: Planet) => void }) {
  return (
    <section id="planets" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 mb-4 sm:mb-6 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5">
            <Globe className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
            كواكبنا الثمانية
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            استكشف{' '}
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              الكواكب
            </span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
            من عطارد القريب من الشمس إلى نبتون البعيد، اكتشف التنوع المذهل في كواكب مجموعتنا الشمسية
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {planets.map((planet, index) => (
            <PlanetCard
              key={planet.id}
              planet={planet}
              index={index}
              onClick={() => onSelectPlanet(planet)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// ===== Sun Section =====
function SunSection() {
  return (
    <section id="sun" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 mb-4 sm:mb-6 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5">
            <Zap className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
            نجمنا المركزي
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              الشمس
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden">
              <motion.img
                src={sunData.image}
                alt="الشمس"
                className="w-full aspect-square object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 left-4 sm:left-6">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/40 animate-pulse">
                    <Star className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{sunData.nameAr}</h3>
                    <p className="text-xs sm:text-sm text-white/60">{sunData.type} - G2V</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6"
          >
            <p className="text-sm sm:text-base text-white/70 leading-relaxed">
              {sunData.description}
            </p>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: 'القطر', value: sunData.diameter, icon: Globe },
                { label: 'الكتلة', value: '1.989 × 10³⁰ كجم', icon: Scale },
                { label: 'درجة حرارة السطح', value: '5,500°م', icon: Thermometer },
                { label: 'العمر', value: sunData.age, icon: Clock },
                { label: 'التركيب', value: sunData.composition.split('،')[0], icon: Mountain },
                { label: 'الإضاءة', value: sunData.luminosity.split('×')[0] + '×', icon: Zap },
              ].map((item, i) => (
                <Card key={i} className="bg-white/5 border-white/10 hover:border-white/20 transition-all">
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                      <item.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
                      <span className="text-[10px] sm:text-xs text-white/50">{item.label}</span>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-white/90">{item.value}</span>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-amber-500/20">
              <h4 className="text-sm sm:text-base font-bold text-amber-400 mb-3 sm:mb-4 flex items-center gap-2">
                <Info className="w-4 h-4 sm:w-5 sm:h-5" />
                حقائق مدهشة عن الشمس
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                {sunData.facts.map((fact, i) => (
                  <li key={i} className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-white/70">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-400 mt-1.5 sm:mt-2 flex-shrink-0" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ===== Comparison Section =====
function ComparisonSection() {
  return (
    <section id="compare" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 mb-4 sm:mb-6 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5">
            <Scale className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
            مقارنة شاملة
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            قارن بين{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              الكواكب
            </span>
          </h2>
        </motion.div>

        {/* Size Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-4 sm:p-6 md:p-8 mb-6 sm:mb-8"
        >
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-6 sm:mb-8 flex items-center gap-2 sm:gap-3">
            <Mountain className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />
            مقارنة الأحجام
          </h3>
          <div className="space-y-3 sm:space-y-4">
            {planets
              .sort((a, b) => b.diameter - a.diameter)
              .map((planet, i) => {
                const maxDiameter = 142984
                const percentage = (planet.diameter / maxDiameter) * 100
                return (
                  <motion.div
                    key={planet.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 sm:gap-4"
                  >
                    <div className="w-16 sm:w-20 md:w-24 text-right flex-shrink-0">
                      <span className="text-xs sm:text-sm font-bold text-white">{planet.nameAr}</span>
                    </div>
                    <div className="flex-1">
                      <div className="h-6 sm:h-8 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.max(percentage, 3)}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.1, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-l from-white/30 to-white/10 flex items-center justify-end px-2 sm:px-3"
                        >
                          <span className="text-[10px] sm:text-xs font-bold text-white whitespace-nowrap">
                            {planet.diameter.toLocaleString()} كم
                          </span>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
          </div>
        </motion.div>

        {/* Quick Stats Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-4 sm:p-6 md:p-8 overflow-x-auto"
        >
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-6 sm:mb-8 flex items-center gap-2 sm:gap-3">
            <Wind className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
            البيانات الأساسية
          </h3>
          <div className="min-w-[640px]">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-right text-xs sm:text-sm text-white/50 py-2 sm:py-3 px-2 sm:px-3">الكوكب</th>
                  <th className="text-right text-xs sm:text-sm text-white/50 py-2 sm:py-3 px-2 sm:px-3">النوع</th>
                  <th className="text-right text-xs sm:text-sm text-white/50 py-2 sm:py-3 px-2 sm:px-3">الأقمار</th>
                  <th className="text-right text-xs sm:text-sm text-white/50 py-2 sm:py-3 px-2 sm:px-3">الحرارة</th>
                  <th className="text-right text-xs sm:text-sm text-white/50 py-2 sm:py-3 px-2 sm:px-3">الجاذبية</th>
                  <th className="text-right text-xs sm:text-sm text-white/50 py-2 sm:py-3 px-2 sm:px-3">الدورة</th>
                </tr>
              </thead>
              <tbody>
                {planets.map((planet) => (
                  <tr
                    key={planet.id}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-2 sm:py-3 px-2 sm:px-3">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div
                          className="w-4 h-4 sm:w-5 sm:h-5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: planet.color }}
                        />
                        <div>
                          <span className="text-xs sm:text-sm font-bold text-white">{planet.nameAr}</span>
                          <span className="text-[10px] sm:text-xs text-white/30 mr-2 font-mono">{planet.nameEn}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3 text-xs sm:text-sm text-white/60">{planet.typeAr}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3 text-xs sm:text-sm text-white/60">{planet.moons}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3 text-xs sm:text-sm text-white/60">{planet.temperature.split(',')[0]}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3 text-xs sm:text-sm text-white/60">{planet.gravity}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3 text-xs sm:text-sm text-white/60">{planet.orbitalPeriod}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ===== Fun Facts Section =====
function FunFactsSection() {
  const allFacts = planets.flatMap((planet) =>
    planet.facts.map((fact) => ({ planet: planet.nameAr, fact, color: planet.color }))
  )

  return (
    <section id="facts" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mb-4 sm:mb-6 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5">
            <Star className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
            حقائق مذهلة
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            هل تعلم{' '}
            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              أن
            </span>
            {' '}؟
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {allFacts.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
            >
              <Card className="bg-white/5 border-white/10 hover:border-white/20 transition-all hover:bg-white/[0.08] group h-full">
                <CardContent className="p-4 sm:p-5">
                  <div className="flex items-start gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <div
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full mt-1 flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <Badge variant="outline" className="text-[10px] sm:text-xs text-white/40 border-white/10 px-2 py-0.5">
                      {item.planet}
                    </Badge>
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed group-hover:text-white/90 transition-colors">
                    {item.fact}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ===== Planet Detail Modal =====
function PlanetDetail({ planet, onClose }: { planet: Planet; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative bg-gradient-to-b from-gray-900/98 to-black/98 border border-white/15 rounded-2xl sm:rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 sm:top-4 left-3 sm:left-4 z-30 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </button>

          <ScrollArea className="max-h-[90vh]">
            {/* Hero Image */}
            <div className="relative h-48 sm:h-64 md:h-80">
              <motion.img
                src={planet.image}
                alt={planet.nameAr}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
              <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 left-4 sm:left-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Badge className="bg-white/15 backdrop-blur-md text-white border-white/20 text-xs sm:text-sm px-2 sm:px-3 py-1 mb-2 sm:mb-3">
                    {planet.typeAr}
                  </Badge>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">{planet.nameAr}</h2>
                  <p className="text-sm sm:text-base text-white/50 font-mono">{planet.nameEn}</p>
                </motion.div>
              </div>
            </div>

            <div className="p-4 sm:p-6 md:p-8">
              {/* Tabs */}
              <Tabs defaultValue="overview" dir="rtl" className="w-full">
                <TabsList className="bg-white/5 border border-white/10 w-full justify-start mb-6 sm:mb-8 h-auto flex-wrap gap-1 sm:gap-2 p-1 sm:p-1.5">
                  <TabsTrigger value="overview" className="text-xs sm:text-sm data-[state=active]:bg-white/15 data-[state=active]:text-white text-white/60 px-3 sm:px-4 py-2">
                    نظرة عامة
                  </TabsTrigger>
                  <TabsTrigger value="data" className="text-xs sm:text-sm data-[state=active]:bg-white/15 data-[state=active]:text-white text-white/60 px-3 sm:px-4 py-2">
                    البيانات
                  </TabsTrigger>
                  <TabsTrigger value="facts" className="text-xs sm:text-sm data-[state=active]:bg-white/15 data-[state=active]:text-white text-white/60 px-3 sm:px-4 py-2">
                    حقائق مدهشة
                  </TabsTrigger>
                  <TabsTrigger value="atmosphere" className="text-xs sm:text-sm data-[state=active]:bg-white/15 data-[state=active]:text-white text-white/60 px-3 sm:px-4 py-2">
                    الغلاف الجوي
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p className="text-sm sm:text-base text-white/70 leading-loose mb-6 sm:mb-8">
                      {planet.description}
                    </p>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                      {[
                        { icon: Globe, label: 'القطر', value: planet.diameterKm },
                        { icon: MoonIcon, label: 'الأقمار', value: planet.moons },
                        { icon: Thermometer, label: 'الحرارة', value: planet.temperature },
                        { icon: Clock, label: 'الدورة المدارية', value: planet.orbitalPeriod },
                        { icon: Wind, label: 'طول اليوم', value: planet.dayLength },
                        { icon: Scale, label: 'الجاذبية', value: planet.gravity },
                        { icon: Rocket, label: 'سرعة الإفلات', value: planet.escapeVelocity },
                        { icon: Mountain, label: 'المسافة من الشمس', value: planet.distanceFromSun },
                      ].map((item, i) => (
                        <Card key={i} className="bg-white/5 border-white/10">
                          <CardContent className="p-3 sm:p-4 text-center">
                            <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white/40 mx-auto mb-1.5 sm:mb-2" />
                            <span className="text-[10px] sm:text-xs text-white/40 block mb-1">{item.label}</span>
                            <span className="text-xs sm:text-sm font-bold text-white/90">{item.value}</span>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </motion.div>
                </TabsContent>

                <TabsContent value="data">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3 sm:space-y-4"
                  >
                    {[
                      { label: 'القطر', value: planet.diameterKm, icon: Globe },
                      { label: 'الكتلة', value: planet.mass, icon: Scale },
                      { label: 'الحجم', value: planet.volume, icon: Mountain },
                      { label: 'الكثافة', value: planet.density, icon: Mountain },
                      { label: 'المسافة من الشمس', value: planet.distanceFromSun, icon: Rocket },
                      { label: 'الدورة المدارية', value: planet.orbitalPeriod, icon: Clock },
                      { label: 'طول اليوم', value: planet.dayLength, icon: Clock },
                      { label: 'عدد الأقمار', value: planet.moons, icon: MoonIcon },
                      { label: 'درجة الحرارة', value: planet.temperature, icon: Thermometer },
                      { label: 'الجاذبية السطحية', value: planet.gravity, icon: Scale },
                      { label: 'سرعة الإفلات', value: planet.escapeVelocity, icon: Rocket },
                      { label: 'نوع الكوكب', value: planet.typeAr, icon: Globe },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between bg-white/5 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/5 hover:border-white/15 transition-colors"
                      >
                        <div className="flex items-center gap-2 sm:gap-3">
                          <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white/40" />
                          <span className="text-xs sm:text-sm text-white/60">{item.label}</span>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-white text-left font-mono">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </TabsContent>

                <TabsContent value="facts">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="space-y-3 sm:space-y-4">
                      {planet.facts.map((fact, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="bg-gradient-to-l from-white/5 to-transparent rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/5 hover:border-white/15 transition-all"
                        >
                          <div className="flex items-start gap-3 sm:gap-4">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                              <span className="text-sm sm:text-base font-bold text-white/60">{i + 1}</span>
                            </div>
                            <p className="text-xs sm:text-sm text-white/70 leading-relaxed pt-1.5 sm:pt-2">
                              {fact}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </TabsContent>

                <TabsContent value="atmosphere">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 sm:space-y-6"
                  >
                    <Card className="bg-white/5 border-white/10">
                      <CardContent className="p-4 sm:p-6">
                        <h4 className="text-sm sm:text-base font-bold text-white mb-3 sm:mb-4 flex items-center gap-2">
                          <Wind className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
                          تركيب الغلاف الجوي
                        </h4>
                        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                          {planet.atmosphere}
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-white/5 border-white/10">
                      <CardContent className="p-4 sm:p-6">
                        <h4 className="text-sm sm:text-base font-bold text-white mb-3 sm:mb-4 flex items-center gap-2">
                          <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
                          تاريخ الاكتشاف
                        </h4>
                        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                          {planet.discovery}
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-r from-white/5 to-white/[0.02] border-white/10">
                      <CardContent className="p-4 sm:p-6">
                        <h4 className="text-sm sm:text-base font-bold text-white mb-3 sm:mb-4 flex items-center gap-2">
                          <Info className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
                          معلومات إضافية
                        </h4>
                        <div className="space-y-2 sm:space-y-3">
                          <div className="flex justify-between items-center py-2 border-b border-white/5">
                            <span className="text-xs sm:text-sm text-white/50">الكتلة</span>
                            <span className="text-xs sm:text-sm font-mono text-white/80">{planet.mass}</span>
                          </div>
                          <div className="flex justify-between items-center py-2 border-b border-white/5">
                            <span className="text-xs sm:text-sm text-white/50">الحجم</span>
                            <span className="text-xs sm:text-sm font-mono text-white/80">{planet.volume}</span>
                          </div>
                          <div className="flex justify-between items-center py-2 border-b border-white/5">
                            <span className="text-xs sm:text-sm text-white/50">الكثافة</span>
                            <span className="text-xs sm:text-sm font-mono text-white/80">{planet.density}</span>
                          </div>
                          <div className="flex justify-between items-center py-2">
                            <span className="text-xs sm:text-sm text-white/50">سرعة الإفلات</span>
                            <span className="text-xs sm:text-sm font-mono text-white/80">{planet.escapeVelocity}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </TabsContent>
              </Tabs>
            </div>
          </ScrollArea>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// ===== Footer =====
function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-8 sm:py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-10">
          <div>
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="text-base sm:text-lg font-bold text-white">المجموعة الشمسية</span>
            </div>
            <p className="text-xs sm:text-sm text-white/40 leading-relaxed">
              موقع تعليمي تفاعلي لاستكشاف كواكب المجموعة الشمسية ومعرفة المزيد عن عجائب الكون الذي نعيش فيه.
            </p>
          </div>

          <div>
            <h4 className="text-sm sm:text-base font-bold text-white mb-3 sm:mb-4">أقسام الموقع</h4>
            <ul className="space-y-2">
              {['الرئيسية', 'الكواكب الثمانية', 'الشمس', 'مقارنة الكواكب', 'حقائق مذهلة'].map((item) => (
                <li key={item}>
                  <span className="text-xs sm:text-sm text-white/40 hover:text-white/70 cursor-pointer transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm sm:text-base font-bold text-white mb-3 sm:mb-4">الكواكب</h4>
            <ul className="space-y-2">
              {planets.map((planet) => (
                <li key={planet.id} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: planet.color }} />
                  <span className="text-xs sm:text-sm text-white/40">{planet.nameAr}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-white/10 mb-6 sm:mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-white/30 text-center sm:text-right">
            جميع البيانات مستوحاة من مصادر علمية موثوقة مثل وكالة ناسا والموسوعة الفلكية
          </p>
          <p className="text-xs sm:text-sm text-white/20">
            {new Date().getFullYear()} - رحلة عبر المجموعة الشمسية
          </p>
        </div>
      </div>
    </footer>
  )
}

// ===== Main Page =====
export default function Home() {
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null)

  const handleSelectPlanet = (planet: Planet) => {
    setSelectedPlanet(planet)
    document.body.style.overflow = 'hidden'
  }

  const handleClosePlanet = () => {
    setSelectedPlanet(null)
    document.body.style.overflow = ''
  }

  const handleNavigate = (section: string) => {
    const el = document.getElementById(section)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="relative bg-black min-h-screen" dir="rtl">
      <StarField />
      <Navigation onNavigate={handleNavigate} />
      <main className="relative z-10">
        <HeroSection />
        <PlanetsSection onSelectPlanet={handleSelectPlanet} />
        <SunSection />
        <ComparisonSection />
        <FunFactsSection />
      </main>
      <Footer />
      <AnimatePresence>
        {selectedPlanet && (
          <PlanetDetail planet={selectedPlanet} onClose={handleClosePlanet} />
        )}
      </AnimatePresence>
    </div>
  )
}
