import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "./Navbar"
import AlbumItem from "./AlbumItem"
import SongItem from "./SongItem"
import { albumsData, songsData } from "../assets/assets"

const DisplayHome = () => {
  const navigate = useNavigate()
  const [showAllSongs, setShowAllSongs] = useState(false)

  const visibleSongs = showAllSongs ? songsData : songsData.slice(0, 6)

  return (
    <div>
      <Navbar />

      {/* Filter Tabs */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "16px", marginBottom: "24px" }}>
        <button
          style={{
            backgroundColor: "white", color: "black", padding: "6px 16px",
            borderRadius: "999px", border: "none", fontSize: "13px",
            fontWeight: 700, cursor: "pointer",
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f0f0f0"}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = "white"}
        >
          All
        </button>
        {["Music", "Podcasts"].map(label => (
          <button
            key={label}
            style={{
              backgroundColor: "rgba(255,255,255,0.1)", color: "white",
              padding: "6px 16px", borderRadius: "999px", border: "none",
              fontSize: "13px", fontWeight: 600, cursor: "pointer",
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.2)"}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)"}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Featured Charts */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
          <h1 style={{ fontWeight: 700, fontSize: "22px", color: "white", margin: 0 }}>Featured Charts</h1>
          <span
            onClick={() => navigate("/album/0")}
            style={{ fontSize: "13px", color: "#a7a7a7", fontWeight: 700, cursor: "pointer", flexShrink: 0, marginLeft: "16px" }}
            onMouseEnter={e => { e.currentTarget.style.color = "white"; e.currentTarget.style.textDecoration = "underline" }}
            onMouseLeave={e => { e.currentTarget.style.color = "#a7a7a7"; e.currentTarget.style.textDecoration = "none" }}
          >
            Show all
          </span>
        </div>
        <div style={{ display: "flex", gap: "12px", overflowX: "auto", paddingBottom: "8px", scrollbarWidth: "none" }}>
          {albumsData.map(item => (
            <AlbumItem key={item.id} name={item.name} desc={item.desc} id={item.id} image={item.image} />
          ))}
        </div>
      </div>

      {/* Today's Biggest Hits */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
          <h1 style={{ fontWeight: 700, fontSize: "22px", color: "white", margin: 0 }}>Today's Biggest Hits</h1>
          <span
            onClick={() => setShowAllSongs(prev => !prev)}
            style={{ fontSize: "13px", color: "#a7a7a7", fontWeight: 700, cursor: "pointer", flexShrink: 0, marginLeft: "16px" }}
            onMouseEnter={e => { e.currentTarget.style.color = "white"; e.currentTarget.style.textDecoration = "underline" }}
            onMouseLeave={e => { e.currentTarget.style.color = "#a7a7a7"; e.currentTarget.style.textDecoration = "none" }}
          >
            {showAllSongs ? "Show less" : "Show all"}
          </span>
        </div>
        <div style={{ display: "flex", gap: "12px", overflowX: "auto", paddingBottom: "8px", scrollbarWidth: "none" }}>
          {visibleSongs.map(item => (
            <SongItem key={item.id} name={item.name} desc={item.desc} id={item.id} image={item.image} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default DisplayHome
