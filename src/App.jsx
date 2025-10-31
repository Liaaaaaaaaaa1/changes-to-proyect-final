import { useState, useEffect } from "react";
import "./assets/style.css";

function App() {
  const [reseñas, setReseñas] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    usuario: "",
    juego: "",
    puntuacion: "",
    texto: "",
  });
  const [search, setSearch] = useState("");

  // Cargar reseñas guardadas
  useEffect(() => {
    const guardadas = JSON.parse(localStorage.getItem("reseñas")) || [];
    setReseñas(guardadas);
  }, []);

  // Guardar reseñas cada vez que cambian
  useEffect(() => {
    localStorage.setItem("reseñas", JSON.stringify(reseñas));
  }, [reseñas]);

  const manejarCambio = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const manejarSubmit = (e) => {
    e.preventDefault();
    const { id, usuario, juego, puntuacion, texto } = formData;
    if (!usuario || !juego || !puntuacion || !texto) return;

    const nuevaReseña = {
      id: id || Date.now(),
      usuario,
      juego,
      puntuacion,
      texto,
      fecha: new Date().toLocaleDateString(),
    };

    if (id) {
      setReseñas((prev) => prev.map((r) => (r.id === id ? nuevaReseña : r)));
    } else {
      setReseñas((prev) => [...prev, nuevaReseña]);
    }

    setFormData({ id: "", usuario: "", juego: "", puntuacion: "", texto: "" });
  };

  const editarReseña = (id) => {
    const r = reseñas.find((r) => r.id === id);
    if (r) {
      setFormData(r);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const eliminarReseña = (id) => {
    if (confirm("¿Eliminar esta reseña?")) {
      setReseñas((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const reseñasFiltradas = reseñas.filter((r) =>
    r.juego.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <header>
        <h1>GameTracker – Reseñas</h1>
      </header>

      <section id="form-section">
        <h2>Agregar o editar reseña</h2>
        <form onSubmit={manejarSubmit}>
          <input type="hidden" id="id" value={formData.id} />

          <div className="field">
            <label>Usuario</label>
            <input
              type="text"
              id="usuario"
              value={formData.usuario}
              onChange={manejarCambio}
              required
              placeholder="Tu nombre de usuario"
            />
          </div>

          <div className="field">
            <label>Nombre del juego</label>
            <input
              type="text"
              id="juego"
              value={formData.juego}
              onChange={manejarCambio}
              required
              placeholder="Ej: The Legend of Zelda"
            />
          </div>

          <div className="field">
            <label>Puntuación (1–5)</label>
            <select
              id="puntuacion"
              value={formData.puntuacion}
              onChange={manejarCambio}
              required
            >
              <option value="">--Seleccionar--</option>
              <option value="1">⭐</option>
              <option value="2">⭐⭐</option>
              <option value="3">⭐⭐⭐</option>
              <option value="4">⭐⭐⭐⭐</option>
              <option value="5">⭐⭐⭐⭐⭐</option>
            </select>
          </div>

          <div className="field">
            <label>Comentario</label>
            <textarea
              id="texto"
              value={formData.texto}
              onChange={manejarCambio}
              placeholder="Escribe tu reseña..."
              required
            />
          </div>

          <button type="submit">Guardar reseña</button>
        </form>
      </section>

      <section id="search-section">
        <input
          type="text"
          id="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Buscar por nombre del juego..."
        />
      </section>

      <section id="reviews-section">
        <h2>Lista de reseñas</h2>
        <div id="reviews-list">
          {reseñasFiltradas.length === 0 ? (
            <p style={{ textAlign: "center", color: "#888" }}>No hay reseñas</p>
          ) : (
            reseñasFiltradas.map((r) => (
              <div key={r.id} className="review-card">
                <div className="review-info">
                  <h3>{r.juego}</h3>
                  <p>
                    <strong>{r.usuario}</strong> • {r.fecha}
                  </p>
                  <p>{"⭐".repeat(r.puntuacion)}</p>
                  <p>{r.texto}</p>
                </div>
                <div className="review-actions">
                  <button onClick={() => editarReseña(r.id)}>Editar</button>
                  <button onClick={() => eliminarReseña(r.id)}>Eliminar</button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

export default App;


