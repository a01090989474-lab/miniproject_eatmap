import { useEffect, useState } from "react";
import { home } from "../../../assets/api/home";
import "./style.css";

const Content1 = () => {
  const [con, setCon] = useState([]);

  useEffect(() => {
    setCon(home());
  }, []);

  return (
    <div className="main_con1">
      <div className="inner">
        <h2 className="title">지역별</h2>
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

export default Content1;
