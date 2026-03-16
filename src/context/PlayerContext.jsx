import { createContext, useEffect, useRef, useState } from "react"
import { songsData } from "../assets/assets"

export const PlayerContext = createContext()

const PlayerContextProvider = ({ children }) => {
  const audioRef = useRef(null)
  const seekBg = useRef(null)
  const seekBar = useRef(null)
  const volumeRef = useRef(null)

  const [track, setTrack] = useState(songsData[0])
  const [playStatus, setPlayStatus] = useState(false)
  const [time, setTime] = useState({
    currentTime: { second: 0, minute: 0 },
    totalTime: { second: 0, minute: 0 },
  })

  const play = () => {
    if (audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.error("Failed to play audio:", err)
        setPlayStatus(false)
      })
      setPlayStatus(true)
    }
  }

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      setPlayStatus(false)
    }
  }

  const playWithId = (id) => {
    setTrack(songsData[id])
    setPlayStatus(true)
  }

  const previous = () => {
    if (track.id > 0) {
      setTrack(songsData[track.id - 1])
      setPlayStatus(true)
    }
  }

  const next = () => {
    if (track.id < songsData.length - 1) {
      setTrack(songsData[track.id + 1])
      setPlayStatus(true)
    }
  }

  const seekSong = (e) => {
    if (!seekBg.current || !audioRef.current || !audioRef.current.duration) return
    
    const seekPosition = (e.nativeEvent.offsetX / seekBg.current.offsetWidth) * audioRef.current.duration
    const clampedPosition = Math.max(0, Math.min(seekPosition, audioRef.current.duration))
    audioRef.current.currentTime = clampedPosition
  }

  const setVolume = (e) => {
    const volume = e.target.value / 100
    audioRef.current.volume = volume
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleTimeUpdate = () => {
      if (audio.duration) {
        const currentMinute = Math.floor(audio.currentTime / 60)
        const currentSecond = Math.floor(audio.currentTime % 60)
        const totalMinute = Math.floor(audio.duration / 60)
        const totalSecond = Math.floor(audio.duration % 60)

        if (seekBar.current) {
          seekBar.current.style.width =
            Math.floor((audio.currentTime / audio.duration) * 100) + "%"
        }

        setTime({
          currentTime: { second: currentSecond, minute: currentMinute },
          totalTime: { second: totalSecond, minute: totalMinute },
        })
      }
    }

    const handleError = (e) => {
      console.error("Audio playback error:", e)
      setPlayStatus(false)
    }

    const handleLoadedData = () => {
      if (playStatus) {
        audio.play().catch((err) => {
          console.error("Failed to play audio:", err)
          setPlayStatus(false)
        })
      }
    }

    audio.addEventListener("timeupdate", handleTimeUpdate)
    audio.addEventListener("error", handleError)
    audio.addEventListener("loadeddata", handleLoadedData)
    
    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate)
      audio.removeEventListener("error", handleError)
      audio.removeEventListener("loadeddata", handleLoadedData)
    }
  }, [audioRef, playStatus])

  const contextValue = {
    audioRef,
    seekBg,
    seekBar,
    volumeRef,
    track,
    setTrack,
    playStatus,
    setPlayStatus,
    time,
    setTime,
    play,
    pause,
    playWithId,
    previous,
    next,
    seekSong,
    setVolume,
  }

  return (
    <PlayerContext.Provider value={contextValue}>
      {children}
    </PlayerContext.Provider>
  )
}

export default PlayerContextProvider
