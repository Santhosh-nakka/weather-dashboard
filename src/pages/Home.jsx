
import { useState } from "react"

import { FaMicrophone } from "react-icons/fa6"

import WeatherMap from "../components/WeatherMap"
import WeatherEffects from "../components/WeatherEffects"

function Home({ city, setCity }) {
  
  const [suggestions, setSuggestions] =
  useState([])
  const [weather, setWeather] = useState(null)
  const [hourlyForecast,
  setHourlyForecast] =
  useState([])

  const [airQuality, setAirQuality] =
    useState(null)

  const [error, setError] = useState("")

  const [loading, setLoading] =
    useState(false)

  const [history, setHistory] =
    useState([])
    const [favorites, setFavorites] =
  useState(
    JSON.parse(
      localStorage.getItem(
        "favorites"
      )
    ) || []
  )

  const API_KEY =
    "8b4e5ca79de78cca123eaa164de59607"

  const cardStyle = {
    background:
      "rgba(255,255,255,0.1)",

    backdropFilter: "blur(15px)",

    padding: "25px",

    borderRadius: "20px",

    border:
      "1px solid rgba(255,255,255,0.2)",

    transition:
  "transform 0.3s ease, box-shadow 0.3s ease",

    boxShadow:
      "0 8px 32px rgba(0,0,0,0.25)",

    cursor: "pointer",
transform: "translateY(0px)",

    position: "relative",

    overflow: "hidden",
  }

  const getCurrentLocationWeather = () => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat =
          position.coords.latitude

        const lon =
          position.coords.longitude

        setLoading(true)

        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        )

        const data =
          await response.json()

        setWeather(data)

        const airResponse =
          await fetch(
            `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
          )

        const airData =
          await airResponse.json()

        setAirQuality(
          airData.list[0].main.aqi
        )

        setLoading(false)
      }
    )
  }

  const handleSearch = async () => {
    if (city === "") return

    setLoading(true)

    setError("")

    setWeather(null)

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    )

    const data = await response.json()

    setLoading(false)

    if (!data.main) {
      setError("City not found")

      return
    }

    setWeather(data)
    const forecastResponse =
  await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
  )

const forecastData =
  await forecastResponse.json()

setHourlyForecast(
  forecastData.list.slice(0, 8)
)

    const airResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/air_pollution?lat=${data.coord.lat}&lon=${data.coord.lon}&appid=${API_KEY}`
    )

    const airData =
      await airResponse.json()

    setAirQuality(
      airData.list[0].main.aqi
    )

    setHistory((prev) => [
      city,
      ...prev.filter(
        (item) =>
          item.toLowerCase() !==
          city.toLowerCase()
      ),
    ].slice(0, 5))
  }
const startVoiceSearch = () => {
  const recognition =
    new window.webkitSpeechRecognition()

  recognition.lang = "en-US"

  recognition.start()

  recognition.onresult = (event) => {
    const transcript =
      event.results[0][0].transcript

    setCity(transcript)
  }
}
const weatherCondition =
  weather?.weather?.[0]?.main
  const currentTime =
  weather?.dt

const sunrise =
  weather?.sys?.sunrise

const sunset =
  weather?.sys?.sunset

const isNight =
  currentTime &&
  sunrise &&
  sunset &&
  (
    currentTime < sunrise ||
    currentTime > sunset
  )

const dynamicBackground =
  weatherCondition === "Clear"
    ? "linear-gradient(to right, #f59e0b, #f97316)"

    : weatherCondition === "Clouds"
    ? "linear-gradient(to right, #475569, #1e293b)"

    : weatherCondition === "Rain"
    ? "linear-gradient(to right, #0f172a, #334155)"

    : weatherCondition ===
      "Thunderstorm"
    ? "linear-gradient(to right, #111827, #312e81)"

    : weatherCondition === "Snow"
    ? "linear-gradient(to right, #93c5fd, #dbeafe)"

    : isNight
