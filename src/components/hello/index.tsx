import { useState, useEffect, type ReactNode } from "react";

interface HelloWorldProps {
  msg: string;
  render: (count: number) => ReactNode;
}

export const HelloWorld = (props: HelloWorldProps) => {
  const { msg, render } = props;
  const [count, setCount] = useState(0);
  const handleAdd = () => {
    setCount(count + 1);
  };
  useEffect(() => {
    console.log("count is change");
    document.title = String(count);
  }, [count]);
  useEffect(() => {
    console.log("组件挂载时执行");
    return () => {
      console.log("组件卸载完成");
    };
  }, []);
  useEffect(() => {
    console.log("组件更新时执行");
  });

  return (
    <div>
      <div>hello world</div>
      <div>{msg}</div>
      <div>{render(count)}</div>
      <div onClick={handleAdd}>{count} add + 1</div>
    </div>
  );
};
