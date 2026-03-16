import { useEffect, useRef } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import DisplayHome from "./DisplayHome"
import DisplayAlbum from "./DisplayAlbum"
import { albumsData } from "../assets/assets"

const Display = () => {
  const displayRef = useRef()
  const location = useLocation()

  const isAlbum = location.pathname.includes("album")
  const albumId = isAlbum ? location.pathname.split("/").pop() : ""
  const bgColor =
    isAlbum && albumsData[Number(albumId)]
      ? albumsData[Number(albumId)].bgColor
      : "#121212"

  useEffect(() => {
    if (displayRef.current) {
      if (isAlbum) {
        displayRef.current.style.background = `linear-gradient(180deg, ${bgColor} 0%, ${bgColor}99 15%, #121212 40%)`
      } else {
        displayRef.current.style.background = `linear-gradient(180deg, #1a1a2e 0%, #121212 20%)`
      }
    }
  }, [isAlbum, bgColor, location.pathname])

  return (
    <div
      ref={displayRef}
      className="flex-1 rounded-lg text-white overflow-y-auto overflow-x-hidden transition-all duration-700 ease-in-out"
      style={{ background: "#121212" }}
    >
      <div className="px-6 pt-4 pb-6 min-w-0">
        <Routes>
          <Route path="/" element={<DisplayHome />} />
          <Route path="/album/:id" element={<DisplayAlbum />} />
        </Routes>
      </div>
    </div>
  )
}

export default Display
