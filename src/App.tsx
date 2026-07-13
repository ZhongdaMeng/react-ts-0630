import { useState } from "react";
import { HelloWorld } from "./components/hello/index";
import { ListComp } from "./components/list/index";
import { RefComp } from "./components/ref/index"
import { FormComp } from "./components/form/index"
import { StateComp } from "./components/hooks/useState"
import { ReducerComp } from "./components/hooks/useReducer"
import { FatherComp } from "./components/hooks/father"
interface ListItem {
  id: number;
  name: string;
}
const App = () => {
  const [listInfo] = useState<ListItem[]>([
    {
      id: 0,
      name: "小白",
    },
    {
      id: 2,
      name: "小黄",
    },
  ]);
  const [isShow, setIshow] = useState<boolean>(false);
  return (
    <div className="App">
      {isShow && (
        <HelloWorld msg="你好" render={(count) => <div>插入{count}</div>} />
      )}
      <div onClick={() => setIshow(!isShow)}>----------------------------</div>
      {isShow && <div>
        <ListComp listInfo={listInfo} />
        <div>----------------------------</div>
        <RefComp />
      </div>}
      {isShow && <FormComp />}
      {isShow && <StateComp />}
      {isShow && <ReducerComp />}
      <FatherComp />
    </div>
  );
};

export default App;
