import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import UserDetail from './pages/UserDetail';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/user/:userId" element={<UserDetail />} />
      </Routes>
    </BrowserRouter>

  );
}

//路由功能。

// 路由要实现的效果
// 点击任意用户卡片 → 跳转到新页面 → 显示该用户的详细信息

// BrowserRouter	包裹整个应用，提供路由功能
// Routes	存放多个路由规则
// Route path="/"	访问根路径时，显示 Home 组件
// Route path="/user/:userId"	访问 /user/xxx 时，显示 UserDetail 组件
// :userId	动态参数，可以从 URL 获取

{/* path="/user/:userId" 是一个模板
:userId 是占位符，可以匹配任何值
不管 :userId 是 abc123 还是 xyz789，都显示 <UserDetail /> :userId 是动态参数，意思是"这个位置可以是任何值"。

举例
text
/user/john    → :userId = "john"
/user/123     → :userId = "123"
/user/abc-def → :userId = "abc-def"
用人话说：/user/ 后面的部分，会被当成一个变量，存起来。
👍path	浏览器地址栏里显示的 URL
element	要显示哪个 React 组件	
详细解释
path —— 告诉浏览器"什么地址触发这个规则"
<Route path="/user/:userId" element={<UserDetail />} />
path="/user/:userId" 的意思是：当浏览器地址是 /user/xxx 时，就匹配这个规则

:userId 是动态参数，可以匹配任何值

element —— 告诉 React "显示哪个组件" */}