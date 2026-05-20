import {
  useEffect,
  useState,
} from "react"

function Forecast({ city }) {
  const [forecast, setForecast] =
    useState([])

  const [hourlyForecast,
    setHourlyForecast] =
    useState([])

  const API_KEY =
    "8b4e5ca79de78cca123eaa164de59607"

  useEffect(() => {
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
    )
      .then((res) => res.json())

      .then((data) => {

        // REAL 5-DAY FORECAST
        const dailyForecast =
          data.list.filter(
            (item) =>
              item.dt_txt.includes(
                "12:00:00"
              )
          )

        setForecast(
          dailyForecast.slice(0, 5)
        )

        // REAL HOURLY FORECAST
        setHourlyForecast(
          data.list.slice(0, 12)
        )
      })
  }, [])

  const cardStyle = {
    background:
      "rgba(255,255,255,0.08)",

    backdropFilter: "blur(15px)",

    border:
      "1px solid rgba(255,255,255,0.15)",

    borderRadius: "24px",

    padding: "30px",

    width: "240px",

    textAlign: "center",

    boxShadow:
      "0 8px 32px rgba(0,0,0,0.25)",

    transition:
      "transform 0.3s ease, box-shadow 0.3s ease",

    cursor: "pointer",

    position: "relative",

    overflow: "hidden",
  }

  return (
    <div className="premium-page">

      <div className="page-glow">

        {[...Array(70)].map(
          (_, i) => (
            <div
              key={i}

              className="bokeh"

              style={{
                width: `${
                  8 +
                  Math.random() *
                    25
                }px`,

                height: `${
                  8 +
                  Math.random() *
                    25
                }px`,

                left: `${
                  Math.random() *
                  100
                }%`,

                animationDuration: `${
                  8 +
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

      <h1
        style={{
          textAlign: "center",

          marginBottom: "50px",

          fontSize: "48px",

          fontWeight: "600",

          position: "relative",

          zIndex: 1,
        }}
      >
        5-Day Forecast
      </h1>

      {/* HOURLY FORECAST */}

      <div
        style={{
          display: "flex",

          gap: "18px",

          overflowX: "auto",

          paddingBottom: "15px",

          marginBottom: "40px",
        }}
      >
        {hourlyForecast.map(
          (item, index) => (
            <div
              key={index}

              className="premium-card"

              style={{
                minWidth: "140px",

                textAlign: "center",
              }}
            >
              <h3>
                {new Date(
                  item.dt_txt
                ).toLocaleTimeString([], {
                  hour: "2-digit",

                  minute: "2-digit",
                })}
              </h3>

              <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                alt=""
              />

              <h2>
                {Math.round(
                  item.main.temp
                )}
                °C
              </h2>

              <p>
                {
                  item.weather[0]
                    .main
                }
              </p>
            </div>
          )
        )}
      </div>

      {/* REAL 5 DAY FORECAST */}

      <div
        style={{
          display: "flex",

          gap: "25px",

          justifyContent: "center",

          flexWrap: "wrap",

          position: "relative",

          zIndex: 1,
        }}
      >
        {forecast.map(
          (item, index) => (
            <div
              key={index}

              style={cardStyle}

              onMouseEnter={(
                e
              ) => {
                e.currentTarget.style.transform =
                  "translateY(-10px) scale(1.03)"

                e.currentTarget.style.boxShadow =
                  "0 0 40px rgba(255,255,255,0.22)"
              }}

              onMouseLeave={(
                e
              ) => {
                e.currentTarget.style.transform =
                  "translateY(0px) scale(1)"

                e.currentTarget.style.boxShadow =
                  "0 8px 32px rgba(0,0,0,0.25)"
              }}
            >
              <div
                style={{
                  position:
                    "absolute",

                  inset: 0,

                  background:
                    "linear-gradient(to bottom right, rgba(255,255,255,0.08), transparent)",

                  pointerEvents:
                    "none",
                }}
              />

              <h2
                style={{
                  marginBottom:
                    "10px",

                  fontSize: "24px",

                  position:
                    "relative",

                  zIndex: 1,
                }}
              >
                {new Date(
                  item.dt_txt
                ).toLocaleDateString(
                  "en-US",
                  {
                    weekday:
                      "long",
                  }
                )}
              </h2>

              <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                alt="weather icon"

                style={{
                  position:
                    "relative",

                  zIndex: 1,
                }}
              />

              <h1
                style={{
                  fontSize: "52px",

                  margin:
                    "10px 0",

                  position:
                    "relative",

                  zIndex: 1,
                }}
              >
                {Math.round(
                  item.main.temp
                )}
                °C
              </h1>

              <p
                style={{
                  fontSize: "20px",

                  marginBottom:
                    "20px",

                  position:
                    "relative",

                  zIndex: 1,
                }}
              >
                {
                  item.weather[0]
                    .main
                }
              </p>

              <div
                style={{
                  display: "flex",

                  flexDirection:
                    "column",

                  gap: "10px",

                  fontSize: "16px",

                  opacity: 0.9,

                  position:
                    "relative",

                  zIndex: 1,
                }}
              >
                <p>
                  💧 Humidity:
                  {" "}
                  {
                    item.main
                      .humidity
                  }
                  %
                </p>

                <p>
                  🌬 Wind:
                  {" "}
                  {
                    item.wind
                      .speed
                  }
                  km/h
                </p>

                <p>
                  🌡 Feels Like:
                  {" "}
                  {Math.round(
                    item.main
                      .feels_like
                  )}
                  °C
                </p>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  )
}

export default Forecast