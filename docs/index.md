---
hide:
  - navigation
  - toc
  - footer
comments: false
---

<div class="hero-section">

  
  <!-- 🌟 半透明遮罩层：防止背景太花哨导致文字看不清 -->
  <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(255, 255, 255, 0.4); backdrop-filter: blur(2px); z-index: -1;"></div>

  <div class="hero-content">
    <h1 class="hero-title">欢迎来到 <br/><span class="title-gradient">喵喵基础算法</span></h1>
   
    <div class="hero-code">
      <code>
      print("Hello World!");<br>
      printf("Hello World!");<br>           
      cout << "Hello World!";<br>
      System.out.println("Hello World!");<br>
      Console.WriteLine("Hello, World!");
      </code>
    </div>
    <div class="hero-buttons">
      <a href="home/" class="btn btn-primary">个人主页</a>
      <a href="basic-algo/" class="btn btn-secondary">基础算法</a>
      <a href="route-plan/" class="btn btn-secondary">路线规划</a>
      <a href="route/" class="btn btn-secondary">学习分享</a>
      <a href="computer-basic/" class="btn btn-secondary">电脑基础</a>
    </div>
  </div>
</div>

<!-- 下半部分：知识库侧边栏+卡片网格 -->
<div class="kb-container" style="margin-top: 2rem;">
  <!-- 左侧栏 -->
  <aside class="kb-sidebar">
    <div class="kb-profile">
      <img src="assets/gif/valesa.jpg" alt="头像" class="kb-avatar">
      <h3>喵喵知识库</h3>
      <p>欢迎来到喵喵基础算法，所有资源完全免费开放，开启全新阅读体验！<br>其中重要的部分大部分位于基础算法系列笔记中。</p>
      <a href="home/" class="kb-btn"><img src="assets/gif/大肥鱼13.jpg" alt="" class="fish-icon"> 查看指引</a>
    </div>
    
    <div class="kb-category-list">
      <h4><img src="assets/gif/大肥鱼.jpg" alt="" class="fish-icon"> 分类列表</h4>
      <ul>
        <li><a href="python/">Python 系列笔记 <img src="assets/gif/大肥鱼12.jpg" alt="" class="fish-icon"></a></li>
        <li><a href="c/">C语言系列笔记 <img src="assets/gif/大肥鱼6.jpg" alt="" class="fish-icon"></a></li>
        <li><a href="Dynamic Programming/">动态规划 <img src="assets/gif/大肥鱼7.jpg" alt="" class="fish-icon"></a></li>
        <li><a href="binary-search/">二分查找 <img src="assets/gif/大肥鱼20.jpg" alt="" class="fish-icon"></a></li>
      </ul>
    </div>
  </aside>

  <!-- 右侧主内容区 -->
  <main class="kb-main">
    <h2>基础算法系列笔记</h2>
    <p class="kb-desc">涵盖基础算法、数据结构等核心知识，打下坚实基础。</p>
    
    <!-- 🌟 所有卡片都在这个 kb-cards 容器内，网格排版才好看 -->
    <div class="kb-cards">
      <div class="kb-card">
        <span class="kb-tag tag-green">喵喵1</span>
        <h3>Python 核心内容</h3>
        <p>基于最新录制的 Python 课程。</p>
        <ul>
          <li><a href="python/">Python 笔记（一）基础语法</a></li>
          <li><a href="python/">Python 笔记（二）函数与模块</a></li>
        </ul>
      </div>
      
      <div class="kb-card">
        <span class="kb-tag tag-blue">喵喵2</span>
        <h3>C++ 进阶</h3>
        <p>从 C 语言过渡到面向对象编程。</p>
        <ul>
          <li><a href="cpp/">C++ 笔记（一）基础入门</a></li>
          <li><a href="cpp/">C++ 笔记（二）STL容器</a></li>
        </ul>
      </div>

      <div class="kb-card">
        <span class="kb-tag tag-blue">实用工具</span>
        <h3>大学作业神器</h3>
        <p>提供大学作业的辅助工具，帮助学生更高效学习和完成作业。</p>
        <ul>
          <li><a href="learning-tools/">学习通强制粘贴</a></li>
          <li><a href="learning-tools/">词达人速刷</a></li>
          <li><a href="learning-tools/">welearn速刷</a></li>
          <li><a href="learning-tools/">其他工具</a></li> <!-- 帮你把多余的 learning/ 改对了 -->
        </ul>
      </div>
    </div>
  </main>
</div>