


import React, { useEffect, useRef, useState } from 'react'

type Chapter = { title: string; start: number } // início em segundos

type Props = {
   src: string
   poster: string
   title: string
   chapters?: Chapter[]
   captions?: string // ficheiro .vtt
}

const formatTime = (seconds: number) =>
   `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

const Icon = ({ d }: { d: string }) => (
   <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
      <path d={d} />
   </svg>
)

const PLAY = 'M8 5v14l11-7z'
const PAUSE = 'M6 5h4v14H6zm8 0h4v14h-4z'
const VOLUME = 'M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z'
const MUTED = 'M3 9v6h4l5 5V4L7 9H3zm12 .4 1.4-1.4 2.1 2.1L20.6 8 22 9.4 19.9 11.5 22 13.6 20.6 15l-2.1-2.1-2.1 2.1-1.4-1.4 2.1-2.1z'
const FULLSCREEN = 'M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z'

export default function CampusVideo({
   src,
   poster,
   title,
   chapters = [],
   captions,
}: Props) {
   const containerRef = useRef<HTMLDivElement>(null)
   const videoRef = useRef<HTMLVideoElement>(null)

   const [isPlaying, setIsPlaying] = useState(false)
   const [hasStarted, setHasStarted] = useState(false)
   const [isMuted, setIsMuted] = useState(false)
   const [showCaptions, setShowCaptions] = useState(false)
   const [currentTime, setCurrentTime] = useState(0)
   const [duration, setDuration] = useState(0)
   const [hasError, setHasError] = useState(false)

   useEffect(() => {
      if (videoRef.current?.duration) {
         setDuration(videoRef.current.duration)
      }
   }, [])

   const togglePlayback = () => {
      const video = videoRef.current
      if (!video) return

      if (video.paused) {
         video.play().catch(() => setIsPlaying(false))
      } else {
         video.pause()
      }
   }

   const seekTo = (seconds: number) => {
      if (!videoRef.current) return

      videoRef.current.currentTime = seconds
      setCurrentTime(seconds)
   }

   const toggleCaptions = () => {
      const track = videoRef.current?.textTracks[0]
      if (!track) return

      track.mode = showCaptions ? 'hidden' : 'showing'
      setShowCaptions(!showCaptions)
   }

   const toggleFullscreen = () => {
      if (document.fullscreenElement) {
         document.exitFullscreen()
      } else if (containerRef.current?.requestFullscreen) {
         containerRef.current.requestFullscreen()
      } else {
         (videoRef.current as any)?.webkitEnterFullscreen?.() // iPhone
      }
   }

   const handleKeyboard = (event: React.KeyboardEvent) => {
      if (event.target !== event.currentTarget) return

      if (event.key === ' ' || event.key === 'k') {
         event.preventDefault()
         togglePlayback()
      }

      if (event.key === 'ArrowRight') {
         seekTo(Math.min(currentTime + 5, duration))
      }

      if (event.key === 'ArrowLeft') {
         seekTo(Math.max(currentTime - 5, 0))
      }
   }

   const progress = duration ? (currentTime / duration) * 100 : 0
   const visibleChapters = chapters.filter((chapter) => chapter.start < duration)
   const activeChapter = [...chapters].reverse().find(
      (chapter) => currentTime >= chapter.start
   )

   const buttonClass =
      'grid size-11 shrink-0 place-items-center rounded-full text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#FFC62E]'

   return (
      <figure className="overflow-hidden rounded-2xl bg-[#10264A]">
         <div
            ref={containerRef}
            tabIndex={0}
            onKeyDown={handleKeyboard}
            aria-label={`Video player: ${title}`}
            className="flex flex-col bg-[#10264A] focus-visible:outline-2 focus-visible:outline-[#FFC62E]"
         >
            <div className="relative aspect-video min-h-0 bg-black in-[:fullscreen]:aspect-auto in-[:fullscreen]:flex-1">
               <video
                  ref={videoRef}
                  src={src}
                  poster={poster}
                  preload="metadata"
                  playsInline
                  onClick={togglePlayback}
                  onPlay={() => {
                     setIsPlaying(true)
                     setHasStarted(true)
                  }}
                  onPause={() => setIsPlaying(false)}
                  onTimeUpdate={(event) =>
                     setCurrentTime(event.currentTarget.currentTime)
                  }
                  onDurationChange={(event) =>
                     setDuration(event.currentTarget.duration)
                  }
                  onVolumeChange={(event) =>
                     setIsMuted(event.currentTarget.muted)
                  }
                  onError={() => setHasError(true)}
                  className="size-full cursor-pointer object-contain"
               >
                  {captions && (
                     <track
                        kind="captions"
                        src={captions}
                        srcLang="pt"
                        label="Português"
                     />
                  )}
               </video>

               {!hasStarted && !hasError && (
                  <button
                     type="button"
                     onClick={togglePlayback}
                     className="group absolute inset-0 flex items-end bg-linear-to-t from-[#10264A]/90 via-transparent p-4 text-left focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#FFC62E] md:p-10"
                  >
                     <span className="flex items-center gap-4 md:gap-6">
                        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#FFC62E] text-[#10264A] transition-transform group-hover:scale-110 motion-reduce:transition-none md:size-24 [&>svg]:size-7 md:[&>svg]:size-10">
                           <Icon d={PLAY} />
                        </span>
                        <span className="text-xl font-bold leading-tight text-white md:text-4xl">
                           {title}
                        </span>
                     </span>
                  </button>
               )}

               {hasError && (
                  <p
                     role="alert"
                     className="absolute inset-0 grid place-items-center bg-[#10264A] p-6 text-center text-white"
                  >
                     Não foi possível carregar o vídeo. Atualize a página para tentar de novo.
                  </p>
               )}
            </div>

            {/* Progress bar */}
            <div className="relative mx-5 mt-3 h-8">
               <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={currentTime}
                  onChange={(event) => seekTo(Number(event.target.value))}
                  aria-label="Video position"
                  aria-valuetext={`${formatTime(currentTime)} de ${formatTime(duration)}`}
                  className="peer absolute inset-0 z-10 w-full cursor-pointer opacity-0"
               />

               <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-white/20 peer-focus-visible:ring-2 peer-focus-visible:ring-white">
                  <div
                     className="h-full rounded-full bg-[#FFC62E]"
                     style={{ width: `${progress}%` }}
                  />

                  {visibleChapters.map((chapter) => (
                     <span
                        key={chapter.start}
                        style={{ left: `${(chapter.start / duration) * 100}%` }}
                        className={`absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#FFC62E] ${currentTime >= chapter.start
                              ? 'bg-[#FFC62E]'
                              : 'bg-[#10264A]'
                           }`}
                     />
                  ))}
               </div>
            </div>

            <div className="flex items-center gap-1 px-3 pb-3 text-white">
               <button
                  type="button"
                  onClick={togglePlayback}
                  className={buttonClass}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
               >
                  <Icon d={isPlaying ? PAUSE : PLAY} />
               </button>

               <button
                  type="button"
                  onClick={() => {
                     if (videoRef.current) {
                        videoRef.current.muted = !isMuted
                     }
                  }}
                  className={buttonClass}
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
               >
                  <Icon d={isMuted ? MUTED : VOLUME} />
               </button>

               <span className="ml-2 text-sm tabular-nums">
                  {formatTime(currentTime)} / {formatTime(duration)}
               </span>

               <div className="ml-auto flex items-center">
                  {captions && (
                     <button
                        type="button"
                        onClick={toggleCaptions}
                        aria-pressed={showCaptions}
                        className={`${buttonClass} text-sm font-bold aria-pressed:bg-white aria-pressed:text-[#10264A]`}
                        aria-label="Captions"
                     >
                        CC
                     </button>
                  )}

                  <button
                     type="button"
                     onClick={toggleFullscreen}
                     className={buttonClass}
                     aria-label="Fullscreen"
                  >
                     <Icon d={FULLSCREEN} />
                  </button>
               </div>
            </div>
         </div>

         {chapters.length > 0 && (
            <figcaption className="flex gap-2 overflow-x-auto border-t border-white/15 p-3">
               {chapters.map((chapter) => (
                  <button
                     key={chapter.start}
                     type="button"
                     aria-current={activeChapter === chapter}
                     onClick={() => {
                        seekTo(chapter.start)
                        videoRef.current?.play().catch(() => { })
                     }}
                     className="min-w-40 flex-1 rounded-md px-4 py-3 text-left text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#FFC62E] aria-current:bg-white aria-current:text-[#10264A]"
                  >
                     <span className="block font-semibold">{chapter.title}</span>
                     <span className="text-sm tabular-nums opacity-70">
                        {formatTime(chapter.start)}
                     </span>
                  </button>
               ))}
            </figcaption>
         )}
      </figure>
   )
}
