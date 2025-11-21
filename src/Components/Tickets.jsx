import theatre1 from "../assets/theatre1.avif";
import theatre2 from "../assets/theatre2.jpeg";
import theatre3 from "../assets/theatre3.jpg";
import theatre4 from "../assets/theatre4.jpg";
import theatre5 from "../assets/theatre5.png";

const Tickets = () => {
  const theatres = [
    { img: theatre1, name: "PVR Orion", loc: "Malleshwaram, Bangalore" },
    { img: theatre2, name: "INOX Forum", loc: "Whitefield, Bangalore" },
    { img: theatre3, name: "Cinepolis", loc: "Brigade Road, Bangalore" },
    { img: theatre4, name: "Gopalan Cinemas", loc: "Yeshwanthpur, Bangalore" },
    { img: theatre5, name: "Aruna Theatre", loc: "Jayanagar, Bangalore" }
  ];

  return (
    <div className="page">
      <h1>Tickets — Bangalore Theatres</h1>

      <div className="theatre-container">
        {theatres.map((t, i) => (
          <div key={i} className="theatre-card">
            <img src={t.img} alt={t.name} />
            <h3>{t.name}</h3>
            <p>{t.loc}</p>
            <button className="btn book-btn">Book Ticket</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tickets;
