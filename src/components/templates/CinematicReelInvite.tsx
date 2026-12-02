'use client'

import { useEffect, useState } from 'react'
import {
  Calendar,
  Languages,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  Sparkles
} from 'lucide-react'
import { InviteContent, Language } from '@/types/invite'

interface CinematicReelInviteProps {
  data: InviteContent
  initialLang?: Language
}

const SLIDE_COUNT = 4
const SLIDE_DURATION_MS = 5000

export default function CinematicReelInvite ({
  data,
  initialLang = 'en'
}: CinematicReelInviteProps) {
  const [lang, setLang] = useState<Language>(initialLang)
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [progress, setProgress] = useState(0)

  const isMl = lang === 'ml'
  const textClass = isMl ? 'lang-ml' : ''

  useEffect(() => {
    if (!isPlaying) return

    const tickMs = 50
    const step = (tickMs / SLIDE_DURATION_MS) * 100

    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev + step >= 100) {
          setActiveSlide(slide => (slide + 1) % SLIDE_COUNT)
          return 0
        }
        return prev + step
      })
    }, tickMs)

    return () => clearInterval(timer)
  }, [isPlaying, activeSlide])

  const goToSlide = (index: number) => {
    const wrapped = (index + SLIDE_COUNT) % SLIDE_COUNT
    setActiveSlide(wrapped)
    setProgress(0)
  }

  const bgPhotos = [
    data.hero.coverImage,
    data.gallery[1] || data.hero.coverImage,
    data.gallery[2] || data.hero.coverImage,
    data.gallery[0] || data.hero.coverImage
  ]

  const handleWhatsAppRSVP = (status: string) => {
    const msg = `Namaskaram! RSVP for ${data.couple.groomName.en} & ${data.couple.brideName.en}'s wedding: ${status}.`
    const cleanPhone = data.whatsappNumber.replace(/\D/g, '')
    window.open(
      `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <div className='relative h-full min-h-[760px] w-full overflow-hidden bg-black text-[#FAF7F0] select-none flex flex-col justify-between'>
      {/* Background Photo with subtle motion */}
      <div className='absolute inset-0'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={activeSlide}
          src={bgPhotos[activeSlide]}
          alt='Wedding story background'
          className='h-full w-full object-cover scale-105 transition-transform duration-[5000ms] ease-out'
        />
        <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black/85' />
      </div>

      {/* Tap Zones (Left = Prev, Right = Next) */}
      <div className='absolute inset-y-20 inset-x-0 z-10 flex'>
        <button
          type='button'
          aria-label='Previous slide'
          onClick={() => goToSlide(activeSlide - 1)}
          className='w-1/3 h-full cursor-pointer focus:outline-none'
        />
        <div className='w-1/3 h-full pointer-events-none' />
        <button
          type='button'
          aria-label='Next slide'
          onClick={() => goToSlide(activeSlide + 1)}
          className='w-1/3 h-full cursor-pointer focus:outline-none'
        />
      </div>

      {/* Top Progress Bars & Controls */}
      <div className='relative z-20 px-4 pt-4 space-y-3'>
        <div className='grid grid-cols-4 gap-1.5'>
          {Array.from({ length: SLIDE_COUNT }).map((_, i) => (
            <div
              key={i}
              className='h-1 rounded-full bg-white/30 overflow-hidden'
            >
              <div
                className='h-full bg-[#E6C775] transition-[width] duration-75'
                style={{
                  width:
                    i < activeSlide
                      ? '100%'
                      : i === activeSlide
                      ? `${progress}%`
                      : '0%'
                }}
              />
            </div>
          ))}
        </div>

        <div className='flex items-center justify-between'>
          <span className='text-[11px] uppercase tracking-[0.2em] text-[#E6C775] font-semibold'>
            {isMl ? 'കല്യാണക്കത്ത്' : 'Kalyanam Story'}
          </span>
          <div className='flex items-center gap-2'>
            <button
              type='button'
              onClick={() => setLang(isMl ? 'en' : 'ml')}
              className='inline-flex items-center gap-1 rounded-full bg-black/50 border border-white/25 px-2.5 py-1 text-xs backdrop-blur'
            >
              <Languages className='w-3.5 h-3.5 text-[#E6C775]' />
              {isMl ? 'EN' : 'മലയാളം'}
            </button>
            <button
              type='button'
              onClick={() => setIsPlaying(p => !p)}
              aria-label={isPlaying ? 'Pause story' : 'Play story'}
              className='rounded-full bg-black/50 border border-white/25 p-1.5 backdrop-blur'
            >
              {isPlaying ? (
                <Pause className='w-3.5 h-3.5' />
              ) : (
                <Play className='w-3.5 h-3.5' />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Slide Content */}
      <div className='relative z-20 px-6 pb-10 pt-4'>
        {activeSlide === 0 && (
          <div className='text-center space-y-4'>
            <Sparkles className='w-5 h-5 mx-auto text-[#E6C775]' />
            <p className={`text-sm text-white/85 ${textClass}`}>
              {data.hero.blessing[lang]}
            </p>
            <div className='space-y-1 pt-2'>
              <h1
                className={`text-4xl font-semibold text-[#FAF7F0] ${
                  isMl ? 'lang-ml text-3xl' : 'font-serif'
                }`}
              >
                {data.couple.groomName[lang]}
              </h1>
              <p className='text-xs uppercase tracking-[0.3em] text-[#E6C775]'>
                {isMl ? '&' : 'weds'}
              </p>
              <h1
                className={`text-4xl font-semibold text-[#FAF7F0] ${
                  isMl ? 'lang-ml text-3xl' : 'font-serif'
                }`}
              >
                {data.couple.brideName[lang]}
              </h1>
            </div>
          </div>
        )}

        {activeSlide === 1 && (
          <div className='rounded-2xl bg-black/55 border border-[#C59B43]/40 backdrop-blur-md p-5 space-y-4 text-center'>
            <div className='space-y-2 text-xs text-white/80 border-b border-white/15 pb-4'>
              <p className={textClass}>{data.couple.groomParents[lang]}</p>
              <p className={textClass}>{data.couple.brideParents[lang]}</p>
            </div>
            <div className='space-y-1.5'>
              <p
                className={`text-lg font-semibold text-[#E6C775] ${textClass}`}
              >
                {data.hero.dateDisplay[lang]}
              </p>
              <p className={`text-sm text-white/90 ${textClass}`}>
                {data.hero.muhurtham[lang]}
              </p>
              <p className={`text-xs text-white/75 pt-1 ${textClass}`}>
                {data.hero.sadyaNote[lang]}
              </p>
            </div>
          </div>
        )}

        {activeSlide === 2 && (
          <div className='space-y-3'>
            <h2
              className={`text-center text-2xl font-semibold text-[#E6C775] ${
                isMl ? 'lang-ml' : 'font-serif'
              }`}
            >
              {isMl ? 'ആഘോഷങ്ങൾ' : 'Celebrations'}
            </h2>
            {data.events.map(evt => (
              <div
                key={evt.id}
                className='rounded-2xl bg-black/60 border border-white/15 backdrop-blur-md p-4 space-y-1'
              >
                <h3 className={`font-semibold text-white ${textClass}`}>
                  {evt.title[lang]}
                </h3>
                <p
                  className={`flex items-center gap-1.5 text-xs text-white/80 ${textClass}`}
                >
                  <Calendar className='w-3.5 h-3.5 text-[#E6C775] shrink-0' />
                  {evt.dateTime[lang]}
                </p>
                <p
                  className={`flex items-center gap-1.5 text-xs text-white/80 ${textClass}`}
                >
                  <MapPin className='w-3.5 h-3.5 text-[#E6C775] shrink-0' />
                  {evt.venue[lang]}
                </p>
                {evt.mapUrl && (
                  <a
                    href={evt.mapUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-block pt-1 text-xs font-medium text-[#E6C775] underline underline-offset-4'
                  >
                    {isMl ? 'വഴി കാണുക' : 'Open Map'}
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        {activeSlide === 3 && (
          <div className='rounded-2xl bg-black/60 border border-[#C59B43]/40 backdrop-blur-md p-5 space-y-3 text-center'>
            <h2
              className={`text-2xl font-semibold text-[#E6C775] ${
                isMl ? 'lang-ml' : 'font-serif'
              }`}
            >
              {isMl ? 'സാന്നിധ്യം അറിയിക്കുക' : 'Confirm Attendance'}
            </h2>
            <p className={`text-xs text-white/80 ${textClass}`}>
              {isMl
                ? 'നിങ്ങളുടെ മറുപടി WhatsApp വഴി അറിയിക്കാം'
                : 'Let the family know via WhatsApp'}
            </p>
            <div className='space-y-2 pt-2'>
              <button
                type='button'
                onClick={() => handleWhatsAppRSVP('Joyfully Attending')}
                className='w-full flex items-center justify-center gap-2 rounded-xl bg-[#C59B43] text-[#2C241E] font-semibold py-2.5 text-sm'
              >
                <MessageCircle className='w-4 h-4' />
                {isMl ? 'പങ്കെടുക്കും (WhatsApp)' : 'Joyfully Attending'}
              </button>
              <button
                type='button'
                onClick={() =>
                  handleWhatsAppRSVP('Unable to attend, sending warm wishes')
                }
                className='w-full rounded-xl border border-white/30 py-2 text-xs text-white/90'
              >
                {isMl ? 'പങ്കെടുക്കാൻ കഴിയില്ല' : 'Unable to Attend'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
