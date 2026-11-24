import Nav from "./Nav.jsx";
import PageHeading from "./PageHeading.jsx";
import AnimatedCardGrid from "./AnimatedCardGrid.jsx";
import InputCard from "./InputCard.jsx";
import ResultCard from "./ResultCard.jsx";
import { textLab } from "../data/site.js";

// 整页就是几块积木拼起来的：导航、标题、输入卡、结果卡。
// TextLabPage 这个"大组件"，把这些小组件摆在一起，拼成一整页。
export default function TextLabPage({ current, onNavigate }) {
  return (
    <AnimatedCardGrid className="dashboard-grid">
      {/* 顶部 hero：导航 + 大标题，两块都是两页共用的组件 */}
      <article className="hero-stage panel-full">
        <Nav current={current} onNavigate={onNavigate} />
        {/* 标题也从 site.js 里读，不再写死 */}
        <PageHeading title={textLab.heroTitle} subtitle={textLab.heroSubtitle} />
      </article>

      <InputCard />
      <ResultCard />
    </AnimatedCardGrid>
  );
}

// React有一个规则，这里面的有大写字母开头的标签，比如<InputCard />，也有小写字母开头的标签，比如<div>。
//小写字母开头的标签是HTML标签，大写字母开头的标签是React组件。
// React组件要是挂到html页面上的时候，就需要写入口文件；如果要是挂到一个大的React组件上，就不需要写入口文件。（组件和组件之间不需要这个入口文件，入口文件是给React和html用的）

// 整页就是几块积木拼起来的：导航、标题、输入卡、结果卡。
// TextLabPage 这个"大组件"，把这些小组件摆在一起，拼成一整页。  ->一些小组件->容器组件（包含一些全局的状态和行为）->最后放在一个大组件里面