? "linear-gradient(to right, #020617, #0f172a)"
: "linear-gradient(to right, #0f172a, #1e3a8a)"
const addFavorite = () => {
  if (
    city &&
    !favorites.includes(city)
  ) {
    const updatedFavorites = [
      ...favorites,
      city,
    ]

    setFavorites(
      updatedFavorites
    )

    localStorage.setItem(
      "favorites",

      JSON.stringify(
        updatedFavorites
      )
    )
  }
}
  return (
    <>
    {weather?.weather?.[0]?.main ===
  "Clouds" && (
  <div className="cloud-container">
    {[...Array(6)].map(
      (_, i) => (
        <div
          key={i}
          className="cloud"
          style={{
            top: `${
              Math.random() * 60
            }%`,

            animationDuration: `${
              25 +
              Math.random() * 20
            }s`,

            animationDelay: `${
              Math.random() * 10
            }s`,

            transform: `scale(${
              0.7 +
              Math.random()
            })`,
          }}
        ></div>
      )
    )}
  </div>
)}
{weather?.weather?.[0]?.main ===
  "Snow" && (
  <div className="snow-container">
    {[...Array(80)].map(
      (_, i) => (
        <div
          key={i}
          className="snowflake"
          style={{
            left: `${
              Math.random() * 100
            }%`,

            animationDuration: `${
              5 +
              Math.random() * 5
            }s`,

            animationDelay: `${
              Math.random() * 5
            }s`,

            width: `${
              5 +
              Math.random() * 10
            }px`,

            height: `${
              5 +
              Math.random() * 10
            }px`,
          }}
        ></div>
      )
    )}
  </div>
)}
    {(
  weather?.weather?.[0]?.main ===
    "Rain" ||

  weather?.weather?.[0]?.main ===
    "Drizzle" ||

  weather?.weather?.[0]?.main ===
    "Thunderstorm"
) && (
  <div className="rain-container">
    {[...Array(120)].map(
      (_, i) => (
        <div
          key={i}
          className="rain-drop"
          style={{
            left: `${
              Math.random() * 100
            }%`,

            animationDuration: `${
              0.5 +
              Math.random()
            }s`,

            animationDelay: `${
              Math.random() * 2
            }s`,
          }}
        ></div>
      )
    )}
  </div>
)}
  {(
  weather?.weather?.[0]?.main ===
    "Thunderstorm" ||

  weather?.weather?.[0]?.main ===
    "Rain"
) && (
    <div className="lightning-flash"></div>
  )}
    <div
      style={{
        minHeight: "85vh",

        background: dynamicBackground,
        padding:
          window.innerWidth < 768
            ? "20px"
            : "40px",

        color: "white",

        position: "relative",

        zIndex: 1,
      }}
    >
      
      {weather && (
        <WeatherEffects
          condition={
            weather.weather[0].main
          }
          temp={weather.main.temp}
        />
      )}

      <div
        style={{
          display: "flex",

          gap: "30px",

          flexWrap: "wrap",

          justifyContent: "center",
        }}
      >
        <div
          style={{
            flex: 1,

            minWidth: "350px",

            maxWidth: "550px",

            background:
              "rgba(255,255,255,0.1)",

            backdropFilter:
              "blur(15px)",

            padding:
              window.innerWidth < 768
                ? "20px"
                : "35px",

            borderRadius: "25px",

            border:
              "1px solid rgba(255,255,255,0.2)",

            boxShadow:
              "0 8px 32px rgba(0,0,0,0.3)",
              position: "relative",

overflow: "hidden",

transition: "0.4s ease",
          }}
          onMouseEnter={(e) => {
  e.currentTarget.style.transform =
    "translateY(-6px)"

  e.currentTarget.style.boxShadow =
    "0 0 40px rgba(255,255,255,0.15)"
}}

onMouseLeave={(e) => {
  e.currentTarget.style.transform =
    "translateY(0px)"

  e.currentTarget.style.boxShadow =
    "0 8px 32px rgba(0,0,0,0.3)"
}}
        >
          <h1
            style={{
              fontSize: "42px",

              marginBottom: "25px",
            }}
          >
            Weather Dashboard
          </h1>

         <div
  style={{
    display: "flex",

    gap: "10px",

    flexWrap: "wrap",

    marginBottom: "25px",
  }}
>
            <input
              type="text"
              placeholder="Enter city"
              value={city}
              onChange={(e) => {
  setCity(e.target.value)

  const cities = [
    "Hyderabad",
    "Delhi",
    "Mumbai",
    "Chennai",
    "Bangalore",
    "Kolkata",
    "London",
    "Tokyo",
    "New York",
    "Paris",
  ]

  const filtered =
    cities.filter((item) =>
      item
        .toLowerCase()
        .includes(
          e.target.value.toLowerCase()
        )
    )

  setSuggestions(filtered)
}}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch()
                }
              }}
              style={{
                flex: 1,

                padding: "14px",

                borderRadius: "12px",

                border: "none",

                outline: "none",

                fontSize: "16px",
              }}
            />

            <button
              onClick={handleSearch}
              style={{
                padding: "14px 20px",

                border: "none",

                borderRadius: "12px",

                background: "#2563eb",

                color: "white",

                fontWeight: "600",

                cursor: "pointer",

                boxShadow:
                  "0 0 20px rgba(37,99,235,0.5)",
              }}
            >
              Search
            </button>
            <button
  onClick={addFavorite}

  style={{
    padding: "14px 18px",

    border: "none",

    borderRadius: "12px",

    background:
      "linear-gradient(to right, #f59e0b, #f97316)",

    color: "white",

    fontWeight: "600",

    cursor: "pointer",
  }}
