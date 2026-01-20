import { Link } from "react-router-dom";
import "./style.css";
import Navi from "./Navi";

const Header = ({ onSearch }) => {
  return (
    <header id="header">
      <div className="inner">
        <h1>
          <Link to="/">
            <img src="/images/logo.jpg" alt="" />
          </Link>
          {/* 로고 대신 Link가 들어가는거 */}
        </h1>
        {/* 메뉴 */}
        <Navi onSearch={onSearch} />
      </div>
    </header>
  );
};

export default Header;
