function About() {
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

        {[...Array(12)].map(
          (_, i) => (
            <div
              key={`line-${i}`}
              className="spark-line"
              style={{
                top: `${
                  Math.random() *
                  100
                }%`,

                left: `${
                  Math.random() *
                  100
                }%`,

                animationDuration: `${
                  6 +
                  Math.random() *
                    6
                }s`,

                animationDelay: `${
                  Math.random() *
                  8
                }s`,
              }}
            />
          )
        )}
      </div>

      <div
        style={{
          display: "flex",

          justifyContent:
            "center",

          alignItems: "center",

          minHeight: "80vh",

          position: "relative",

          zIndex: 1,
        }}
      >
        <div
          className="premium-card"

          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "translateY(-10px)"

            e.currentTarget.style.boxShadow =
              "0 0 45px rgba(255,255,255,0.22)"
          }}

          onMouseLeave={(e) => {
            e.currentTarget.style.transform =
              "translateY(0px)"

            e.currentTarget.style.boxShadow =
              "0 8px 32px rgba(0,0,0,0.25)"
          }}

          style={{
            maxWidth: "950px",

            textAlign: "center",

            padding: "55px",

            position: "relative",

            overflow: "hidden",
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

          <h1
            style={{
              fontSize: "56px",

              marginBottom: "25px",

              position:
                "relative",

              zIndex: 1,
            }}
          >
            About WeatherApp ☁
          </h1>

          <p
            style={{
              fontSize: "20px",

              lineHeight: "1.9",

              opacity: 0.92,

              position:
                "relative",

              zIndex: 1,
            }}
          >
            WeatherApp is a modern
            cinematic weather dashboard
            built using React and
            OpenWeather API.

            It provides real-time
            weather updates,
            intelligent forecasts,
            air quality monitoring,
            weather maps,
            futuristic UI effects,
            glowing animations,
            cinematic backgrounds,
            and premium dashboard
            interactions.
          </p>

          <div
            style={{
              display: "flex",

              justifyContent:
                "center",

              gap: "20px",

              flexWrap: "wrap",

              marginTop: "40px",

              position:
                "relative",

              zIndex: 1,
            }}
          >
            {[
              "🌡 Real-Time Weather",

              "🌧 Forecast Analysis",

              "🌿 Air Quality",

              "🗺 Interactive Maps",
            ].map((item, index) => (
              <div
                key={index}

                className="premium-card"

                style={{
                  padding:
                    "18px 28px",

                  fontWeight: "500",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default About