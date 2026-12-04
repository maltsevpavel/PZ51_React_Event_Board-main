export default function EventCard({ title, date, place, category }) {
  // TODO 2: замените временные значения на props
  return <article className="card">
    <span className="pill">Категория</span>
    <h3 style={{ marginTop: 15 }}>Название события</h3>
    <p className="muted">Дата</p>
    <p>Место</p>
  </article>;
}
