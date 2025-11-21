import poster from "../assets/kantara-poster.jpg";

const Home = () => {
  return (
    <div className="page">
      <h1>Kantara – Chapter 1</h1>

      <img
        src={poster}
        alt="Kantara Poster"
        className="poster"
      />

      <p>
        Kantara Chapter 1 explores the deep roots of Tulu culture and rituals.
        The story revolves around the traditions, land, and divine connection
        that the people of coastal Karnataka believe in.
      </p>

      <p>
        This movie showcases Bhoota Kola, Daiva tradition, and the spiritual
        bond between humans and nature.
      </p>
    </div>
  );
};

export default Home;
