import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const api = "http://localhost:8080/appointments";

  const [appointments, setAppointments] = useState([]);

  const [form, setForm] = useState({
    clientName: "",
    service: "",
    date: "",
    time: ""
  });

  async function loadAppointments() {
    try {
      const response = await axios.get(api);
      setAppointments(response.data);
    } catch (error) {
      console.error("Erro ao buscar agendamentos:", error);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, []);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await axios.post(api, form);

      setForm({
        clientName: "",
        service: "",
        date: "",
        time: ""
      });

      loadAppointments();

    } catch (error) {
      console.error("Erro ao criar agendamento:", error);
    }
  }

  async function handleDelete(id) {
    try {
      await axios.delete(`${api}/${id}`);
      loadAppointments();
    } catch (error) {
      console.error("Erro ao excluir:", error);
    }
  }

  return (
    <div className="container">

      <h1>Scheduler App</h1>

      <form onSubmit={handleSubmit} className="form">

        <input
          name="clientName"
          placeholder="Nome do cliente"
          value={form.clientName}
          onChange={handleChange}
          required
        />

        <input
          name="service"
          placeholder="Serviço"
          value={form.service}
          onChange={handleChange}
          required
        />

        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <input
          name="time"
          type="time"
          value={form.time}
          onChange={handleChange}
          required
        />

        <button type="submit">Cadastrar</button>

      </form>

      <h2>Agendamentos</h2>

      {appointments.length === 0 ? (
        <p>Nenhum agendamento cadastrado.</p>
      ) : (
        appointments.map((appointment) => (
          <div key={appointment.id} className="card">

            <p><strong>Cliente:</strong> {appointment.clientName}</p>
            <p><strong>Serviço:</strong> {appointment.service}</p>
            <p><strong>Data:</strong> {appointment.date}</p>
            <p><strong>Hora:</strong> {appointment.time}</p>

            <button onClick={() => handleDelete(appointment.id)}>
              Excluir
            </button>

          </div>
        ))
      )}

    </div>
  );
}

export default App;