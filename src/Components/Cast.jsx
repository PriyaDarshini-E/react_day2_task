import rishab from "../assets/rishab.jpg";
import Rukmini from "../assets/Rukmini.jpg";

import Gulshan from "../assets/Gulshan.webp";
import Jayaram from "../assets/Jayaram.jpeg";
import Achyuth from "../assets/Achyuth.jpg";
import Prakash from "../assets/Prakash.webp";

const Cast = () => {
  const castData = [
    { img: rishab, name: "Rishab Shetty", tongue: "Tulu", exp: "12 years" },
    { img: Rukmini, name: "Rukmini Vasanth", tongue: "Kannada", exp: "6 years" },
   
    { img: Gulshan, name: "Gulshan Devaiah ", tongue: "Tulu", exp: "10 years" },
    { img: Jayaram, name: "Jayaram Subramaniam", tongue: "Kannada", exp: "8 years" },
    { img: Achyuth, name: "Achyuth Kumar", tongue: "Tulu", exp: "7 years" },
    { img: Prakash, name: "Prakash Thuminad", tongue: "Kannada", exp: "15 years" },
  
   ];

  return (
    <div className="page">
      <h1>Main Cast</h1>

      <div className="cast-container">
        {castData.map((c, i) => (
          <div key={i} className="cast-card">
            <img src={c.img} alt={c.name} />
            <h3>{c.name}</h3>
            <p>Mother Tongue: {c.tongue}</p>
            <p>Experience: {c.exp}</p>
            <button className="btn">Learn More</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cast;
