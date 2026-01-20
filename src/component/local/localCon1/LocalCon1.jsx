import { useState } from "react";
import { local } from "../../../assets/api/localCon";
import "./style.css";

const LocalCon1 = () => {
  const [data, setdata] = useState(local);
  const [text, setText] = useState("");

  const onSelelect = (e) => {
    // 1. 선택된 value 값을 가져옵니다.
    const { value } = e.target;

    if (value === "") {
      // 2. "----------"을 선택하면 전체 리스트를 보여줍니다.
      setdata(local);
    } else {
      // 3. 데이터의 title(지역)이 선택한 값과 일치하는 것만 걸러냅니다.
      const filtered = local.filter((item) => item.title === value);
      setdata(filtered);
    }
  };
  return (
    <div className="local_con1">
      <div className="inner">
        <h3>서울</h3>
        <select onChange={onSelelect}>
          <option value="">전체보기</option>
          {/* value 값을 데이터에 들어있는 지역명(title)과 똑같이 적어주세요 */}
          <option value="한식">한식</option>
          <option value="중식">중식</option>
          <option value="일식">일식</option>
          <option value="이탈리안">이탈리안</option>
          <option value="프렌치">프렌치</option>
        </select>
        <ul className="food_list">
          {/* 3. map을 사용하여 리스트 출력 */}
          {data.map((item) => (
            <li key={item.id}>
              <img src={item.img} alt={item.name} />
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LocalCon1;
