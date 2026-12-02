import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { clinica, experiencia, formacion, habilidades, medicitas, otros, persona, proyectos, type Proyecto } from "./datos";
import "./estilos.css";

function FichaProyecto({ proyecto: p }: { proyecto: Proyecto }) {
  const [ancho, alto] = p.formato === "movil" ? [780, 1600] : [1280, 800];
  return (
    <article className="proyecto">
      <div className={`capturas capturas-${p.formato}`}>
        {p.imagenes.map((i) => <img key={i.archivo} src={`./img/${i.archivo}`} alt={i.alt} width={ancho} height={alto} />)}
      </div>
      <div className="proyecto-texto">
        <div>
          <h3>{p.nombre}</h3>
          <p className="suave">{p.tipo}</p>
        </div>
        <div className="pila">
          <p>{p.resumen}</p>
          <ul>{p.puntos.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="tec">{p.tecnologias.join(", ")}</p>
          {p.nota && <p className="suave nota">{p.nota}</p>}
          <div className="acciones">
            {p.enlaces.map((e, i) => <a key={e.url} className={i === 0 ? "boton" : "enlace"} href={e.url}>{e.texto}</a>)}
          </div>
        </div>
      </div>
    </article>
  );
}

function FichaClinica() {
  return (
    <article className="clinica">
      <div className="pila-corta">
        <h3>{clinica.nombre}</h3>
        <p className="suave">Mi proyecto más grande · Trabajo profesional en Logistic Negotium / Clasis Salus</p>
        <p className="clinica-intro">{clinica.texto}</p>
      </div>
      <ol className="capas" aria-label="Arquitectura del sistema, de la pantalla a los datos">
        {clinica.capas.map((c) => <li key={c.nombre}><strong>{c.nombre}</strong><span>{c.texto}</span></li>)}
      </ol>
      <dl className="modulos">
        {clinica.detalle.map((m) => <div key={m.nombre}><dt>{m.nombre}</dt><dd>{m.texto}</dd></div>)}
      </dl>
      <p><strong>Resultado.</strong> {clinica.resultado}</p>
      <p className="nota">{clinica.nota}</p>
    </article>
  );
}

function FichaMediCitas() {
  return (
    <article className="proyecto-texto medicitas">
      <div>
        <h3>MediCitas</h3>
        <p className="suave">Modelado y optimización en MongoDB · Proyecto académico</p>
      </div>
      <div className="pila">
        <p>{medicitas.resumen}</p>
        <div className="tabla">
          <table>
            <caption>Documentos revisados por consulta</caption>
            <thead><tr><th>Consulta</th><th>Sin índice</th><th>Con índice</th><th>Tiempo</th></tr></thead>
            <tbody>
              {medicitas.consultas.map((c) => (
                <tr key={c.nombre}><th scope="row">{c.nombre}</th><td>{c.sin}</td><td className="mejora">{c.con}</td><td>{c.tiempo}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </article>
  );
}

function Portafolio() {
  return (
    <>
      <header className="barra ancho">
        <a href="#inicio" className="marca">Camilo Cañas</a>
        <nav aria-label="Secciones">
          <a href="#proyectos">Proyectos</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#contacto">Contacto</a>
          <a href="./cv.html">Hoja de vida</a>
        </nav>
      </header>

      <main id="inicio">
        <section className="portada ancho">
          <div className="pila">
            <h1>Construyo sistemas de gestión, desde la base de datos hasta la pantalla.</h1>
            <p className="intro">
              Soy {persona.nombre}, desarrollador de software en {persona.ciudad}. Trabajo con React, Node.js y TypeScript, y he llevado a producción un sistema administrativo empresarial.
            </p>
            <div className="acciones">
              <a className="boton" href="#proyectos">Ver proyectos</a>
              <a className="enlace" href="./cv.html">Hoja de vida</a>
              <a className="enlace" href={persona.github}>GitHub</a>
            </div>
          </div>
          <img className="foto" src="./img/foto.jpg" alt={`Retrato de ${persona.nombre}`} />
        </section>

        <section id="proyectos" className="ancho seccion">
          <h2>Proyectos</h2>
          <FichaClinica />
          {proyectos.map((p) => <FichaProyecto key={p.nombre} proyecto={p} />)}
          <FichaMediCitas />
          <h3 className="subtitulo">Otros repositorios</h3>
          <ul className="otros">
            {otros.map((o) => (
              <li key={o.url}><a href={o.url}>{o.nombre}</a><span>{o.texto}</span><span className="suave">{o.tecnologias}</span></li>
            ))}
          </ul>
        </section>

        <section id="experiencia" className="banda">
          <div className="ancho seccion">
            <h2>Experiencia</h2>
            <div className="dos">
              {experiencia.map((e) => (
                <div key={e.cargo} className="pila-corta">
                  <h3>{e.cargo}</h3>
                  <p className="suave">{e.empresa}{e.fechas && <><br />{e.fechas}</>}</p>
                  <ul>{e.logros.map((l) => <li key={l}>{l}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ancho seccion dos">
          <div className="pila">
            <h2>Habilidades</h2>
            <dl className="lista">{habilidades.map((h) => <div key={h.grupo}><dt>{h.grupo}</dt><dd>{h.lista}</dd></div>)}</dl>
          </div>
          <div className="pila">
            <h2>Formación</h2>
            <dl className="lista">
              {formacion.filter((f) => f.enPortafolio).map((f) => <div key={f.titulo}><dt>{f.titulo}</dt><dd>{f.lugar}. {f.fecha}</dd></div>)}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contacto" className="banda">
        <div className="ancho seccion pila">
          <h2>¿Buscas un desarrollador?</h2>
          <a className="correo" href={`mailto:${persona.correo}`}>{persona.correo}</a>
          <div className="acciones">
            <a className="boton" href={persona.whatsapp}>Escribir por WhatsApp</a>
            <a className="enlace" href={persona.github}>GitHub</a>
            <a className="enlace" href="./cv.html">Hoja de vida</a>
          </div>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><Portafolio /></StrictMode>);
