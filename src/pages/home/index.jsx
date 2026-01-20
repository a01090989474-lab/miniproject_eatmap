import Footer from "../../component/common/footer/Footer";
import Header from "../../component/common/header/Header";
import Content1 from "../../component/home/homeCon1/Content1";
import Content2 from "../../component/home/homeCon2/Content2";
import Visual from "../../component/home/homeVisual/Visual";

import "./style.css";

const Home = () => {
  return (
    <>
      <Header />
      <Visual />
      <Content1 />
      <Content2 />
      <Footer />
    </>
  );
};

export default Home;
