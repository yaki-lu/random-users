// 在 src 下创建一个 hooks 文件夹，用来存放自定义 Hook。

// 第 2 步：创建 useDebounce.js 文件
// 在 hooks 文件夹里创建 useDebounce.js。

// 这个文件要做什么：！！！！！！防抖功能！！！！！！！！！

// 接收两个参数：value（要防抖的值）、delay（延迟时间，默认 500）

// 内部用 useState 创建一个状态 debouncedValue，初始值等于传入的 value

// 用 useEffect 监听 value 的变化

// 在 useEffect 里设置一个 setTimeout，延迟 delay 毫秒后更新 debouncedValue

// 在 useEffect 的清理函数里 clearTimeout（清除上一次的计时器）

// 返回 debouncedValue
import { useState, useEffect } from 'react';
export default function useDebounce(value,delay=500){
    // 创建一个状态，存储防抖后的值
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(()=>{
        // 设置计时器：delay 毫秒后，更新 debouncedValue
        const timer=setTimeout(()=>{
            setDebouncedValue(value);
        },delay);
         // 清理函数：如果 value 再次变化，清除上一个计时器
        return () => {
  clearTimeout(timer);
};
        
        },[value,delay])// 当 value 或 delay 变化时重新执行
return debouncedValue;  // 必须要有这一行
}