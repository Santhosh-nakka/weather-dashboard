import { useNavigate } from "react-router-dom"

function Welcome() {
  const navigate = useNavigate()

  return (
    <div
      style={{
        minHeight: "100vh",

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        position: "relative",

        overflow: "hidden",

        background:
          "radial-gradient(circle at center, #132b6b 0%, #050d24 55%, #010615 100%)",
      }}
    >
      <div className="page-glow">
        {[...Array(90)].map(
          (_, i) => (
            <div
              key={i}
              className="bokeh"
              style={{
                width: `${
                  10 +
                  Math.random() *
                    30
                }px`,

                height: `${
                  10 +
                  Math.random() *
                    30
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

      <div
        className="premium-card"

        style={{
          width: "720px",

          padding: "70px",

          textAlign: "center",

          zIndex: 1,
        }}
      >
        <h1
          style={{
            fontSize: "72px",

            marginBottom: "25px",
          }}
        >
          ☁ WeatherApp
        </h1>

        <p
          style={{
            fontSize: "22px",

            lineHeight: "1.8",

            opacity: 0.9,

            marginBottom: "40px",
          }}
        >
          Futuristic weather dashboard
          with cinematic animations,
          glowing UI, live forecasts,
          air quality monitoring,
          and premium visual effects.
        </p>

        <button
          onClick={() =>
            navigate("/home")
          }

          style={{
            padding:
              "18px 50px",

            border: "none",

            borderRadius: "18px",

            fontSize: "22px",

            fontWeight: "600",

            cursor: "pointer",

            color: "white",

            background:
              "linear-gradient(to right, #2563eb, #9333ea)",

            boxShadow:
              "0 0 40px rgba(147,51,234,0.7)",
          }}
        >
          Enter Dashboard →
        </button>
      </div>
    </div>
  )
}

export default Welcome