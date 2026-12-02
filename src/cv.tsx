import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { clinica, experiencia, formacion, habilidades, persona, proyectos } from "./datos";
import "./estilos.css";
import "./cv.css";

function HojaDeVida() {
  return (
    <>
      <header className="barra ancho no-imprimir">
        <a href="./index.html" className="marca">Volver al portafolio</a>
        <a className="boton" href="./Juan-Camilo-Canas-Toro-CV.pdf" download>Descargar PDF</a>
      </header>
      <main className="hoja">
        <div className="cv-cabeza">
          <img src="./img/foto.jpg" alt={`Retrato de ${persona.nombre}`} />
          <div>
            <h1>{persona.nombre}</h1>
            <p>{persona.cargo} · {persona.ciudad}</p>
            <p>
              <a href={`mailto:${persona.correo}`}>{persona.correo}</a> · <a href={persona.whatsapp}>{persona.telefono}</a> · <a href={persona.github}>{persona.github.replace("https://", "")}</a>
            </p>
          </div>
        </div>

        <section><h2>Perfil</h2><p>{persona.perfil}</p></section>

        <section>
          <h2>Experiencia laboral</h2>
          {experiencia.map((e) => (
            <div key={e.cargo} className="cv-item">
              <h3>{e.cargo}</h3>
              <p className="suave">{[e.empresa, e.fechas].filter(Boolean).join(" · ")}</p>
              <ul>{e.logros.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          ))}
          <div className="cv-item">
            <h3>Proyecto destacado: {clinica.nombre}</h3>
            <p>{clinica.texto} Módulos: {clinica.modulos.join("; ")}.</p>
            <p className="suave">{clinica.tecnologias}</p>
          </div>
        </section>

        <section>
          <h2>Proyectos</h2>
          {proyectos.map((p) => (
            <div key={p.nombre} className="cv-item">
              <h3>{p.nombre}</h3>
              <p className="suave">{p.tipo}</p>
              <p>{p.resumen}</p>
              <ul>{p.puntos.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="suave">{p.tecnologias.join(", ")}</p>
              <p>{p.enlaces.map((e, i) => <span key={e.url}>{i > 0 && " · "}<a href={e.url}>{e.url.replace("https://", "")}</a></span>)}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Habilidades técnicas</h2>
          {habilidades.map((h) => <p key={h.grupo}><strong>{h.grupo}:</strong> {h.lista}</p>)}
        </section>

        <section>
          <h2>Formación</h2>
          {formacion.map((f) => <p key={f.titulo}><strong>{f.titulo}</strong>, {f.lugar} ({f.fecha})</p>)}
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><HojaDeVida /></StrictMode>);
