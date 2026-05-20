import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom"

import { useState } from "react"

import Home from "./pages/Home"
import Forecast from "./pages/Forecast"
import Analysis from "./pages/Analysis"
import About from "./pages/About"
import Welcome from "./pages/Welcome"

function Navbar() {
  const location = useLocation()

  // Hide navbar on welcome page
  if (location.pathname === "/") {
    return null
  }

  return (
    <nav
      style={{
        display: "flex",

        justifyContent:
          "space-between",

        alignItems: "center",

        padding: "20px 30px",

        flexWrap: "wrap",

        gap: "15px",

        background:
          "rgba(255,255,255,0.08)",

        backdropFilter:
          "blur(12px)",

        position: "sticky",

        top: 0,

        zIndex: 1000,

        borderBottom:
          "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <h2
        style={{
          margin: 0,

          fontSize: "38px",

          fontWeight: "600",
        }}
      >
        ☁ WeatherApp
      </h2>

      <div
        style={{
          display: "flex",

          gap: "18px",

          flexWrap: "wrap",

          justifyContent:
            "center",
        }}
      >
        {[
          {
            path: "/home",
            name: "Home",
          },

          {
            path: "/forecast",
            name: "Forecast",
          },

          {
            path: "/analysis",
            name: "Analysis",
          },

          {
            path: "/about",
            name: "About",
          },
        ].map((item, index) => (
          <Link
            key={index}

            to={item.path}

            style={{
              color: "white",

              textDecoration:
                "none",

              fontWeight: "500",

              padding:
                "10px 18px",

              borderRadius:
                "14px",

              background:
                location.pathname ===
                item.path
                  ? "rgba(255,255,255,0.12)"
                  : "transparent",

              transition:
                "0.3s",
            }}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </nav>
  )
}

function App() {

  // SHARED CITY STATE
  const [city, setCity] =
    useState("Hyderabad")

  return (
    <>
      <div className="background-blur blur1"></div>

      <div className="background-blur blur2"></div>

      <div className="particles">
        {[...Array(40)].map(
          (_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${
                  Math.random() *
                  100
                }%`,

                animationDuration: `${
                  10 +
                  Math.random() *
                    20
                }s`,

                animationDelay: `${
                  Math.random() *
                  10
                }s`,
              }}
            />
          )
        )}
      </div>

      <BrowserRouter>
        <div
          style={{
            minHeight: "100vh",

            background:
              "linear-gradient(to right, #0f172a, #1e3a8a)",

            color: "white",
          }}
        >
          <Navbar />

          <Routes>

            <Route
              path="/"
              element={<Welcome />}
            />

            <Route
              path="/home"
              element={
                <Home
                  city={city}
                  setCity={setCity}
                />
              }
            />

            <Route
              path="/forecast"
              element={
                <Forecast
                  city={city}
                />
              }
            />

            <Route
              path="/analysis"
              element={
                <Analysis
                  city={city}
                />
              }
            />

            <Route
              path="/about"
              element={<About />}
            />

          </Routes>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App