>
  ⭐
</button>
<button
  onClick={startVoiceSearch}

  style={{
    padding: "14px 18px",

    border: "none",

    borderRadius: "12px",

    background:
      "linear-gradient(to right, #2563eb, #9333ea)",

    color: "white",

    fontWeight: "600",

    cursor: "pointer",

    boxShadow:
      "0 0 20px rgba(147,51,234,0.5)",
  }}
>
  <FaMicrophone />
</button>
            <button
              onClick={
                getCurrentLocationWeather
              }
              style={{
                padding: "14px 20px",

                border: "none",

                borderRadius: "12px",

                background: "#9333ea",

                color: "white",

                fontWeight: "600",

                cursor: "pointer",

                boxShadow:
                  "0 0 20px rgba(147,51,234,0.5)",
              }}
            >
              📍 My Location
            </button>
          </div>
{favorites.length > 0 && (
  <div
    style={{
      marginTop: "20px",

      display: "flex",

      gap: "10px",

      flexWrap: "wrap",
    }}
  >
    {favorites.map(
      (item, index) => (
        <button
          key={index}

          onClick={() => {
            setCity(item)
          }}

          style={{
            padding:
              "10px 16px",

            border: "none",

            borderRadius:
              "12px",

            background:
              "rgba(255,255,255,0.1)",

            color: "white",

            cursor: "pointer",
          }}
        >
          ⭐ <>
  {item}

  <span
    onClick={(e) => {
      e.stopPropagation()

      const updated =
        favorites.filter(
          (fav) =>
            fav !== item
        )

      setFavorites(updated)

      localStorage.setItem(
        "favorites",
        JSON.stringify(updated)
      )
    }}

    style={{
      marginLeft: "10px",

      color: "red",

      cursor: "pointer",

      fontWeight: "bold",
    }}
  >
    ✕
  </span>
</>
        </button>
      )
    )}
  </div>
)}
          {history.length > 0 && (
            <div
              style={{
                width: "100%",

                marginTop: "10px",

                marginBottom: "20px",

                background:
                  "rgba(255,255,255,0.1)",

                backdropFilter:
                  "blur(15px)",

                borderRadius: "14px",

                overflow: "hidden",

                border:
                  "1px solid rgba(255,255,255,0.15)",
              }}
            >
              {history.map(
                (item, index) => (
                  <div
                    key={index}
                    onClick={() =>
                      setCity(item)
                    }
                    style={{
                      padding: "14px",

                      cursor: "pointer",

                      borderBottom:
                        "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    🔍 {item}
                  </div>
                )
              )}
            </div>
          )}

          {loading && <p>Loading...</p>}

          {error && (
            <p
              style={{
                color: "#ff6b6b",
              }}
            >
              {error}
            </p>
          )}

          {weather && weather.main && (
            <div>
              <h2>{weather.name}</h2>

              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather icon"
              />

              <h1
                style={{
                  fontSize:
                    window.innerWidth < 768
                      ? "52px"
                      : "72px",

                  marginBottom: "10px",
                }}
              >
                {weather.main.temp} °C
              </h1>

              <p
                style={{
                  fontSize: "22px",

                  marginBottom: "25px",
                }}
              >
                {weather.weather[0].main}
              </p>
            </div>
          )}
        </div>

        <div
          style={{
            display: "grid",

            gridTemplateColumns:
              "repeat(2, 1fr)",

            gap: "20px",

            width: "580px",
          }}
        >
          <div
  style={cardStyle}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform =
      "translateY(-8px)"

    e.currentTarget.style.boxShadow =
      "0 0 30px rgba(255,255,255,0.2)"
  }}

  onMouseLeave={(e) => {
    e.currentTarget.style.transform =
      "translateY(0px)"

    e.currentTarget.style.boxShadow =
      "0 8px 32px rgba(0,0,0,0.25)"
  }}
