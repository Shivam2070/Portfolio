import "./Hero.css";

const Hero = () => {
  return (
    <section id="home" className="hero">

    <img src="/myimg.png" alt="Vishal Srivastava" className="hero-img" /> 
      <div className="hero-text">
        <p className="hero-hello">Hello There!</p>
        <h1>
          I'm <span>Vishal Srivastava</span>
        </h1>
        <h2>Full Stack Developer</h2>
        <p className="hero-desc">
          I build responsive web applications with the MERN stack
          (MongoDB, Express, React, Node.js).
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href="#contact" className="btn btn-outline">Contact Me</a>
        </div>

        <div className="sticker">
          <img src="h1.png" alt="" srcset="" />
          <img src="h2.png" alt="" />
        </div>
      </div>
    </section>
  );
};

export default Hero;