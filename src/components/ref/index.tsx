import { useRef, useEffect } from "react";

export const RefComp = () => {
  // 1. 获取DOM元素用法
  const inputRef = useRef<HTMLInputElement>(null);
  // 2. 存储值用法
  const isMounted = useRef<boolean>(false);
  // 2. 存储值用法 --- 存储定时器ID
  const timerRef = useRef<null | number>(null);
  useEffect(() => {
    // 1. 获取DOM元素用法 --- 自动聚焦
    if (inputRef.current) inputRef.current.focus();
    console.log(inputRef.current);
    // 2. 存储值用法
    isMounted.current = true;
    // 2. 存储值用法 --- 存储定时器ID.
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      console.log("定时器执行了！！！");
    }, 3000);
    return () => {
      isMounted.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);
  return (
    <div>
      <input ref={inputRef} type="text" />
    </div>
  );
};
