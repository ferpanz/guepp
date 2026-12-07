import { useEffect, useState } from "react";
import Megafono from "../assets/guepp/Megafono.png";
import "./Guepp.css";

const Guepp = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY >= 450);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="guepp-homepage">
      <nav className="navbar navbar-expand-lg site-nav sticky-top">
        <div className="container">
          <a className="navbar-brand" href="/">
            <img className="navbar-logo" src={Megafono} alt="GUEPP" />
            <span className="brand">
              GÜEPP<span className="bang">!</span>
            </span>
          </a>
          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            aria-controls="mainNav"
            aria-expanded={isMenuOpen}
            aria-label="Abrir menú"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className="bi bi-list fs-1" />
          </button>
          <div
            className={`collapse navbar-collapse${isMenuOpen ? " show" : ""}`}
            id="mainNav"
          >
            <ul className="navbar-nav mx-auto align-items-lg-center">
              <li className="nav-item">
                <a className="nav-link" href="#soluciones" onClick={closeMenu}>
                  Soluciones
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#proyectos" onClick={closeMenu}>
                  Proyectos
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#guepp-cards" onClick={closeMenu}>
                  GÜEPP! CARD
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#nosotros" onClick={closeMenu}>
                  Sobre GÜEPP!
                </a>
              </li>
            </ul>
            <a
              className="btn btn-guepp mt-3 mt-lg-0"
              href="https://wa.me/5493571458866"
              target="_blank"
            >
              <i className="bi bi-whatsapp me-2" />
              Hablemos
            </a>
          </div>
        </div>
      </nav>

      <main>
        <header className="hero">
          <div className="container">
            <div className="row">
              <div className="col-lg-7 col-xl-6">
                <div className="hero-copy">
                  <div className="brand hero-logo">
                    GÜEPP<span className="bang">!</span>
                  </div>
                  <h1 className="mb-3">
                    Ideas simples.
                    <br />
                    Soluciones reales.
                  </h1>
                  <p className="hero-description mb-4">
                    Tecnología al alcance de tu negocio. Te ayudamos a elegir,
                    configurar o desarrollar soluciones digitales que tengan
                    sentido para vos.
                  </p>
                  <a className="btn btn-guepp btn-lg" href="#soluciones">
                    Conocé nuestras soluciones{" "}
                    <i className="bi bi-arrow-right ms-2" />
                  </a>
                  <div className="hero-note">
                    <i className="bi bi-lightbulb text-orange me-1" /> Sin
                    vueltas, sin gastar de más.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section id="soluciones" className="section pt-4">
          <div className="container">
            <div className="mb-4">
              <span className="kicker">En qué podemos ayudarte</span>
              <h2 className="section-title mt-3 mb-2">
                La solución que necesitás,
                <br className="d-none d-md-block" /> sin complicarte.
              </h2>
              <p className="lead-copy mb-0">
                No todos los negocios necesitan lo mismo. Primero escuchamos tu
                idea y después buscamos el camino más práctico.
              </p>
            </div>
            <div className="row g-3 g-lg-4">
              <div className="col-sm-6 col-xl-3">
                <article className="service-card web">
                  <div className="service-icon">
                    <i className="bi bi-window" />
                  </div>
                  <h3>Páginas web</h3>
                  <p>
                    Tu vidriera en internet: sitios claros, modernos y pensados
                    para mostrar lo que hacés.
                  </p>
                  <a href="#contacto">
                    Quiero tener mi web <i className="bi bi-arrow-right" />
                  </a>
                </article>
              </div>
              <div className="col-sm-6 col-xl-3">
                <article className="service-card store">
                  <div className="service-icon">
                    <i className="bi bi-bag-check" />
                  </div>
                  <h3>Tiendas online</h3>
                  <p>
                    Te acompañamos a elegir, configurar y poner en marcha
                    Tiendanube u otras plataformas.
                  </p>
                  <a href="#contacto">
                    Quiero vender online <i className="bi bi-arrow-right" />
                  </a>
                </article>
              </div>
              <div className="col-sm-6 col-xl-3">
                <article className="service-card data">
                  <div className="service-icon">
                    <i className="bi bi-bar-chart-line" />
                  </div>
                  <h3>Dashboards y sistemas</h3>
                  <p>
                    Organizá tus datos, simplificá tareas y tomá decisiones con
                    información clara.
                  </p>
                  <a href="#contacto">
                    Tengo una idea <i className="bi bi-arrow-right" />
                  </a>
                </article>
              </div>
              <div className="col-sm-6 col-xl-3">
                <article className="service-card advice">
                  <div className="service-icon">
                    <i className="bi bi-chat-heart" />
                  </div>
                  <h3>Asesoramiento</h3>
                  <p>
                    Quizás la herramienta ya existe. Te ayudamos a encontrarla y
                    aprender a usarla.
                  </p>
                  <a href="#contacto">
                    Necesito orientación <i className="bi bi-arrow-right" />
                  </a>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="nosotros" className="pb-5">
          <div className="container">
            <div className="approach">
              <div className="row align-items-center g-4 position-relative">
                <div className="col-lg-8">
                  <span className="kicker text-white-50">
                    Nuestra manera de trabajar
                  </span>
                  <h2 className="section-title mt-3 mb-3">
                    No se trata de hacer tecnología.
                    <br />
                    <span className="highlight">Se trata de que te sirva.</span>
                  </h2>
                  <p className="mb-0">
                    A veces la mejor solución es desarrollar algo a medida.
                    Otras veces alcanza con configurar bien una herramienta que
                    ya existe. Te asesoramos con honestidad para que inviertas
                    solamente en lo que necesitás.
                  </p>
                </div>
                <div className="col-lg-4 text-lg-end">
                  <a className="btn btn-guepp btn-lg" href="#contacto">
                    Contanos qué necesitás{" "}
                    <i className="bi bi-arrow-right ms-2" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="proyectos" className="section">
          <div className="container">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
              <div>
                <span className="kicker">Hecho con ideas reales</span>
                <h2 className="section-title mt-3 mb-2">Algunos proyectos</h2>
                <p className="lead-copy mb-0">
                  Distintas necesidades, distintas soluciones. Estos son algunos
                  trabajos que pusimos en marcha.
                </p>
              </div>
              <a href="#contacto" className="btn btn-outline-guepp">
                ¿Hacemos el tuyo? <i className="bi bi-arrow-right" />
              </a>
            </div>
            <div className="row g-3 g-lg-4">
              <div className="col-sm-6 col-lg-3">
                <a
                  className="project-card"
                  href="https://valentin-altuna.guepp.com.ar/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="project-img"
                    src="https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=800&q=80"
                    alt="Escenario de concierto"
                    loading="lazy"
                  />
                  <div className="project-body">
                    <span className="project-type">Web · Portfolio</span>
                    <div className="d-flex justify-content-between align-items-center">
                      <h3>Valentín Altuna</h3>
                      <i className="bi bi-arrow-up-right project-arrow" />
                    </div>
                    <p>Portfolio para un creador audiovisual.</p>
                  </div>
                </a>
              </div>
              <div className="col-sm-6 col-lg-3">
                <a
                  className="project-card"
                  href="https://historiasnecesarias.guepp.com.ar/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="project-img"
                    src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80"
                    alt="Micrófono de podcast"
                    loading="lazy"
                  />
                  <div className="project-body">
                    <span className="project-type">Web · Contenidos</span>
                    <div className="d-flex justify-content-between align-items-center">
                      <h3>Historias Necesarias</h3>
                      <i className="bi bi-arrow-up-right project-arrow" />
                    </div>
                    <p>Un espacio digital para un podcast documental.</p>
                  </div>
                </a>
              </div>
              <div className="col-sm-6 col-lg-3">
                <a
                  className="project-card"
                  href="https://ipet98.ar/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="project-img"
                    src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
                    alt="Entorno educativo"
                    loading="lazy"
                  />
                  <div className="project-body">
                    <span className="project-type">Web · Institucional</span>
                    <div className="d-flex justify-content-between align-items-center">
                      <h3>IPET 98</h3>
                      <i className="bi bi-arrow-up-right project-arrow" />
                    </div>
                    <p>Presencia digital para una institución educativa.</p>
                  </div>
                </a>
              </div>
              <div className="col-sm-6 col-lg-3">
                <a
                  className="project-card"
                  href="https://escuelas.guepp.com.ar/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="project-img"
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
                    alt="Dashboard con gráficos"
                    loading="lazy"
                  />
                  <div className="project-body">
                    <span className="project-type">Sistema · Dashboard</span>
                    <div className="d-flex justify-content-between align-items-center">
                      <h3>Reporte Escuelas</h3>
                      <i className="bi bi-arrow-up-right project-arrow" />
                    </div>
                    <p>Herramienta para registrar y consultar información.</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="guepp-cards" className="pb-5">
          <div className="container">
            <div className="card-feature">
              <div className="row align-items-center g-4">
                <div className="col-md-auto">
                  <div className="card-icon">
                    <i className="bi bi-link-45deg" />
                  </div>
                </div>
                <div className="col">
                  <span className="kicker">
                    Un proyecto que sigue creciendo
                  </span>
                  <h2 className="h2 mt-2 mb-2">GÜEPP! CARD</h2>
                  <p className="text-secondary mb-0">
                    Páginas simples para reunir en un solo lugar tus redes,
                    medios de contacto y enlaces importantes. Una solución
                    práctica para profesionales, comercios y emprendimientos.
                  </p>
                </div>
                <div className="col-lg-auto">
                  <a
                    href="/guepp-card"
                    className="btn btn-outline-guepp"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Conocé las GÜEPP! CARD <i className="bi bi-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contacto" className="section pt-4">
          <div className="container">
            <div className="contact-band">
              <div className="row align-items-center g-4">
                <div className="col-lg">
                  <span className="kicker text-white-50">
                    El primer paso es charlar
                  </span>
                  <h2 className="section-title mt-3 mb-3">
                    ¿Tenés una idea
                    <br />o algo que quieras mejorar?
                  </h2>
                  <p className="mb-lg-0">
                    Contanos qué necesita tu negocio. Lo pensamos juntos y
                    buscamos una solución posible, útil y acorde a tu
                    presupuesto.
                  </p>
                </div>
                <div className="col-lg-auto text-lg-end">
                  <a
                    className="btn btn-guepp btn-lg"
                    href="https://wa.me/5493571458866"
                  >
                    <i className="bi bi-whatsapp me-2" />
                    Hablemos por WhatsApp
                  </a>
                  <div className="small text-white-50 mt-3">
                    Una consulta no te compromete a nada.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-4">
        <div className="container">
          <div className="row align-items-center gy-3">
            <div className="col-md-6">
              <a href="/" className="brand">
                GÜEPP<span className="bang">!</span>
              </a>
              <div className="small text-secondary mt-2">
                Soluciones digitales simples y a tu medida.
              </div>
            </div>
            <div className="col-md-6 text-md-end small text-secondary">
              © {new Date().getFullYear()} GÜEPP! · Río Tercero, Córdoba
            </div>
          </div>
        </div>
      </footer>
      {showBackToTop && (
        <button
          className="back-top"
          aria-label="Volver arriba"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <i className="bi bi-arrow-up" />
        </button>
      )}
    </div>
  );
};

export default Guepp;
