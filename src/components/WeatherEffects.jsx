function WeatherEffects({ condition, temp }) {
  if (
  condition === "Thunderstorm" ||
  (condition === "Rain" && temp >= 28)
) {
  return (
    <>
      {/* Rain */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        {[...Array(120)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: "2px",
              height: "20px",
              background:
                "rgba(255,255,255,0.5)",
              left: `${Math.random() * 100}%`,
              top: `-${Math.random() * 100}px`,
              animation: `rainFall ${
                0.5 + Math.random()
              }s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* Screen Flash */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          animation: "flash 4s infinite",
          zIndex: 1,
        }}
      />

      {/* Lightning Bolt */}
      <div
        style={{
          position: "fixed",
          top: "10%",
          left: "50%",
          width: "8px",
          height: "250px",
          background: "white",
          clipPath:
            "polygon(40% 0%, 100% 0%, 60% 40%, 90% 40%, 20% 100%, 40% 60%, 10% 60%)",
          boxShadow:
            "0 0 30px white, 0 0 60px cyan",
          animation:
            "lightningBolt 4s infinite",
          zIndex: 2,
        }}
      />

      <style>
        {`
          @keyframes rainFall {
            from {
              transform: translateY(0px);
            }

            to {
              transform: translateY(110vh);
            }
          }

          @keyframes flash {
            0%, 100% {
              background: transparent;
            }

            5% {
              background: rgba(255,255,255,0.7);
            }

            8% {
              background: transparent;
            }
          }

          @keyframes lightningBolt {
            0%, 100% {
              opacity: 0;
            }

            5% {
              opacity: 1;
            }

            8% {
              opacity: 0;
            }
          }
        `}
      </style>
    </>
  )
}

  if (condition === "Rain") {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        {[...Array(120)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: "2px",
              height: "20px",
              background: "rgba(255,255,255,0.5)",
              left: `${Math.random() * 100}%`,
              top: `-${Math.random() * 100}px`,
              animation: `rainFall ${
                0.5 + Math.random()
              }s linear infinite`,
            }}
          />
        ))}

        <style>
          {`
            @keyframes rainFall {
              from {
                transform: translateY(0px);
              }

              to {
                transform: translateY(110vh);
              }
            }
          `}
        </style>
      </div>
    )
  }

  if (condition === "Clear") {
    return (
      <div
        style={{
          position: "fixed",
          top: "80px",
          right: "80px",
          width: "180px",
          height: "180px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, #ffd700, #ff9900)",
          boxShadow:
            "0 0 120px rgba(255,215,0,0.8)",
          zIndex: 0,
        }}
      />
    )
  }

  if (
    condition === "Snow" ||
    temp <= 2
  ) {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        {[...Array(80)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: "8px",
              height: "8px",
              background: "white",
              borderRadius: "50%",
              left: `${Math.random() * 100}%`,
              top: `-${Math.random() * 100}px`,
              animation: `snowFall ${
                3 + Math.random() * 5
              }s linear infinite`,
            }}
          />
        ))}

        <style>
          {`
            @keyframes snowFall {
              from {
                transform: translateY(0px);
              }

              to {
                transform: translateY(110vh);
              }
            }
          `}
        </style>
      </div>
    )
  }

 if (condition === "Clouds") {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: `${200 + i * 30}px`,
            height: `${70 + i * 10}px`,
            background:
              "rgba(255,255,255,0.08)",

            borderRadius: "50px",

            filter: "blur(10px)",

            top: `${10 + i * 10}%`,

            left: `-${300 + i * 100}px`,

            animation: `moveCloud ${
              35 + i * 8
            }s linear infinite`,
          }}
        />
      ))}

      <style>
        {`
          @keyframes moveCloud {
            from {
              transform: translateX(0);
            }

            to {
              transform: translateX(180vw);
            }
          }
        `}
      </style>
    </div>
  )
}
  if (
  condition === "Mist" ||
  condition === "Haze"
) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {[...Array(25)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: `${200 + i * 20}px`,
            height: `${80 + i * 10}px`,
            background:
              "rgba(255,255,255,0.05)",

            borderRadius: "50%",

            filter: "blur(30px)",

            top: `${Math.random() * 100}%`,

            left: `-${300 + i * 50}px`,

            animation: `fogMove ${
              30 + i * 5
            }s linear infinite`,
          }}
        />
      ))}

      <style>
        {`
          @keyframes fogMove {
            from {
              transform: translateX(0);
            }

            to {
              transform: translateX(180vw);
            }
          }
        `}
      </style>
    </div>
  )
}

  return null
}

export default WeatherEffects