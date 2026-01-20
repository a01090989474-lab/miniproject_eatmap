import { useState } from "react";
import "./style.css";
import { food } from "../../../assets/api/categoryCon";

const CategoryCon1 = () => {
  const [menus, setmenus] = useState(food);
  // 검색어 상태는 유지 (나중에 사용)
  const [text, setText] = useState("");

  const onSelelect = (e) => {
    // 1. 선택된 value 값을 가져옵니다.
    const { value } = e.target;

    if (value === "") {
      // 2. "----------"을 선택하면 전체 리스트를 보여줍니다.
      setmenus(food);
    } else {
      // 3. 데이터의 title(지역)이 선택한 값과 일치하는 것만 걸러냅니다.
      const filtered = food.filter((item) => item.title === value);
      setmenus(filtered);
    }
  };

  return (
    <div className="category_con1">
      <div className="inner">
        <h3>한식</h3>

        {/* 정렬/필터 선택창 */}
        <select onChange={onSelelect}>
          <option value="">전체보기</option>
          {/* value 값을 데이터에 들어있는 지역명(title)과 똑같이 적어주세요 */}
          <option value="포항">포항</option>
          <option value="경주">경주</option>
          <option value="서울">서울</option>
          <option value="인천">인천</option>
          <option value="제주">제주</option>
          <option value="부산">부산</option>
        </select>

        <ul className="menu_list">
          {menus.map((item) => (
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

export default CategoryCon1;
