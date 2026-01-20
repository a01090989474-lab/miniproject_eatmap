import { useEffect, useState } from "react";
import { food } from "../../../assets/api/homeFood";
import "./style.css";

const Content2 = () => {
  const [con, setCon] = useState([]);

  useEffect(() => {
    setCon(food());
  }, []);

  return (
    <div className="main_con2">
      <div className="inner">
        <h2 className="title">음식 BEST</h2>
        <ul>
          {con.map((item) => (
            <li key={item.id}>
              <a href={item.path}>
                <img src={item.img} alt={item.name} />
                <span>{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Content2;
