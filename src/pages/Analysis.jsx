import {
  useEffect,
  useState,
} from "react"

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts"

function Analysis({ city }) {

  const [data, setData] =
    useState([])

  const [currentWeather,
    setCurrentWeather] =
    useState(null)

  const API_KEY =
    "8b4e5ca79de78cca123eaa164de59607"

  useEffect(() => {

    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
    )
      .then((res) =>
        res.json()
      )

      .then((result) => {

        setCurrentWeather(
          result.list[0]
        )

        const formattedData =
          result.list
            .slice(0, 7)

            .map((item) => ({
              day:
                new Date(
                  item.dt_txt
                ).toLocaleDateString(
                  "en-US",
                  {
                    weekday:
                      "short",
                  }
                ),

              temp:
                Math.round(
                  item.main.temp
                ),

              humidity:
                item.main
                  .humidity,

              wind:
                item.wind
                  .speed,
            }))

        setData(formattedData)
      })

  }, [city])

  const cardStyle = {
    background:
      "rgba(255,255,255,0.08)",

    backdropFilter:
      "blur(15px)",

    border:
      "1px solid rgba(255,255,255,0.15)",

    borderRadius: "24px",

    padding: "30px",

    textAlign: "center",

    transition:
      "transform 0.3s ease, box-shadow 0.3s ease",

    boxShadow:
      "0 8px 32px rgba(0,0,0,0.25)",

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

          position: "relative",

          zIndex: 1,
        }}
      >
        Weather Analysis
      </h1>

      {/* REAL ANALYSIS CARDS */}

      <div
        style={{
          display: "grid",

          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",

          gap: "25px",

          marginBottom: "40px",

          position: "relative",

          zIndex: 1,
        }}
      >

        {[
          {
            title:
              "Average Temp",

            value:
              `${Math.round(
                currentWeather
                  ?.main?.temp || 0
              )}°C`,
          },

          {
            title:
              "Humidity",

            value:
              `${currentWeather
                ?.main?.humidity || 0}%`,
          },

          {
            title:
              "Wind Speed",

            value:
              `${Math.round(
                currentWeather
                  ?.wind?.speed || 0
              )} km/h`,
          },

          {
            title:
              "Pressure",

            value:
              `${currentWeather
                ?.main?.pressure || 0}`,
          },

        ].map((item, index) => (
          <div
            key={index}

            style={cardStyle}

            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-10px)"

              e.currentTarget.style.boxShadow =
                "0 0 40px rgba(255,255,255,0.22)"
            }}

            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0px)"

              e.currentTarget.style.boxShadow =
                "0 8px 32px rgba(0,0,0,0.25)"
            }}
          >

            <h2
              style={{
                marginBottom:
                  "15px",
              }}
            >
              {item.title}
            </h2>

            <h1
              style={{
                fontSize: "52px",
              }}
            >
              {item.value}
            </h1>

          </div>
        ))}

      </div>

      {/* TEMPERATURE CHART */}

      <div
        className="premium-card"

        style={{
          height: "450px",

          marginBottom: "40px",

          position: "relative",

          zIndex: 1,
        }}
      >

        <h2
          style={{
            marginBottom: "30px",

            textAlign: "center",
          }}
        >
          Weekly Temperature Trend
        </h2>

        <ResponsiveContainer
          width="100%"
          height="90%"
        >

          <LineChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.1)"
            />

            <XAxis
              dataKey="day"
              stroke="white"
            />

            <YAxis stroke="white" />

            <Tooltip />

            <Line
              type="monotone"

              dataKey="temp"

              stroke="#60a5fa"

              strokeWidth={4}

              dot={{
                r: 6,
              }}

              activeDot={{
                r: 9,
              }}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

      {/* HUMIDITY CHART */}

      <div
        className="premium-card"

        style={{
          height: "450px",

          position: "relative",

          zIndex: 1,
        }}
      >

        <h2
          style={{
            marginBottom: "30px",

            textAlign: "center",
          }}
        >
          Humidity Trend
        </h2>

        <ResponsiveContainer
          width="100%"
          height="90%"
        >

          <BarChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.1)"
            />

            <XAxis
              dataKey="day"
              stroke="white"
            />

            <YAxis stroke="white" />

            <Tooltip />

            <Bar
              dataKey="humidity"

              fill="#4ade80"

              radius={[10, 10, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  )
}

export default Analysis