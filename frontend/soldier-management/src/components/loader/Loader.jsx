import "./Loader.css";

function Loader({text="Welcome"}) {
  return (
    <div className="loader-overlay">
      <div className="loader-text">
        {text.split("").map((letter, index) => (
          <span
            key={index}
            className="loader-letter"
            style={{
              "--x": `${Math.random() * 200 - 100}px`,
              "--y": `${Math.random() * 200 - 100}px`,
              "--rotate": `${Math.random() * 360}deg`,
              animationDelay: `${index * 0.1}s`,
            }}
          >
            {letter}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Loader;