>
            <h3>Humidity</h3>

            <h1>
              {weather
                ? weather.main.humidity
                : "--"}
              %
            </h1>
          </div>

          <div
  style={cardStyle}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform =
      "translateY(-8px)"

    e.currentTarget.style.boxShadow =
      "0 0 30px rgba(255,255,255,0.2)"
  }}

  onMouseLeave={(e) => {
    e.currentTarget.style.transform =
      "translateY(0px)"

    e.currentTarget.style.boxShadow =
      "0 8px 32px rgba(0,0,0,0.25)"
  }}
>
            <h3>Wind Speed</h3>

            <h1>
              {weather
                ? weather.wind.speed
                : "--"}
              km/h
            </h1>
          </div>

          <div
  style={cardStyle}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform =
      "translateY(-8px)"

    e.currentTarget.style.boxShadow =
      "0 0 30px rgba(255,255,255,0.2)"
  }}

  onMouseLeave={(e) => {
    e.currentTarget.style.transform =
      "translateY(0px)"

    e.currentTarget.style.boxShadow =
      "0 8px 32px rgba(0,0,0,0.25)"
  }}
>
            <h3>Condition</h3>

            <h1>
              {weather
                ? weather.weather[0].main
                : "--"}
            </h1>
          </div>

          <div
  style={cardStyle}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform =
      "translateY(-8px)"

    e.currentTarget.style.boxShadow =
      "0 0 30px rgba(255,255,255,0.2)"
  }}

  onMouseLeave={(e) => {
    e.currentTarget.style.transform =
      "translateY(0px)"

    e.currentTarget.style.boxShadow =
      "0 8px 32px rgba(0,0,0,0.25)"
  }}
>
            <h3>🌅 Sunrise</h3>

            <h1>
              {weather
                ? new Date(
                    weather.sys.sunrise *
                      1000
                  ).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "--"}
            </h1>
          </div>

          <div
  style={cardStyle}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform =
      "translateY(-8px)"

    e.currentTarget.style.boxShadow =
      "0 0 30px rgba(255,255,255,0.2)"
  }}

  onMouseLeave={(e) => {
    e.currentTarget.style.transform =
      "translateY(0px)"

    e.currentTarget.style.boxShadow =
      "0 8px 32px rgba(0,0,0,0.25)"
  }}
>
            <h3>🌇 Sunset</h3>

            <h1>
              {weather
                ? new Date(
                    weather.sys.sunset *
                      1000
                  ).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "--"}
            </h1>
          </div>

          <div
  style={cardStyle}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform =
      "translateY(-8px)"

    e.currentTarget.style.boxShadow =
      "0 0 30px rgba(255,255,255,0.2)"
  }}

  onMouseLeave={(e) => {
    e.currentTarget.style.transform =
      "translateY(0px)"

    e.currentTarget.style.boxShadow =
      "0 8px 32px rgba(0,0,0,0.25)"
  }}
>
            <h3>🌿 Air Quality</h3>

            <h1>
              {airQuality === 1
                ? "Good"
                : airQuality === 2
                ? "Fair"
                : airQuality === 3
                ? "Moderate"
                : airQuality === 4
                ? "Poor"
                : airQuality === 5
                ? "Very Poor"
                : "--"}
            </h1>
          </div>
        </div>
      </div>

      {weather && (
        <div
         style={{
  marginTop: "40px",

  background:
    "rgba(255,255,255,0.08)",

  backdropFilter: "blur(15px)",

  borderRadius: "25px",

  padding: "20px",

  border:
    "1px solid rgba(255,255,255,0.15)",

  boxShadow:
    "0 8px 32px rgba(0,0,0,0.25)",
}}
        >
          <WeatherMap
            lat={weather.coord.lat}
            lon={weather.coord.lon}
            city={weather.name}
          />
        </div>
      )}
        </div>
  </>
)
}

export default Home

