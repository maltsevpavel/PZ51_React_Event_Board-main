import EventCard from "./components/EventCard.jsx";
import EventCount from "./components/EventCount.jsx";
const events = [
  {
    id: 1,
    title: "Веб-дизайн",
    date: "12 декабря",
    place: "Аудитория 203",
    category: "Мастер-класс",
  },
  {
    id: 2,
    title: "Практика JavaScript",
    date: "15 декабря",
    place: "Лаборатория 5",
    category: "Практикум",
  },
  {
    id: 3,
    title: "Карьерная встреча",
    date: "18 декабря",
    place: "Актовый зал",
    category: "Встреча",
  },
  {
    id: 4,
    title: "Выставка проектов",
    date: "20 декабря",
    place: "Холл колледжа",
    category: "Выставка",
  },
];
export default function App() {
  return (
    <main className="shell">
      <p className="eyebrow">События колледжа</p>
      <h1>Event Board</h1>
      <p className="lead">Один компонент — много карточек.</p>
      <EventCount count={events.length} />
            <section className="grid" aria-label="Список событий">
        {events.map((event) => (
          <EventCard
            key={event.id}
            title={event.title}
            date={event.date}
            place={event.place}
            category={event.category}
          />
        ))}
      </section>
    </main>
  );
}