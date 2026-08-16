'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedBackground from './AnimatedBackground'

interface VideoData {
  src: string
  title: string
}

const videos: VideoData[] = [
  { src: '/hero-road.mp4', title: '非常用設備工事' },
  { src: '/hero-plant.mp4', title: '施工管理業務' },
  { src: '/hero-addon.mp4', title: '現場の空気' }
]

export default function SwitchingVideoBackground() {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const [mounted, setMounted] = useState(false)
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [useFallback, setUseFallback] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const isTransitioningRef = useRef(false)

  useEffect(() => {
    setMounted(true)
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', handleChange)
    return () => mq.removeEventListener('change', handleChange)
  }, [])

  // 動画切り替え管理（シンプル版）
  useEffect(() => {
    if (!mounted || reducedMotion) return
    
    // 全ての動画を停止
    videoRefs.current.forEach((video) => {
      if (video) {
        video.pause()
        video.currentTime = 0
      }
    })

    // 現在の動画を設定
    const currentVideo = videoRefs.current[currentVideoIndex]
    if (!currentVideo) return

    const playCurrentVideo = async () => {
      try {
        currentVideo.currentTime = 0
        await currentVideo.play()
      } catch {
        setUseFallback(true)
      }
    }

    const handleEnded = () => {
      if (!isTransitioningRef.current) {
        isTransitioningRef.current = true
        setCurrentVideoIndex(prev => (prev + 1) % videos.length)
        setTimeout(() => { isTransitioningRef.current = false }, 500)
      }
    }

    currentVideo.addEventListener('ended', handleEnded)
    
    // 動画が準備できていれば即座に再生、そうでなければ準備を待つ
    if (currentVideo.readyState >= 3) {
      playCurrentVideo()
    } else {
      const handleCanPlay = () => {
        currentVideo.removeEventListener('canplay', handleCanPlay)
        playCurrentVideo()
      }
      currentVideo.addEventListener('canplay', handleCanPlay)
    }

    return () => {
      currentVideo.removeEventListener('ended', handleEnded)
    }
  }, [mounted, currentVideoIndex, reducedMotion])

  // 動きを減らす設定のユーザーには先頭フレームを静止画として表示
  if (mounted && reducedMotion) {
    return (
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <video
          src={videos[0].src}
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ pointerEvents: 'none' }}
        />
        <div className="absolute inset-0 bg-slate-900/40" />
      </div>
    )
  }

  if (!mounted) {
    return (
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute inset-0 bg-slate-900/60" />
      </div>
    )
  }

  if (useFallback) {
    return <AnimatedBackground />
  }

  return (
    <div className="absolute inset-0 z-0">
      {/* フォールバック背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 z-0" />
      
      {/* 動画要素 */}
      {videos.map((video, index) => (
        <motion.video
          key={index}
          ref={el => { videoRefs.current[index] = el }}
          autoPlay={index === currentVideoIndex}
          muted
          playsInline
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: index === currentVideoIndex ? 1 : 0 
          }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover z-10"
          preload="metadata"
          style={{ 
            backgroundColor: 'transparent',
            pointerEvents: 'none'
          }}
        >
          <source src={video.src} type="video/mp4" />
        </motion.video>
      ))}
      
      {/* 動画オーバーレイ */}
      <div className="absolute inset-0 bg-slate-900/40 z-20" />
      

      {/* インジケーター */}
      <div className="absolute bottom-8 right-8 z-30 flex space-x-2">
        {videos.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => {
              if (!isTransitioningRef.current && index !== currentVideoIndex) {
                isTransitioningRef.current = true
                setCurrentVideoIndex(index)
                setTimeout(() => { isTransitioningRef.current = false }, 1000)
              }
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentVideoIndex 
                ? 'bg-emerald-500' 
                : 'bg-white/30 hover:bg-white/50'
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </div>
  )
}