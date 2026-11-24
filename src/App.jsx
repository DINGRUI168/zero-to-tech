import { useState } from "react";
import HomePage from "./components/HomePage.jsx";
import TextLabPage from "./components/TextLabPage.jsx";

export default function App() {
  // page 是个"状态"——它一变，下面的界面就跟着重新渲染。
  // 这一节先把它当"框架的规则"用、不展开；"状态到底替你管什么"，留到 4.4。
  const [page, setPage] = useState("home");

  return (
    <div className="app-shell">
      <div className="page-shell">
        <main className="page-content">
          {/* 两个页面来回切——靠的是组件，不再是两个独立的 html 文件 */}
          {page === "home"
            ? <HomePage current={page} onNavigate={setPage} />
            : <TextLabPage current={page} onNavigate={setPage} />}
        </main>
      </div>
    </div>
  );
}
// 组件之间是可以嵌套的，小的组件可以装进大的组件里面。
// 那么TextLabPage 和 HomePage 这两个大的page组件，它们自己也是组件，所以这两页也能装进一个更大的组件里面。这个更大的组件就是App组件。
// APP已经是最大的组件了，它包含了所有的页面组件，是整个应用的根组件。所以不放在components目录下。