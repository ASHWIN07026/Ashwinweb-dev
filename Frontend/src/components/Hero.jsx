function FiverrIcon() {
  return (
    <div
      style={{
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        background: "#1dbf73",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "14px",
        fontWeight: "bold",
        fontFamily: "Arial",
      }}
    >
      fi
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <svg
        className="hero-network"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <g className="network-lines">
          <path d="M45 190 170 310 295 250 420 335 540 180 650 290 770 210 890 320 1015 175 1145 275 1300 185 1420 300" />
          <path d="M80 650 205 545 325 680 465 555 590 715 720 585 845 700 970 535 1100 670 1240 545 1390 650" />
          <path d="M170 310 205 545M295 250 325 680M420 335 465 555M540 180 590 715M650 290 720 585M770 210 845 700M890 320 970 535M1015 175 1100 670M1145 275 1240 545M1300 185 1390 650" />
          <path d="M295 250 650 290 1015 175M325 680 720 585 1100 670" />
        </g>
        <g className="network-nodes">
          <circle cx="45" cy="190" r="4" /><circle cx="170" cy="310" r="5" />
          <circle cx="295" cy="250" r="3.5" /><circle cx="420" cy="335" r="4" />
          <circle cx="540" cy="180" r="5" /><circle cx="650" cy="290" r="3.5" />
          <circle cx="770" cy="210" r="4.5" /><circle cx="890" cy="320" r="3.5" />
          <circle cx="1015" cy="175" r="5" /><circle cx="1145" cy="275" r="4" />
          <circle cx="1300" cy="185" r="3.5" /><circle cx="1420" cy="300" r="5" />
          <circle cx="80" cy="650" r="4.5" /><circle cx="205" cy="545" r="3.5" />
          <circle cx="325" cy="680" r="5" /><circle cx="465" cy="555" r="4" />
          <circle cx="590" cy="715" r="3.5" /><circle cx="720" cy="585" r="5" />
          <circle cx="845" cy="700" r="4" /><circle cx="970" cy="535" r="3.5" />
          <circle cx="1100" cy="670" r="5" /><circle cx="1240" cy="545" r="4" />
          <circle cx="1390" cy="650" r="3.5" />
        </g>
      </svg>
      <div className="container">
  );
}

export default Hero;
