import { useState } from "react";
import { Link } from "react-router-dom";
const Navi = ({ onSearch }) => {
  const [text, setText] = useState("");

  const changeInput = (e) => {
    setText(e.target.value);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    onSearch(text);
  };

  return (
    <nav className="nav">
      <ul className="gnb">
        <li>
          <Link to="/local">지역</Link>
        </li>
        <li>
          <Link to="/category">음식종류</Link>
        </li>
      </ul>
      <form className="form" onSubmit={onSubmit}>
        <p>
          <input
            type="text"
            name="text"
            placeholder="검색어를 입력하세요"
            value={text}
            onChange={changeInput}
          />
          <button type="submit">검색</button>
        </p>
      </form>
    </nav>
  );
};

export default Navi;
