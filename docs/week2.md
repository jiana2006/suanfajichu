# 第二周 · 图论

这一周主要是图论。

<h2>最短路径问题：</h2>

1.<h3>Dijkstra算法</h3>

Dijkstra算法是一种贪心算法，用于求解单源最短路径问题。



<div style="text-align:center;">
<img src="../assets/gif/图论.jpg" style="width:280px; max-width:100%;" alt="图论图片"></div>



<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Dijkstra 算法详解</title>
<style>
  :root {
    --bg: #f6f7fb;
    --card: #ffffff;
    --text: #1f2430;
    --muted: #5b6473;
    --primary: #4f6ef7;
    --primary-dark: #3b56d6;
    --border: #e4e7ef;
    --code-bg: #1e1e2e;
    --code-text: #e6e8f0;
    --warn-bg: #fff7e6;
    --warn-border: #f0b429;
    --tip-bg: #ecfdf5;
    --tip-border: #10b981;
    --note-bg: #eef4ff;
    --note-border: #4f6ef7;
    --danger-bg: #fef2f2;
    --danger-border: #ef4444;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
                 "Microsoft YaHei", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.75;
    font-size: 16px;
  }
  .container { max-width: 900px; margin: 0 auto; padding: 40px 24px 80px; }
  header { text-align: center; margin-bottom: 40px; }
  header h1 { font-size: 2.2rem; margin: 0 0 8px; color: var(--primary-dark); }
  header p { color: var(--muted); margin: 0; }
  .card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 24px 28px;
    margin-bottom: 24px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  }
  h2 {
    font-size: 1.4rem;
    margin: 0 0 16px;
    padding-left: 12px;
    border-left: 4px solid var(--primary);
    color: var(--primary-dark);
  }
  h3 { font-size: 1.1rem; margin: 20px 0 10px; color: #2a3142; }
  p { margin: 10px 0; }
  ul, ol { padding-left: 22px; margin: 10px 0; }
  li { margin: 6px 0; }
  code {
    background: #eef0f7;
    color: #c026d3;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: ui-monospace, "SF Mono", Consolas, Monaco, monospace;
    font-size: 0.92em;
  }
  pre {
    background: var(--code-bg);
    color: var(--code-text);
    padding: 18px 20px;
    border-radius: 10px;
    overflow-x: auto;
    font-size: 0.9rem;
    line-height: 1.65;
    margin: 14px 0;
    border: 1px solid #2a2a3c;
  }
  pre code { background: transparent; color: inherit; padding: 0; font-size: inherit; }
  table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 0.93rem; }
  th, td { border: 1px solid var(--border); padding: 9px 12px; text-align: left; }
  th { background: #f0f2f9; font-weight: 600; }
  tbody tr:nth-child(even) { background: #fafbfe; }
  tbody tr:hover { background: #eef2ff; }
  .toc {
    background: #fafbfe;
    border: 1px dashed var(--border);
    border-radius: 10px;
    padding: 16px 22px;
    margin-bottom: 28px;
  }
  .toc h3 { margin: 0 0 8px; font-size: 1rem; color: var(--muted); }
  .toc ol { margin: 0; columns: 2; }
  .toc a { color: var(--primary-dark); text-decoration: none; }
  .toc a:hover { text-decoration: underline; }
  .warn, .tip, .note, .danger {
    padding: 14px 18px;
    border-radius: 8px;
    margin: 16px 0;
    border-left: 4px solid;
    font-size: 0.95rem;
  }
  .warn { background: var(--warn-bg); border-color: var(--warn-border); }
  .tip  { background: var(--tip-bg);  border-color: var(--tip-border); }
  .note { background: var(--note-bg); border-color: var(--note-border); }
  .danger { background: var(--danger-bg); border-color: var(--danger-border); }
  .warn strong { color: #b45309; }
  .tip strong { color: #047857; }
  .note strong { color: var(--primary-dark); }
  .danger strong { color: #b91c1c; }
  .highlight { background: linear-gradient(transparent 60%, #ffe58a 60%); padding: 0 2px; }
  .badge {
    display: inline-block;
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 0.82em;
    font-weight: 600;
    margin-right: 6px;
  }
  .badge-ok { background: #d1fae5; color: #065f46; }
  .badge-no { background: #fee2e2; color: #991b1b; }
  footer { text-align: center; color: var(--muted); font-size: 0.88rem; margin-top: 40px; }
  @media (max-width: 600px) {
    .container { padding: 20px 14px 60px; }
    header h1 { font-size: 1.6rem; }
    .card { padding: 18px 16px; }
    .toc ol { columns: 1; }
  }
</style>
</head>
<body>
<div class="container">

  <header>
    <h1>Dijkstra 算法详解</h1>
    <p>单源最短路 · 贪心 · 堆优化 · 与 Prim / Bellman-Ford 的对比</p>
  </header>

  <nav class="toc">
    <h3>目录</h3>
    <ol>
      <li><a href="#s1">问题定义</a></li>
      <li><a href="#s2">核心思想</a></li>
      <li><a href="#s3">算法流程</a></li>
      <li><a href="#s4">手动模拟</a></li>
      <li><a href="#s5">正确性证明</a></li>
      <li><a href="#s6">为什么不能有负权边</a></li>
      <li><a href="#s7">两种实现</a></li>
      <li><a href="#s8">记录路径</a></li>
      <li><a href="#s9">复杂度分析</a></li>
      <li><a href="#s10">与其他算法对比</a></li>
      <li><a href="#s11">常见陷阱</a></li>
      <li><a href="#s12">总结</a></li>
    </ol>
  </nav>

  <!-- 1 -->
  <section class="card" id="s1">
    <h2>1. 问题定义:单源最短路</h2>
    <p><strong>输入</strong>:一张带权图 <code>G = (V, E)</code>,<strong>边权非负</strong>,一个源点 <code>s</code>。</p>
    <p><strong>输出</strong>:从 <code>s</code> 到<strong>每个顶点</strong> <code>v</code> 的最短路径长度 <code>dist[v]</code>。</p>
    <p>Dijkstra 解决的是:<strong>单源、非负边权、最短路</strong>。</p>
    <div class="danger">
      <strong>❌ 不适用场景:</strong>有负权边的图。原因见第 6 节。
    </div>
  </section>

  <!-- 2 -->
  <section class="card" id="s2">
    <h2>2. 核心思想:贪心 + 最短路的"单调性"</h2>
    <p>Dijkstra 的本质是<strong>维护两个集合</strong>:</p>
    <ul>
      <li><code>S</code>:<strong>已经确定最短路径</strong>的顶点集合</li>
      <li><code>V \ S</code>:还没确定最短路的顶点</li>
    </ul>
    <p>每一轮,从 <code>V \ S</code> 里挑一个 <code>dist[u]</code> <strong>最小</strong>的 <code>u</code>,把它加入 <code>S</code>,然后<strong>用 u 去松弛它的所有邻居</strong>:</p>
    <pre><code>for each 边 (u, v, w):
    if dist[v] &gt; dist[u] + w:
        dist[v] = dist[u] + w</code></pre>
    <p>重复 <code>n</code> 轮,所有点的最短路就确定了。</p>

    <div class="note">
      <strong>为什么贪心是对的?</strong>
      因为<strong>边权非负</strong>。设当前 <code>dist[u]</code> 是 <code>V \ S</code> 里最小的,那么 <code>u</code> 的最短路已经确定——任何经过 <code>V \ S</code> 中其他点的路径都会更长(因为还没走的边权 ≥ 0,加上去只会更大)。这一步的"单调性"就是 Dijkstra 成立的根本。
    </div>
  </section>

  <!-- 3 -->
  <section class="card" id="s3">
    <h2>3. 算法流程</h2>
    <pre><code>1. 初始化:dist[s] = 0,其余 dist[v] = INF,pre[] 全部 = -1
2. 重复 n 次:
   a. 在未确定的顶点中,找 dist[u] 最小的 u
   b. 若 dist[u] == INF,说明剩余点均不可达,退出
   c. 标记 u 已确定(vis[u] = 1)
   d. 对 u 的每个邻居 v:
        如果 dist[v] &gt; dist[u] + w(u,v):
            dist[v] = dist[u] + w(u,v)
            pre[v] = u
3. 结束,dist[v] 就是 s 到 v 的最短距离</code></pre>
    <p>其中 <code>dist[v]</code> 的含义是:<strong>当前已知的从 s 到 v 的最短距离上界</strong>。</p>
  </section>

  <!-- 4 -->
  <section class="card" id="s4">
    <h2>4. 手动模拟</h2>
    <p>图(5 个顶点,6 条无向边):</p>
    <pre><code>1 -2- 2      1 -1- 4
2 -4- 3      4 -3- 3
2 -5- 5      3 -1- 5</code></pre>
    <p><strong>从 <code>s = 1</code> 出发</strong>,初始 <code>dist = [0, ∞, ∞, ∞, ∞]</code>:</p>
    <table>
      <thead>
        <tr><th>轮次</th><th>S</th><th>dist</th><th>选中的 u</th><th>松弛结果</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>0</td>
          <td>{}</td>
          <td>d[1]=0, 其余 ∞</td>
          <td><strong>1</strong>(d=0)</td>
          <td>d[2]=2, d[4]=1</td>
        </tr>
        <tr>
          <td>1</td>
          <td>{1}</td>
          <td>d[2]=2, d[4]=1</td>
          <td><strong>4</strong>(d=1)</td>
          <td>d[3]=min(∞, 1+3)=4</td>
        </tr>
        <tr>
          <td>2</td>
          <td>{1,4}</td>
          <td>d[2]=2, d[3]=4</td>
          <td><strong>2</strong>(d=2)</td>
          <td>d[3]=min(4, 2+4)=4, d[5]=2+5=7</td>
        </tr>
        <tr>
          <td>3</td>
          <td>{1,4,2}</td>
          <td>d[3]=4, d[5]=7</td>
          <td><strong>3</strong>(d=4)</td>
          <td>d[5]=min(7, 4+1)=5</td>
        </tr>
        <tr>
          <td>4</td>
          <td>{1,4,2,3}</td>
          <td>d[5]=5</td>
          <td><strong>5</strong>(d=5)</td>
          <td>无(所有邻居已确定)</td>
        </tr>
      </tbody>
    </table>
    <p><strong>最终结果</strong>:</p>
    <pre><code>dist[1] = 0
dist[2] = 2   (路径 1 → 2)
dist[4] = 1   (路径 1 → 4)
dist[3] = 4   (路径 1 → 4 → 3)
dist[5] = 5   (路径 1 → 4 → 3 → 5)</code></pre>
    <div class="note">
      注意第 2 轮:选 <code>2</code> 而不是 <code>3</code>,因为 <code>d[2]=2 &lt; d[3]=4</code>。
      第 3 轮 <code>d[5]</code> 从 7 被 <code>3</code> 松弛到 5,这就是"后到的路径也能更新"。
    </div>
  </section>

  <!-- 5 -->
  <section class="card" id="s5">
    <h2>5. 正确性证明(归纳 + 反证)</h2>
    <p><strong>定理</strong>:每轮选中的 <code>u</code>,<code>dist[u]</code> 就是 <code>s</code> 到 <code>u</code> 的最短距离。</p>
    <p><strong>证明(数学归纳法)</strong>:</p>
    <ul>
      <li><strong>基础</strong>:第一轮选 <code>s</code>,<code>dist[s] = 0</code> 显然正确。</li>
      <li><strong>归纳假设</strong>:前 <code>k</code> 轮选中的点,<code>dist[]</code> 都是正确的最短路。</li>
      <li><strong>归纳步骤</strong>:第 <code>k+1</code> 轮选中 <code>u</code>。假设存在更短路径 <code>P</code> 到 <code>u</code>,设 <code>P</code> 上第一个不在 <code>S</code> 中的点为 <code>x</code>,<code>x</code> 的前驱为 <code>y</code>(<code>y ∈ S</code>)。那么:
        <pre style="margin:10px 0;"><code>dist[x] ≤ dist[y] + w(y, x) ≤ 长度(P 到 x) ≤ 长度(P)</code></pre>
        又因为 <code>u</code> 是 <code>V \ S</code> 中 <code>dist</code> 最小的,<code>dist[u] ≤ dist[x] ≤ 长度(P)</code>,与"P 更短"矛盾。
      </li>
    </ul>
    <p><span class="highlight"><strong>所以 <code>dist[u]</code> 就是最短距离。</strong></span> ∎</p>
    <p>证的关键用到了 <code>w(y,x) ≥ 0</code>——保证 <code>dist[x]</code> 不会因为走一段负权边而变小。</p>
  </section>

  <!-- 6 -->
  <section class="card" id="s6">
    <h2>6. 为什么不能有负权边</h2>
    <p>Dijkstra 的核心假设是:<strong>一旦 <code>u</code> 出队,它的最短路就永久确定,不会再被更短的路径覆盖</strong>。这个假设在负权边下会崩溃。</p>

    <h3>反例</h3>
    <pre><code>顶点:1, 2, 3
边:
  1 → 2  权 2
  1 → 3  权 3
  2 → 3  权 -2   ← 负权边</code></pre>
    <p>从 <code>1</code> 出发:</p>
    <ol>
      <li>第 1 轮选 <code>1</code>,松弛:<code>d[2]=2, d[3]=3</code></li>
      <li>第 2 轮选 <code>2</code>(<code>d=2</code>),松弛:<code>d[3] = min(3, 2 + (-2)) = 0</code></li>
      <li>第 3 轮选 <code>3</code>(<code>d=0</code>) ✅ 这个碰巧对</li>
    </ol>
    <p>换个顺序:</p>
    <ol>
      <li>第 1 轮选 <code>1</code>,<code>d[2]=2, d[3]=3</code></li>
      <li>第 2 轮选 <code>3</code>?不行,<code>d[2]=2 &lt; d[3]=3</code>,所以还是选 <code>2</code>。</li>
    </ol>
    <p>换一条路径结构:</p>
    <pre><code>1 → 3  权 1      (直接到 3 很近)
1 → 2  权 10
2 → 3  权 -9</code></pre>
    <p>从 <code>1</code> 出发,<code>d[3] = 1</code>,<code>d[2] = 10</code>。<strong>第 2 轮先选 3</strong>(<code>d=1 &lt; 10</code>),<code>3</code> 出队并标记"已确定"。</p>
    <p>然后第 3 轮选 2,松弛时想更新 <code>3</code>:<code>d[3] = 10 + (-9) = 1</code>,<strong>和之前一样</strong>,没变。</p>
    <p>再构造个更明显的:</p>
    <pre><code>1 → 3  权 5
1 → 2  权 10
2 → 3  权 -20</code></pre>
    <ol>
      <li>第 1 轮:<code>d[3]=5, d[2]=10</code></li>
      <li>第 2 轮:选 <code>3</code>(<code>d=5 &lt; 10</code>),<strong>3 出队,标记确定</strong></li>
      <li>第 3 轮:选 <code>2</code>,松弛 <code>3</code> 得 <code>10 + (-20) = -10</code>,<strong>但 3 已经被"确定"了,不再更新</strong></li>
    </ol>
    <p>结果 <code>d[3] = 5</code>,<strong>但真正的最短路是 <code>1 → 2 → 3</code>,长 -10</strong>。</p>

    <div class="danger">
      <strong>总结:</strong>负权边下,"先确定的点"可能后面会被更短的路径推翻,贪心不成立。此时要用 <strong>Bellman-Ford</strong>、<strong>SPFA</strong> 或 <strong>Floyd</strong>。
    </div>
  </section>

  <!-- 7 -->
  <section class="card" id="s7">
    <h2>7. 两种实现</h2>

    <h3>7.1 朴素版 O(n²)</h3>
    <p>每轮线性扫描找最小 <code>dist</code>,适合稠密图 <code>n ≤ 500</code>。</p>
    <pre><code>ll dijkstra(int n, int s, ll g[][N]) {
    vector&lt;ll&gt; dist(n+1, INF);
    vector&lt;int&gt; vis(n+1, 0);
    dist[s] = 0;

    for (int iter = 1; iter &lt;= n; iter++) {
        int u = -1;
        for (int i = 1; i &lt;= n; i++)
            if (!vis[i] &amp;&amp; (u == -1 || dist[i] &lt; dist[u]))
                u = i;
        if (dist[u] == INF) break;
        vis[u] = 1;

        for (int v = 1; v &lt;= n; v++)
            if (!vis[v] &amp;&amp; dist[u] + g[u][v] &lt; dist[v])
                dist[v] = dist[u] + g[u][v];
    }
    return dist;
}</code></pre>

    <h3>7.2 堆优化版 O((n + m) log n)【竞赛标准】</h3>
    <p>用 <code>priority_queue</code> 维护"按 dist 排序",适合 <code>n, m ≤ 1e5</code>。</p>
    <pre><code>#include&lt;bits/stdc++.h&gt;
using namespace std;
typedef long long ll;
const int N = 1e5+10;
const int M = N * 2;
const ll INF = 0x3f3f3f3f3f3f3f3fLL;

int n, m;
int h[N], nxt[M], to[M], val[M], cnt;
ll dist[N];
int pre[N];
int vis[N];

void add(int a, int b, int c) {
    to[cnt] = b; val[cnt] = c;
    nxt[cnt] = h[a]; h[a] = cnt++;
}

void dijkstra(int s) {
    fill(dist, dist + n + 1, INF);
    priority_queue&lt;pair&lt;ll,int&gt;,
                   vector&lt;pair&lt;ll,int&gt;&gt;,
                   greater&lt;&gt;&gt; pq;
    dist[s] = 0;
    pre[s] = 0;
    pq.push({0, s});

    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d &gt; dist[u]) continue;     // 过期节点,跳过

        for (int i = h[u]; i != -1; i = nxt[i]) {
            int v = to[i], w = val[i];
            if (dist[v] &gt; d + w) {
                dist[v] = d + w;
                pre[v] = u;
                pq.push({dist[v], v});
            }
        }
    }
}</code></pre>

    <div class="tip">
      <strong>关键细节:</strong>
      <code>if (d &gt; dist[u]) continue;</code> 这行必须有,否则一个节点可能被多次处理(堆里 push 了多个版本的 <code>u</code>),虽然结果对但性能差。
    </div>
  </section>

  <!-- 8 -->
  <section class="card" id="s8">
    <h2>8. 记录并输出最短路径</h2>
    <p>在松弛时加一行 <code>pre[v] = u</code>,回溯即可得到路径:</p>
    <pre><code>// 在 dijkstra 里的松弛部分加:
if (dist[v] &gt; d + w) {
    dist[v] = d + w;
    pre[v] = u;              // ★ 记录前驱
    pq.push({dist[v], v});
}

// 输出从 s 到 t 的路径
vector&lt;int&gt; path;
for (int x = t; x != 0; x = pre[x]) {
    path.push_back(x);
}
reverse(path.begin(), path.end());

for (int i = 0; i &lt; path.size(); i++) {
    cout &lt;&lt; path[i];
    if (i + 1 &lt; (int)path.size()) cout &lt;&lt; " ";
}
cout &lt;&lt; endl;

// 若 dist[t] == INF,说明不可达
if (dist[t] == INF) cout &lt;&lt; -1 &lt;&lt; endl;</code></pre>

    <div class="note">
      <strong>为什么回溯能停?</strong> <code>pre[s] = 0</code> 作为哨兵,<code>0</code> 是顶点编号里不用的,循环到 <code>0</code> 自动停。
    </div>
  </section>

  <!-- 9 -->
  <section class="card" id="s9">
    <h2>9. 复杂度分析</h2>
    <table>
      <thead>
        <tr><th>实现</th><th>时间复杂度</th><th>空间复杂度</th><th>适用</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>朴素 O(n²)</td>
          <td>O(n²)</td>
          <td>O(n²)(邻接矩阵)</td>
          <td>稠密图 n ≤ 500</td>
        </tr>
        <tr>
          <td>堆优化(二叉堆)</td>
          <td>O((n + m) log n)</td>
          <td>O(n + m)</td>
          <td>稀疏图 m ≤ 1e5</td>
        </tr>
        <tr>
          <td>堆优化(斐波那契堆)</td>
          <td>O(m + n log n)</td>
          <td>O(n + m)</td>
          <td>理论最优,竞赛少用</td>
        </tr>
      </tbody>
    </table>
    <div class="tip">
      <strong>实际选择:</strong>
      <code>n, m ≤ 1e5</code> → 堆优化;
      <code>n ≤ 500, m ≈ n²</code> → 朴素;
      <code>边权为 0/1</code> → 用 <strong>0-1 BFS</strong>,复杂度降到 <code>O(n + m)</code>。
    </div>
  </section>

  <!-- 10 -->
  <section class="card" id="s10">
    <h2>10. 与其他算法对比</h2>
    <table>
      <thead>
        <tr><th>算法</th><th>问题</th><th>负权边</th><th>复杂度</th><th>适用</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Dijkstra</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-no">✗</span></td>
          <td>O((n+m)log n)</td>
          <td>非负权,稀疏图</td>
        </tr>
        <tr>
          <td><strong>Bellman-Ford</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-ok">✓</span></td>
          <td>O(n·m)</td>
          <td>负权边,可判负环</td>
        </tr>
        <tr>
          <td><strong>SPFA</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-ok">✓</span></td>
          <td>期望 O(m),最坏 O(n·m)</td>
          <td>负权边,竞赛慎用</td>
        </tr>
        <tr>
          <td><strong>Floyd</strong></td>
          <td>全源最短路</td>
          <td><span class="badge badge-ok">✓</span></td>
          <td>O(n³)</td>
          <td>n ≤ 500,小图</td>
        </tr>
        <tr>
          <td><strong>0-1 BFS</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-no">✗</span></td>
          <td>O(n + m)</td>
          <td>边权仅 0/1</td>
        </tr>
        <tr>
          <td><strong>Prim</strong></td>
          <td>最小生成树</td>
          <td>—</td>
          <td>O((n+m)log n)</td>
          <td>MST,稠密图</td>
        </tr>
      </tbody>
    </table>

    <h3>Dijkstra vs Prim:一句代码的差别</h3>
    <p>两个算法骨架几乎一模一样,<strong>只有松弛这一行不同</strong>:</p>
    <pre><code>// Dijkstra:累加路径长度
dist[v] = min(dist[v], d + w);

// Prim:只取边权
dist[v] = min(dist[v], w);</code></pre>
    <div class="note">
      <strong>一句话记住:</strong>
      <strong>Dijkstra 看的是"到起点的距离",Prim 看的是"到集合的距离"。</strong>
    </div>
  </section>

  <!-- 11 -->
  <section class="card" id="s11">
    <h2>11. 常见陷阱</h2>

    <div class="warn">
      <strong>1. <code>dist</code> 和 <code>d + w</code> 用 <code>int</code> 会溢出</strong><br>
      <code>n × wi ≤ 1e5 × 1e6 = 1e11</code>,远超 <code>int</code> 的 2.1e9。
      <code>dist</code>、<code>d</code>、优先队列 <code>pair</code> 第一项都必须是 <code>long long</code>,
      <code>INF</code> 用 <code>0x3f3f3f3f3f3f3f3fLL</code>。
    </div>

    <div class="warn">
      <strong>2. 忘记处理"过期节点"</strong><br>
      堆里可能有多个 <code>u</code> 的旧版本,<code>if (d &gt; dist[u]) continue;</code> 必须有。
      不加不影响结果,但会让算法变慢。
    </div>

    <div class="warn">
      <strong>3. 不连通判断</strong><br>
      不可达时 <code>dist[t] == INF</code>,要输出 <code>-1</code>(或题目指定的值)。
      不要直接输出 <code>dist[t]</code>,会得到 <code>INF</code>。
    </div>

    <div class="warn">
      <strong>4. 重边、自环</strong><br>
      重边:堆优化里 <code>dist[v] &gt; d + w</code> 会取较小的边,天然处理。<br>
      自环:<code>u → u</code> 的边在松弛时 <code>d + w &gt; d</code>,不会更新。
    </div>

    <div class="warn">
      <strong>5. <code>vis</code> 标记的时机</strong><br>
      堆优化里<strong>不要</strong>用 <code>vis</code> 判重(过期节点跳过就够了)。
      如果非要用,必须在<strong>出队时</strong>标记,不能在松弛时标记。
    </div>

    <div class="warn">
      <strong>6. 多组数据要清空</strong><br>
      <code>memset(h, -1, sizeof h)</code> 只清了 <code>head</code>。
      <code>dist</code> 用 <code>fill(dist, dist + n + 1, INF)</code> 清(不是 <code>memset</code>,因为 <code>long long</code> 的 <code>INF</code> 不能用字节填充)。
    </div>

    <div class="warn">
      <strong>7. <code>M = N * 2</code> 在 <code>m = 1e5</code> 无向图刚好够</strong><br>
      但若还要加反向边(网络流),<code>M</code> 要再翻倍。安全起见开 <code>M = N * 4</code>。
    </div>

    <div class="warn">
      <strong>8. 多源最短路</strong><br>
      建一个虚源 <code>0</code>,连到每个源点权为 <code>0</code>,再跑一遍 Dijkstra。
      初始化时所有源点 <code>dist = 0</code> 一起入队也行。
    </div>
  </section>

  <!-- 12 -->
  <section class="card" id="s12">
    <h2>12. 总结:一句话记住 Dijkstra</h2>
    <div class="tip" style="font-size:1.05rem;">
      <strong>"每次把离源点最近的点拉进来,用它去更新邻居,直到所有点处理完。"</strong>
    </div>
    <ul>
      <li>靠<strong>非负边权</strong>保证贪心正确</li>
      <li>堆优化 <code>O((n+m)log n)</code> 是竞赛标准版</li>
      <li>和 Prim 只差在松弛时用 <code>d + w</code> 还是 <code>w</code></li>
      <li>和 Bellman-Ford 只差在"是否允许负权边"</li>
      <li>记得:<code>long long</code>、过期节点跳过、不可达判 <code>INF</code>、多组数据清数组</li>
    </ul>
  </section>

  <footer>
    Dijkstra 算法详解 · 单源最短路专题 · 纯 HTML/CSS,离线可用
  </footer>

</div>
</body>
</html>



Dijkstra算法的思路是：每次从当前未访问的节点中选择距离起点最近的节点，将其加入到已访问节点集合中。

Dijkstra算法的时间复杂度为O(n^2)，优化版本的时间复杂度为O(mlogn)。

使用前提：图中没有负权边。

朴素版本：O(n^2)：稠密图

堆优化：O(mlogn)：稀疏图


当有负权边时，Dijkstra算法不能用于求解最短路径问题。我们可以使用Bellman-Ford算法。Bellman-Ford算法的时间复杂度为O(nm)，空间复杂度为O(n)。

Bellman-Ford算法的思路是：重复n-1次，每次更新所有边的最短路径。

或者使用SPFA算法。SPFA算法的时间复杂度为O(nm)，空间复杂度为O(n)。



多源汇最短路径问题：Floyd算法 O(n^3)





dijkstra朴素版：

```cpp title="dijkstra朴素版 代码"
#include<bits/stdc++.h>
using namespace std;
 
#define endl '\n'
typedef long long ll;
 
const int N = 1e5+10;
const int M = N * 2;
const ll INF = 0x3f3f3f3f3f3f3f3fLL;   // ★ 改 ll 大值
 
ll dist[N];                             // ★ int → ll
int pre[N];
 
int n, m;
int h[N], nxt[M], to[M], val[M], cnt;
 
void add(int a, int b, int c){
    to[cnt] = b;
    val[cnt] = c;
    nxt[cnt] = h[a];
    h[a] = cnt++;
}
 
void dijkstra(int s){
    fill(dist, dist + n + 1, INF);
    priority_queue<pair<ll,int>, vector<pair<ll,int>>, greater<>> pq;   // ★ pair<ll,int>
 
    dist[s] = 0;
    pre[s] = 0;
    pq.push({0, s});
 
    while (!pq.empty()){
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
 
        for (int i = h[u]; i != -1; i = nxt[i]){
            int v = to[i], w = val[i];
            if (dist[v] > d + w){
                dist[v] = d + w;
                pre[v] = u;
                pq.push({dist[v], v});
            }
        }
    }
}
 
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
 
    cnt = 0;
    memset(h, -1, sizeof h);
    cin >> n >> m;
 
    for (int i = 0; i < m; i++){
        int a, b, c;
        cin >> a >> b >> c;
        add(a, b, c);
        add(b, a, c);
    }
 
    dijkstra(1);
 
    int t = n;
 
    if (dist[t] == INF){
        cout << -1 << endl;
        return 0;
    }
 
    vector<int> path;
    for (int x = t; x != 0; x = pre[x]){
        path.push_back(x);
    }
    reverse(path.begin(), path.end());
 
    for (int j = 0; j < (int)path.size(); j++){
        cout << path[j];
        if (j + 1 < (int)path.size()) cout << " ";   // ★ 末尾不输出多余空格
    }
    cout << endl;
 
    return 0;
}

```

dijkstra堆优化版：O(mlogn)


```cpp title="dijkstra堆优化版 代码"
#include <bits/stdc++.h>
using namespace std;

using ll = long long;
const ll INF = 4e18;            // 避免加法溢出
const int MAXN = 2e5 + 10;

struct Edge {
    int to;
    ll w;
};
vector<Edge> g[MAXN];

ll dist[MAXN];
int pre[MAXN];                  // 记录前驱节点, 用于还原路径

void dijkstra(int s, int n) {
    fill(dist, dist + n + 1, INF);
    fill(pre, pre + n + 1, -1);

    // 小根堆: (距离, 节点)
    priority_queue<pair<ll, int>, vector<pair<ll, int>>, greater<>> pq;
    dist[s] = 0;
    pq.push({0, s});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();

        if (d > dist[u]) continue;      // 过期节点, 跳过
        // if (u == t) return;          // 提前退出优化 (只求单点最短路时可用)

        for (auto &e : g[u]) {
            int v = e.to;
            ll nd = d + e.w;
            if (nd < dist[v]) {
                dist[v] = nd;
                pre[v] = u;
                pq.push({nd, v});
            }
        }
    }
}

// 还原 s -> t 的路径 (逆序)
vector<int> getPath(int s, int t) {
    vector<int> path;
    for (int u = t; u != -1; u = pre[u]) path.push_back(u);
    reverse(path.begin(), path.end());
    if (path.empty() || path[0] != s) path.clear();
    return path;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, s, t;
    cin >> n >> m >> s >> t;
    for (int i = 0; i < m; i++) {
        int u, v; ll w;
        cin >> u >> v >> w;
        g[u].push_back({v, w});
        g[v].push_back({u, w});     // 无向图时加上, 有向图去掉
    }

    dijkstra(s, n);

    if (dist[t] >= INF / 2) cout << -1 << '\n';
    else cout << dist[t] << '\n';

    return 0;
}


```




<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Bellman-Ford 算法详解</title>
<style>
  :root {
    --bg: #f6f7fb;
    --card: #ffffff;
    --text: #1f2430;
    --muted: #5b6473;
    --primary: #4f6ef7;
    --primary-dark: #3b56d6;
    --border: #e4e7ef;
    --code-bg: #1e1e2e;
    --code-text: #e6e8f0;
    --warn-bg: #fff7e6;
    --warn-border: #f0b429;
    --tip-bg: #ecfdf5;
    --tip-border: #10b981;
    --note-bg: #eef4ff;
    --note-border: #4f6ef7;
    --danger-bg: #fef2f2;
    --danger-border: #ef4444;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
                 "Microsoft YaHei", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.75;
    font-size: 16px;
  }
  .container { max-width: 900px; margin: 0 auto; padding: 40px 24px 80px; }
  header { text-align: center; margin-bottom: 40px; }
  header h1 { font-size: 2.2rem; margin: 0 0 8px; color: var(--primary-dark); }
  header p { color: var(--muted); margin: 0; }
  .card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 24px 28px;
    margin-bottom: 24px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  }
  h2 {
    font-size: 1.4rem;
    margin: 0 0 16px;
    padding-left: 12px;
    border-left: 4px solid var(--primary);
    color: var(--primary-dark);
  }
  h3 { font-size: 1.1rem; margin: 20px 0 10px; color: #2a3142; }
  p { margin: 10px 0; }
  ul, ol { padding-left: 22px; margin: 10px 0; }
  li { margin: 6px 0; }
  code {
    background: #eef0f7;
    color: #c026d3;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: ui-monospace, "SF Mono", Consolas, Monaco, monospace;
    font-size: 0.92em;
  }
  pre {
    background: var(--code-bg);
    color: var(--code-text);
    padding: 18px 20px;
    border-radius: 10px;
    overflow-x: auto;
    font-size: 0.9rem;
    line-height: 1.65;
    margin: 14px 0;
    border: 1px solid #2a2a3c;
  }
  pre code { background: transparent; color: inherit; padding: 0; font-size: inherit; }
  table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 0.93rem; }
  th, td { border: 1px solid var(--border); padding: 9px 12px; text-align: left; }
  th { background: #f0f2f9; font-weight: 600; }
  tbody tr:nth-child(even) { background: #fafbfe; }
  tbody tr:hover { background: #eef2ff; }
  .toc {
    background: #fafbfe;
    border: 1px dashed var(--border);
    border-radius: 10px;
    padding: 16px 22px;
    margin-bottom: 28px;
  }
  .toc h3 { margin: 0 0 8px; font-size: 1rem; color: var(--muted); }
  .toc ol { margin: 0; columns: 2; }
  .toc a { color: var(--primary-dark); text-decoration: none; }
  .toc a:hover { text-decoration: underline; }
  .warn, .tip, .note, .danger {
    padding: 14px 18px;
    border-radius: 8px;
    margin: 16px 0;
    border-left: 4px solid;
    font-size: 0.95rem;
  }
  .warn { background: var(--warn-bg); border-color: var(--warn-border); }
  .tip  { background: var(--tip-bg);  border-color: var(--tip-border); }
  .note { background: var(--note-bg); border-color: var(--note-border); }
  .danger { background: var(--danger-bg); border-color: var(--danger-border); }
  .warn strong { color: #b45309; }
  .tip strong { color: #047857; }
  .note strong { color: var(--primary-dark); }
  .danger strong { color: #b91c1c; }
  .highlight { background: linear-gradient(transparent 60%, #ffe58a 60%); padding: 0 2px; }
  .badge {
    display: inline-block;
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 0.82em;
    font-weight: 600;
    margin-right: 6px;
  }
  .badge-ok { background: #d1fae5; color: #065f46; }
  .badge-no { background: #fee2e2; color: #991b1b; }
  footer { text-align: center; color: var(--muted); font-size: 0.88rem; margin-top: 40px; }
  @media (max-width: 600px) {
    .container { padding: 20px 14px 60px; }
    header h1 { font-size: 1.6rem; }
    .card { padding: 18px 16px; }
    .toc ol { columns: 1; }
  }
</style>
</head>
<body>
<div class="container">

  <header>
    <h1>Bellman-Ford 算法详解</h1>
    <p>单源最短路 · 负权边 · 负环检测 · 与 Dijkstra / SPFA 的对比</p>
  </header>

  <nav class="toc">
    <h3>目录</h3>
    <ol>
      <li><a href="#s1">问题定义</a></li>
      <li><a href="#s2">核心思想</a></li>
      <li><a href="#s3">算法流程</a></li>
      <li><a href="#s4">手动模拟</a></li>
      <li><a href="#s5">为什么能处理负权边</a></li>
      <li><a href="#s6">正确性证明</a></li>
      <li><a href="#s7">负环检测</a></li>
      <li><a href="#s8">完整代码</a></li>
      <li><a href="#s9">复杂度与优化</a></li>
      <li><a href="#s10">与其他算法对比</a></li>
      <li><a href="#s11">常见陷阱</a></li>
      <li><a href="#s12">总结</a></li>
    </ol>
  </nav>

  <!-- 1 -->
  <section class="card" id="s1">
    <h2>1. 问题定义:带负权边的单源最短路</h2>
    <p><strong>输入</strong>:一张带权图 <code>G = (V, E)</code>,<strong>边权可正可负</strong>,一个源点 <code>s</code>。</p>
    <p><strong>输出</strong>:</p>
    <ul>
      <li>从 <code>s</code> 到每个顶点 <code>v</code> 的最短路径长度 <code>dist[v]</code>(若可达)</li>
      <li>若图中<strong>存在从 s 可达的负环</strong>,则最短路径无意义,需报告"存在负环"</li>
    </ul>
    <div class="danger">
      <strong>⚠️ 与 Dijkstra 的根本区别:</strong>
      Dijkstra 只能处理<strong>非负边权</strong>,Bellman-Ford <strong>允许负权边</strong>,并能<strong>检测负环</strong>。代价是复杂度更高:<code>O(n·m)</code> vs <code>O((n+m)log n)</code>。
    </div>
  </section>

  <!-- 2 -->
  <section class="card" id="s2">
    <h2>2. 核心思想:反复松弛 <code>n - 1</code> 轮</h2>
    <p>Bellman-Ford 的核心操作叫<strong>松弛(relax)</strong>:</p>
    <pre><code>for each 边 (u, v, w):
    if dist[u] + w &lt; dist[v]:
        dist[v] = dist[u] + w</code></pre>
    <p>意思是:"如果经过 <code>u</code> 再到 <code>v</code> 更近,就更新 <code>v</code>"。</p>

    <h3>关键洞察</h3>
    <p>一条最短路径最多经过 <strong><code>n - 1</code> 条边</strong>(没有重复顶点)。</p>
    <p>所以,只要做 <strong><code>n - 1</code> 轮</strong>松弛,每一轮保证至少多确定一条边的长度:</p>
    <ul>
      <li>第 1 轮:确定所有"<strong>走 1 条边</strong>能到"的最短路</li>
      <li>第 2 轮:确定所有"<strong>走 2 条边</strong>能到"的最短路</li>
      <li>...</li>
      <li>第 <code>n-1</code> 轮:确定所有"走 <code>n-1</code> 条边"能到的最短路</li>
    </ul>
    <p>再做第 <code>n</code> 轮,如果还能松弛,说明<strong>存在负环</strong>——因为最短路径不会需要走 <code>n</code> 条边。</p>

    <div class="note">
      <strong>一句话记住:</strong>
      "松弛 n-1 轮保证正确;再试一轮还能更新 = 负环。"
    </div>
  </section>

  <!-- 3 -->
  <section class="card" id="s3">
    <h2>3. 算法流程</h2>
    <pre><code>1. 初始化:dist[s] = 0,其余 dist[v] = INF,pre[] = -1
2. 重复 n-1 轮:
   for 每条边 (u, v, w):
       if dist[u] != INF && dist[v] &gt; dist[u] + w:
           dist[v] = dist[u] + w
           pre[v] = u
   (若某轮完全没更新,可提前 break)
3. 负环检测:再做一轮
   for 每条边 (u, v, w):
       if dist[u] != INF && dist[v] &gt; dist[u] + w:
           return "存在负环"
4. 输出 dist[] 和路径</code></pre>
    <p>算法本身就是<strong>枚举所有边</strong>,不管图的形状,边可以存在任意数据结构里——通常用<strong>边的列表</strong>,而不是邻接表。</p>
  </section>

  <!-- 4 -->
  <section class="card" id="s4">
    <h2>4. 手动模拟</h2>
    <p>图(5 个顶点,6 条边,含负权):</p>
    <pre><code>1 → 2  权 3
1 → 3  权 5
2 → 3  权 -2
3 → 4  权 4
2 → 4  权 7
3 → 5  权 1</code></pre>
    <p><strong>从 <code>s = 1</code> 出发</strong>,初始 <code>dist = [0, ∞, ∞, ∞, ∞]</code>:</p>

    <h3>第 1 轮(遍历所有边一次)</h3>
    <table>
      <thead><tr><th>处理的边</th><th>dist</th><th>是否更新</th></tr></thead>
      <tbody>
        <tr><td>1→2 (3)</td><td>d[2]=3</td><td>✓</td></tr>
        <tr><td>1→3 (5)</td><td>d[3]=5</td><td>✓</td></tr>
        <tr><td>2→3 (-2)</td><td>d[3]=min(5, 3-2)=1</td><td>✓</td></tr>
        <tr><td>3→4 (4)</td><td>d[4]=1+4=5</td><td>✓</td></tr>
        <tr><td>2→4 (7)</td><td>d[4]=min(5, 3+7)=5</td><td>✗</td></tr>
        <tr><td>3→5 (1)</td><td>d[5]=1+1=2</td><td>✓</td></tr>
      </tbody>
    </table>
    <p>轮 1 结束:<code>dist = [0, 3, 1, 5, 2]</code></p>

    <h3>第 2 轮</h3>
    <table>
      <thead><tr><th>处理的边</th><th>dist</th><th>是否更新</th></tr></thead>
      <tbody>
        <tr><td>1→2 (3)</td><td>d[2]=3</td><td>✗</td></tr>
        <tr><td>1→3 (5)</td><td>d[3]=1</td><td>✗</td></tr>
        <tr><td>2→3 (-2)</td><td>d[3]=1</td><td>✗</td></tr>
        <tr><td>3→4 (4)</td><td>d[4]=1+4=5</td><td>✗</td></tr>
        <tr><td>2→4 (7)</td><td>d[4]=3+7=10</td><td>✗</td></tr>
        <tr><td>3→5 (1)</td><td>d[5]=1+1=2</td><td>✗</td></tr>
      </tbody>
    </table>
    <p>轮 2 <strong>没有更新</strong>,可提前结束。</p>

    <p><strong>最终结果</strong>:</p>
    <pre><code>dist[1] = 0
dist[2] = 3   (1 → 2)
dist[3] = 1   (1 → 2 → 3)
dist[4] = 5   (1 → 2 → 3 → 4)
dist[5] = 2   (1 → 2 → 3 → 5)</code></pre>

    <div class="note">
      <strong>为什么第 1 轮就收敛了?</strong> 因为边的处理顺序碰巧"顺"了:
      <code>1→2</code> 先于 <code>2→3</code>,<code>2→3</code> 先于 <code>3→4</code>。
      最坏情况(边序完全逆着最短路径的顺序)才需要 <code>n-1</code> 轮。
    </div>
  </section>

  <!-- 5 -->
  <section class="card" id="s5">
    <h2>5. 为什么能处理负权边</h2>
    <p>Dijkstra 挂掉的原因:一旦点出队就"确定",不再允许被推翻。<strong>Bellman-Ford 没有这个假设</strong>。</p>

    <p>看一个 Dijkstra 会挂的例子:</p>
    <pre><code>1 → 3  权 5
1 → 2  权 10
2 → 3  权 -20</code></pre>
    <p><strong>Bellman-Ford</strong> 从 1 出发:</p>
    <ul>
      <li>第 1 轮:<code>d[3]=5, d[2]=10</code>(顺序好)</li>
      <li>第 2 轮:<code>2→3 (-20)</code> 让 <code>d[3] = 10 - 20 = -10</code> ✅</li>
    </ul>
    <p>只要<strong>还能松弛就继续</strong>,负权边的"更短路径"不会被错过。</p>

    <div class="note">
      <strong>本质区别:</strong>Dijkstra 每轮"锁定"一个点;Bellman-Ford 每轮"重新检查所有边",直到收敛。
      这正是它能处理负权、也能检测负环的原因。
    </div>
  </section>

  <!-- 6 -->
  <section class="card" id="s6">
    <h2>6. 正确性证明</h2>
    <p><strong>定理</strong>:经过 <code>n-1</code> 轮松弛后,<code>dist[v]</code> 就是从 <code>s</code> 到 <code>v</code> 的最短距离。</p>

    <p><strong>证明(数学归纳法)</strong>:</p>
    <p>设 <code>d_k[v]</code> 表示第 <code>k</code> 轮结束后的 <code>dist[v]</code>,<code>δ[v]</code> 表示真正的最短距离。</p>
    <p><strong>归纳命题</strong>:<code>d_k[v] ≤ δ[v]</code> 对所有 <code>k</code> 成立,且 <code>d_k[v]</code> 至多是"<code>s</code> 到 <code>v</code> 经过 <code>≤ k</code> 条边的最短路"。</p>

    <ul>
      <li><strong>基础(k=0)</strong>:<code>d_0[s]=0, 其余 ∞</code>,显然成立。</li>
      <li><strong>归纳步骤</strong>:假设第 <code>k</code> 轮结束满足命题。设 <code>v</code> 经过 <code>k+1</code> 条边的最短路是 <code>s → ... → u → v</code>,其中 <code>u</code> 是 <code>v</code> 的前驱,<code>s→u</code> 用 <code>k</code> 条边。
        第 <code>k+1</code> 轮处理边 <code>(u, v, w)</code> 时:<code>dist[u] ≤ δ_k[u]</code>,所以 <code>dist[v] ≤ dist[u] + w ≤ δ_k[u] + w = δ_{k+1}[v]</code>。</li>
      <li><strong>终止</strong>:<code>v</code> 的最短路最多 <code>n-1</code> 条边(简单路径),所以 <code>d_{n-1}[v] = δ[v]</code>。</li>
    </ul>
    <p><span class="highlight"><strong>同时 <code>d_k[v] ≥ δ[v]</code></strong></span>(因为每次更新都是一条实际路径的长度,不可能小于最短距离)。两边合起来 <code>d_{n-1}[v] = δ[v]</code>。∎</p>
  </section>

  <!-- 7 -->
  <section class="card" id="s7">
    <h2>7. 负环检测</h2>
    <p><strong>负环</strong>:边权和为负的环路,例如 <code>2 → 3 (-5), 3 → 2 (-5)</code>,总和 -10。</p>
    <p>如果从 <code>s</code> 可达某个负环,那么可以无限次绕负环,<code>dist</code> 会<strong>一直变小、永远不收敛</strong>——最短路径不存在(可视为 -∞)。</p>

    <h3>检测方法</h3>
    <p>做完 <code>n-1</code> 轮后再遍历所有边一次:</p>
    <pre><code>bool hasNegativeCycle = false;
for each 边 (u, v, w):
    if dist[u] != INF && dist[v] &gt; dist[u] + w:
        hasNegativeCycle = true;
        break;</code></pre>
    <p>为什么?因为 <code>n-1</code> 轮后,所有<strong>简单路径</strong>已经算完。再能松弛说明存在<strong>需要 n 条边</strong>的"最短路",而任何合法的简单路径最多 <code>n-1</code> 条边——只能是绕了负环。</p>

    <div class="warn">
      <strong>⚠️ 注意:</strong>
      判断"可达"是指<strong>从 s 可达</strong>。如果 <code>dist[u] == INF</code>(<code>u</code> 不可达),那条边不能用于检测负环,必须跳过。<br>
      如果要检测<strong>全图任意</strong>负环(包括不可达的),初始化时把所有点 <code>dist = 0</code>,再跑一轮检测。
    </div>

    <h3>例子</h3>
    <pre><code>1 → 2 (1)
2 → 3 (2)
3 → 2 (-5)   ← 2 → 3 → 2 总和 -3,负环

n = 3,跑 n-1 = 2 轮:
第 1 轮: d[2]=1, d[3]=3
第 2 轮: 3→2 松弛, d[2] = 3 - 5 = -2
再检测一轮: 2→3 松弛, d[3] = -2 + 2 = 0  ← 还能更新 ⇒ 负环!</code></pre>
  </section>

  <!-- 8 -->
  <section class="card" id="s8">
    <h2>8. 完整代码(竞赛模板)</h2>
    <p>用<strong>边列表</strong>存储(不依赖邻接表,因为 Bellman-Ford 就是枚举所有边):</p>
    <pre><code>#include&lt;bits/stdc++.h&gt;
using namespace std;
typedef long long ll;

const int N = 1e5+10;
const int M = 2e5+10;
const ll INF = 0x3f3f3f3f3f3f3f3fLL;

struct Edge {
    int u, v;
    ll w;
};

Edge e[M];
int n, m, s;
ll dist[N];
int pre[N];

bool bellman_ford(int s) {
    fill(dist, dist + n + 1, INF);
    fill(pre, pre + n + 1, -1);
    dist[s] = 0;

    for (int i = 1; i &lt; n; i++) {          // n-1 轮
        bool upd = false;
        for (int j = 1; j &lt;= m; j++) {
            int u = e[j].u, v = e[j].v;
            ll w = e[j].w;
            if (dist[u] != INF &amp;&amp; dist[v] &gt; dist[u] + w) {
                dist[v] = dist[u] + w;
                pre[v] = u;
                upd = true;
            }
        }
        if (!upd) break;                    // 提前结束
    }

    // 负环检测
    for (int j = 1; j &lt;= m; j++) {
        int u = e[j].u, v = e[j].v;
        ll w = e[j].w;
        if (dist[u] != INF &amp;&amp; dist[v] &gt; dist[u] + w)
            return false;                   // 存在负环
    }
    return true;
}

int main() {
    ios::sync_with_stdio(0);
    cin.tie(0);
    cin &gt;&gt; n &gt;&gt; m &gt;&gt; s;

    for (int i = 1; i &lt;= m; i++) {
        cin &gt;&gt; e[i].u &gt;&gt; e[i].v &gt;&gt; e[i].w;
        // 无向图:双向建边
        // e[++m] = {v, u, w};
    }

    if (!bellman_ford(s)) {
        cout &lt;&lt; "存在负环" &lt;&lt; endl;
        return 0;
    }

    for (int i = 1; i &lt;= n; i++) {
        if (dist[i] == INF) cout &lt;&lt; "不可达 ";
        else cout &lt;&lt; dist[i] &lt;&lt; " ";
    }
    cout &lt;&lt; endl;

    // 若要输出 s 到某点 t 的路径,从 pre 回溯即可
    return 0;
}</code></pre>

    <div class="tip">
      <strong>为什么用边列表?</strong>
      Bellman-Ford 每轮就是"遍历所有边做一次松弛",不管边的结构。用<strong>边列表</strong>最简单,
      而且方便<strong>打乱顺序</strong>测最坏情况。
    </div>
  </section>

  <!-- 9 -->
  <section class="card" id="s9">
    <h2>9. 复杂度与优化</h2>

    <table>
      <thead><tr><th>项</th><th>复杂度</th></tr></thead>
      <tbody>
        <tr><td>时间复杂度</td><td><code>O(n · m)</code></td></tr>
        <tr><td>空间复杂度</td><td><code>O(n + m)</code>(边列表 + dist)</td></tr>
        <tr><td>负环检测</td><td>额外一轮 <code>O(m)</code></td></tr>
      </tbody>
    </table>

    <div class="warn">
      <strong>性能警告:</strong>
      <code>n = 1e5, m = 1e5</code> 时 <code>n·m = 1e10</code>,必然 TLE。
      实际能用 Bellman-Ford 的场景是 <strong>n·m ≤ 1e8 左右</strong>(例如 n ≤ 1000, m ≤ 1e5)。
      数据更大时改用 <strong>SPFA</strong>(Bellman-Ford 的队列优化,期望 <code>O(m)</code>)。
    </div>

    <h3>优化 1:提前退出</h3>
    <p>某一轮完全没更新,说明已经收敛,直接 <code>break</code>。对于好图能大幅省时。</p>

    <h3>优化 2:SPFA(Bellman-Ford 的队列优化)</h3>
    <p>观察:只有<strong>被松弛成功的点</strong>的邻居才可能被再松弛。于是用<strong>队列</strong>只存"刚被松弛过"的点:</p>
    <pre><code>void spfa(int s) {
    fill(dist, dist + n + 1, INF);
    queue&lt;int&gt; q;
    int inq[N] = {0};        // 是否在队中
    int cntIn[N] = {0};      // 入队次数,判负环

    dist[s] = 0;
    q.push(s); inq[s] = 1;

    while (!q.empty()) {
        int u = q.front(); q.pop(); inq[u] = 0;
        for (每条边 u→v, 权 w) {
            if (dist[v] &gt; dist[u] + w) {
                dist[v] = dist[u] + w;
                pre[v] = u;
                if (!inq[v]) {
                    q.push(v); inq[v] = 1;
                    if (++cntIn[v] &gt;= n) { /* 负环 */ }
                }
            }
        }
    }
}</code></pre>
    <p><strong>期望 <code>O(m)</code></strong>,最坏 <code>O(n·m)</code>。竞赛中有"卡 SPFA"的构造数据,能用 Dijkstra 就别用 SPFA。</p>

    <div class="note">
      <strong>判断用哪个:</strong>
      <ul>
        <li>边权非负 → <strong>Dijkstra</strong>(稳妥)</li>
        <li>边权含负、无环、图小 → <strong>Bellman-Ford</strong>(确定 <code>O(n·m)</code>,不被卡)</li>
        <li>边权含负、图大 → <strong>SPFA</strong>(赌数据不刁)</li>
        <li>要判负环 → <strong>Bellman-Ford 或 SPFA</strong></li>
      </ul>
    </div>
  </section>

  <!-- 10 -->
  <section class="card" id="s10">
    <h2>10. 与其他算法对比</h2>
    <table>
      <thead>
        <tr><th>算法</th><th>问题</th><th>负权边</th><th>负环</th><th>复杂度</th><th>适用</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Dijkstra</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-no">✗</span></td>
          <td><span class="badge badge-no">✗</span></td>
          <td>O((n+m)log n)</td>
          <td>非负权,大图</td>
        </tr>
        <tr>
          <td><strong>Bellman-Ford</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-ok">✓</span></td>
          <td><span class="badge badge-ok">✓</span></td>
          <td>O(n·m)</td>
          <td>负权,小图</td>
        </tr>
        <tr>
          <td><strong>SPFA</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-ok">✓</span></td>
          <td><span class="badge badge-ok">✓</span></td>
          <td>期望 O(m),最坏 O(n·m)</td>
          <td>负权,慎用</td>
        </tr>
        <tr>
          <td><strong>Floyd</strong></td>
          <td>全源最短路</td>
          <td><span class="badge badge-ok">✓</span></td>
          <td><span class="badge badge-ok">✓</span></td>
          <td>O(n³)</td>
          <td>小图,全源</td>
        </tr>
        <tr>
          <td><strong>0-1 BFS</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-no">✗</span></td>
          <td><span class="badge badge-no">✗</span></td>
          <td>O(n + m)</td>
          <td>边权 0/1</td>
        </tr>
      </tbody>
    </table>

    <h3>Bellman-Ford vs Dijkstra:一句话</h3>
    <div class="note">
      <strong>Dijkstra 是"挑最小的出队"</strong>,只能用于<strong>非负权</strong>;
      <strong>Bellman-Ford 是"反复扫所有边"</strong>,<strong>负权也行</strong>,但慢一个量级。
    </div>
  </section>

  <!-- 11 -->
  <section class="card" id="s11">
    <h2>11. 常见陷阱</h2>

    <div class="warn">
      <strong>1. 忘记检查 <code>dist[u] != INF</code></strong><br>
      如果 <code>dist[u]</code> 是 <code>INF</code>(不可达),加上一个负权边会变成"<code>INF - 某个数</code>",反而变成一个很小的正数,导致错误更新。
      <strong>必须</strong>先判 <code>dist[u] != INF</code>。
    </div>

    <div class="warn">
      <strong>2. <code>int</code> 溢出</strong><br>
      <code>dist</code>、<code>d + w</code> 全部用 <code>long long</code>,
      <code>INF</code> 用 <code>0x3f3f3f3f3f3f3f3fLL</code>。
      原因同 Dijkstra:<code>n × |w| ≤ 1e5 × 1e6 = 1e11</code>,远超 <code>int</code>。
    </div>

    <div class="warn">
      <strong>3. 边数 / 轮数搞混</strong><br>
      轮数 = <strong><code>n - 1</code></strong>,不是 <code>m</code>,不是 <code>n</code>。
      负环检测 = 再跑<strong>一轮</strong>(第 <code>n</code> 轮)。
    </div>

    <div class="warn">
      <strong>4. 无向图的边要加两次</strong><br>
      <code>u → v</code> 和 <code>v → u</code> 是<strong>两条独立边</strong>,权重相同。
      如果漏了,单向跑出结果不对。
    </div>

    <div class="warn">
      <strong>5. 判负环必须"从 s 可达"</strong><br>
      不可达的负环对 <code>s</code> 没影响,<code>dist[u] == INF</code> 的边检测时要跳过。
      如果题目要判<strong>全图负环</strong>,初始化所有 <code>dist[i] = 0</code>,再跑一轮检测。
    </div>

    <div class="warn">
      <strong>6. 负权边、负环的组合陷阱</strong><br>
      有负环时,<code>pre[]</code> 可能形成环。如果要<strong>输出路径</strong>,一定要先做负环检测,确认无负环后再回溯。
    </div>

    <div class="warn">
      <strong>7. 多组数据要重置</strong><br>
      <code>dist</code> 用 <code>fill(dist, dist + n + 1, INF)</code>,
      <code>pre</code> 用 <code>fill(pre, pre + n + 1, -1)</code>。
      别用 <code>memset(dist, 0x3f, ...)</code>——虽然能凑合 <code>int</code>,对 <code>long long</code> 的 <code>INF</code> 不一定对。
    </div>
  </section>

  <!-- 12 -->
  <section class="card" id="s12">
    <h2>12. 总结:一句话记住 Bellman-Ford</h2>
    <div class="tip" style="font-size:1.05rem;">
      <strong>"反复松弛 n-1 轮,能处理负权;再扫一轮还能更新 = 有负环。"</strong>
    </div>
    <ul>
      <li><strong>核心操作</strong>:每轮遍历所有边,做一次松弛</li>
      <li><strong>轮数</strong>:<code>n - 1</code>(简单路径最多 <code>n-1</code> 条边)</li>
      <li><strong>负环检测</strong>:再做一轮,还能更新即存在</li>
      <li><strong>复杂度</strong>:<code>O(n·m)</code>,比 Dijkstra 慢</li>
      <li><strong>优化</strong>:无更新可提前退出;队列优化版叫 SPFA</li>
      <li><strong>记住</strong>:<code>long long</code>、判 <code>dist[u] != INF</code>、无向图加两次边</li>
    </ul>
  </section>

  <footer>
    Bellman-Ford 算法详解 · 负权最短路专题 · 纯 HTML/CSS,离线可用
  </footer>



</div>
</body>
</html>






























2.<h3>Prim算法</h3>
Prim算法是一种贪心算法，用于求解最小生成树问题。


<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Prim 算法详解</title>
<style>
  :root {
    --bg: #f6f7fb;
    --card: #ffffff;
    --text: #1f2430;
    --muted: #5b6473;
    --primary: #4f6ef7;
    --primary-dark: #3b56d6;
    --border: #e4e7ef;
    --code-bg: #1e1e2e;
    --code-text: #e6e8f0;
    --warn-bg: #fff7e6;
    --warn-border: #f0b429;
    --tip-bg: #ecfdf5;
    --tip-border: #10b981;
    --note-bg: #eef4ff;
    --note-border: #4f6ef7;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
                 "Microsoft YaHei", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.75;
    font-size: 16px;
  }
  .container {
    max-width: 900px;
    margin: 0 auto;
    padding: 40px 24px 80px;
  }
  header {
    text-align: center;
    margin-bottom: 40px;
  }
  header h1 {
    font-size: 2.2rem;
    margin: 0 0 8px;
    color: var(--primary-dark);
  }
  header p {
    color: var(--muted);
    margin: 0;
  }
  .card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 24px 28px;
    margin-bottom: 24px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  }
  h2 {
    font-size: 1.4rem;
    margin: 0 0 16px;
    padding-left: 12px;
    border-left: 4px solid var(--primary);
    color: var(--primary-dark);
  }
  h3 {
    font-size: 1.1rem;
    margin: 20px 0 10px;
    color: #2a3142;
  }
  p { margin: 10px 0; }
  ul, ol { padding-left: 22px; margin: 10px 0; }
  li { margin: 6px 0; }
  code {
    background: #eef0f7;
    color: #c026d3;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: ui-monospace, "SF Mono", Consolas, Monaco, monospace;
    font-size: 0.92em;
  }
  pre {
    background: var(--code-bg);
    color: var(--code-text);
    padding: 18px 20px;
    border-radius: 10px;
    overflow-x: auto;
    font-size: 0.9rem;
    line-height: 1.65;
    margin: 14px 0;
    border: 1px solid #2a2a3c;
  }
  pre code {
    background: transparent;
    color: inherit;
    padding: 0;
    font-size: inherit;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 14px 0;
    font-size: 0.93rem;
  }
  th, td {
    border: 1px solid var(--border);
    padding: 9px 12px;
    text-align: left;
  }
  th {
    background: #f0f2f9;
    font-weight: 600;
  }
  tbody tr:nth-child(even) { background: #fafbfe; }
  tbody tr:hover { background: #eef2ff; }
  .toc {
    background: #fafbfe;
    border: 1px dashed var(--border);
    border-radius: 10px;
    padding: 16px 22px;
    margin-bottom: 28px;
  }
  .toc h3 { margin: 0 0 8px; font-size: 1rem; color: var(--muted); }
  .toc ol { margin: 0; columns: 2; }
  .toc a {
    color: var(--primary-dark);
    text-decoration: none;
  }
  .toc a:hover { text-decoration: underline; }
  .warn, .tip, .note {
    padding: 14px 18px;
    border-radius: 8px;
    margin: 16px 0;
    border-left: 4px solid;
    font-size: 0.95rem;
  }
  .warn { background: var(--warn-bg); border-color: var(--warn-border); }
  .tip  { background: var(--tip-bg);  border-color: var(--tip-border); }
  .note { background: var(--note-bg); border-color: var(--note-border); }
  .warn strong, .tip strong, .note strong { color: #b45309; }
  .tip strong { color: #047857; }
  .note strong { color: var(--primary-dark); }
  .kbd {
    display: inline-block;
    border: 1px solid var(--border);
    border-bottom-width: 2px;
    padding: 1px 7px;
    border-radius: 5px;
    background: #fff;
    font-size: 0.88em;
    font-family: ui-monospace, monospace;
  }
  .highlight {
    background: linear-gradient(transparent 60%, #ffe58a 60%);
    padding: 0 2px;
  }
  footer {
    text-align: center;
    color: var(--muted);
    font-size: 0.88rem;
    margin-top: 40px;
  }
  @media (max-width: 600px) {
    .container { padding: 20px 14px 60px; }
    header h1 { font-size: 1.6rem; }
    .card { padding: 18px 16px; }
    .toc ol { columns: 1; }
  }
</style>
</head>
<body>
<div class="container">

  <header>
    <h1>Prim 算法详解</h1>
    <p>最小生成树 · 割性质 · 堆优化 · 与 Kruskal / Dijkstra 的对比</p>
  </header>

  <nav class="toc">
    <h3>目录</h3>
    <ol>
      <li><a href="#s1">问题定义</a></li>
      <li><a href="#s2">核心思想</a></li>
      <li><a href="#s3">算法流程</a></li>
      <li><a href="#s4">手动模拟</a></li>
      <li><a href="#s5">正确性证明</a></li>
      <li><a href="#s6">两种实现</a></li>
      <li><a href="#s7">复杂度分析</a></li>
      <li><a href="#s8">三者对比</a></li>
      <li><a href="#s9">常见陷阱</a></li>
      <li><a href="#s10">总结</a></li>
    </ol>
  </nav>

  <!-- 1 -->
  <section class="card" id="s1">
    <h2>1. 问题定义:最小生成树(MST)</h2>
    <p><strong>输入</strong>:一张连通带权无向图 <code>G = (V, E)</code>,边权非负。</p>
    <p><strong>输出</strong>:一棵生成树 <code>T</code>(包含所有 <code>n</code> 个顶点、恰好 <code>n-1</code> 条边、连通),使得 <code>T</code> 上所有边权之和<strong>最小</strong>。</p>
    <p>Prim 解决的问题:从任意起点出发,贪心地"长大"成一棵 MST。</p>
  </section>

  <!-- 2 -->
  <section class="card" id="s2">
    <h2>2. 核心思想:贪心 + 割性质</h2>
    <p>Prim 的本质是<strong>维护两个集合</strong>:</p>
    <ul>
      <li><code>S</code>:<strong>已经加入生成树</strong>的顶点集合</li>
      <li><code>V \ S</code>:还没加入的顶点</li>
    </ul>
    <p>每一轮,从 <code>V \ S</code> 里挑一个顶点 <code>u</code>,要求 <strong>"<code>u</code> 到 <code>S</code> 的所有边里,权值最小的那条"</strong> 对应的 <code>u</code>,把 <code>u</code> 和这条边一起加入 <code>S</code>。</p>
    <p>重复 <code>n - 1</code> 轮,<code>S</code> 就长成了 MST。</p>

    <div class="note">
      <strong>为什么贪心是对的?</strong> 靠<strong>割性质(Cut Property)</strong>:
      设 <code>(S, V \ S)</code> 是图的一个割,跨越这个割的<strong>权值最小的边</strong>,一定属于某棵 MST。
      Prim 每一步选的就是"当前割的最小跨边",所以每一步选的边都可以被某棵 MST 包含。
    </div>
  </section>

  <!-- 3 -->
  <section class="card" id="s3">
    <h2>3. 算法流程</h2>
    <pre><code>1. 任选起点 s,标记 s 已加入 S,dist[s] = 0
2. 重复 n-1 次:
   a. 在未加入 S 的顶点中,找 dist[u] 最小的 u
   b. 把 u 加入 S,把边 (pre[u], u) 加入 MST
   c. 对 u 的每个邻居 v(未加入 S):
        如果边权 w(u,v) &lt; dist[v]:
            dist[v] = w(u,v)
            pre[v] = u
3. 结束,输出所有被加入的边</code></pre>
    <p>其中 <code>dist[v]</code> 的含义是:<strong><code>v</code> 到当前集合 <code>S</code> 的最小边权</strong>(注意:不是路径长度!)。</p>
  </section>

  <!-- 4 -->
  <section class="card" id="s4">
    <h2>4. 手动模拟一个例子</h2>
    <p>图(6 个顶点):</p>
    <pre><code>边:
(1,2,6)  (1,3,1)  (1,4,5)
(2,3,5)  (2,5,3)
(3,4,5)  (3,5,6)  (3,6,4)
(4,6,2)
(5,6,6)</code></pre>
    <p><strong>起点 <code>s = 1</code></strong>:</p>
    <table>
      <thead>
        <tr><th>轮次</th><th>S</th><th>dist(未加入)</th><th>选中的 u</th><th>加入的边</th><th>累计</th></tr>
      </thead>
      <tbody>
        <tr><td>初始</td><td>{1}</td><td>d[2]=6, d[3]=1, d[4]=5, d[5]=∞, d[6]=∞</td><td>—</td><td>—</td><td>0</td></tr>
        <tr><td>1</td><td>{1}</td><td>—</td><td><strong>3</strong>(d=1)</td><td>(1,3)</td><td>1</td></tr>
        <tr><td>2</td><td>{1,3}</td><td>d[2]=5, d[4]=5, d[5]=6, d[6]=4</td><td><strong>6</strong>(d=4)</td><td>(3,6)</td><td>5</td></tr>
        <tr><td>3</td><td>{1,3,6}</td><td>d[2]=5, d[4]=2, d[5]=6</td><td><strong>4</strong>(d=2)</td><td>(6,4)</td><td>7</td></tr>
        <tr><td>4</td><td>{1,3,4,6}</td><td>d[2]=5, d[5]=6</td><td><strong>2</strong>(d=5)</td><td>(1,2)</td><td>12</td></tr>
        <tr><td>5</td><td>{1,2,3,4,6}</td><td>d[5]=3</td><td><strong>5</strong>(d=3)</td><td>(2,5)</td><td>15</td></tr>
      </tbody>
    </table>
    <p><strong>MST 结果</strong>:边 <code>(1,3), (3,6), (6,4), (1,2), (2,5)</code>,总权值 <strong>15</strong>。</p>
    <div class="note">注意第 2 步:选 <code>6</code> 而不是 <code>2</code>,因为 <code>d[6]=4 &lt; d[2]=5</code>。这就是"每次挑距 S 最近的"贪心。</div>
  </section>

  <!-- 5 -->
  <section class="card" id="s5">
    <h2>5. 正确性证明(割性质)</h2>
    <p><strong>定理</strong>:Prim 算法返回的生成树是 MST。</p>
    <p><strong>证明(反证)</strong>:</p>
    <p>设 Prim 选的边依次是 <code>e₁, e₂, ..., e_{n-1}</code>,构造 <code>T* = {e₁, ..., e_{n-1}}</code>。</p>
    <p>假设存在另一棵 MST <code>T</code> 不等于 <code>T*</code>。设 <code>e_i</code> 是 <code>T*</code> 中<strong>第一条不在 <code>T</code> 里</strong>的边。在选 <code>e_i</code> 时:</p>
    <ul>
      <li>当前 S 是已选顶点集合</li>
      <li><code>e_i</code> 是跨越割 <code>(S, V\S)</code> 的<strong>最小权边</strong></li>
    </ul>
    <p>由于 <code>T</code> 是生成树,<code>T</code> 也一定有一条跨越 <code>(S, V\S)</code> 的边 <code>f</code>(<code>f ≠ e_i</code>)。把 <code>f</code> 从 <code>T</code> 中删掉,加入 <code>e_i</code>,得到新树 <code>T'</code>。</p>
    <p>因为 <code>w(e_i) ≤ w(f)</code>,所以 <code>w(T') ≤ w(T)</code>;但 <code>T</code> 是最优,所以 <code>w(T') = w(T)</code>,<code>T'</code> 也是 MST。</p>
    <p><code>T'</code> 比 <code>T</code> 多包含一条 <code>T*</code> 的边(即 <code>e_i</code>),归纳下去,最终能找到一棵与 <code>T*</code> 完全相同的 MST。<span class="highlight"><strong>所以 <code>T*</code> 就是 MST。</strong></span> ∎</p>
  </section>

  <!-- 6 -->
  <section class="card" id="s6">
    <h2>6. 两种实现</h2>

    <h3>6.1 朴素版 O(n²)</h3>
    <p>每轮线性扫描 <code>dist</code> 找最小 → <code>n</code> 轮,每轮 <code>O(n)</code>。</p>
    <pre><code>ll prim(int n, ll g[][N]) {
    vector&lt;ll&gt; dist(n+1, INF);
    vector&lt;int&gt; vis(n+1, 0);
    dist[1] = 0;
    ll ans = 0;

    for (int iter = 1; iter &lt;= n; iter++) {
        int u = -1;
        for (int i = 1; i &lt;= n; i++)
            if (!vis[i] &amp;&amp; (u == -1 || dist[i] &lt; dist[u]))
                u = i;
        if (dist[u] == INF) return -1;    // 不连通
        vis[u] = 1;
        ans += dist[u];
        for (int v = 1; v &lt;= n; v++)
            if (!vis[v]) dist[v] = min(dist[v], g[u][v]);
    }
    return ans;
}</code></pre>
    <p><strong>适用</strong>:稠密图 <code>n ≤ 5000</code>,<code>m ≈ n²</code>。</p>

    <h3>6.2 堆优化版 O((n + m) log n)</h3>
    <p>用 <code>priority_queue</code> 维护"最小跨边",每次弹出最小的。</p>
    <pre><code>ll prim(int n, int s, vector&lt;vector&lt;pair&lt;int,int&gt;&gt;&gt;&amp; g) {
    vector&lt;ll&gt; dist(n+1, INF);
    vector&lt;int&gt; vis(n+1, 0);
    priority_queue&lt;pair&lt;ll,int&gt;, vector&lt;pair&lt;ll,int&gt;&gt;, greater&lt;&gt;&gt; pq;

    dist[s] = 0;
    pq.push({0, s});
    ll ans = 0;

    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (vis[u]) continue;
        vis[u] = 1;
        ans += d;
        for (auto [v, w] : g[u])
            if (!vis[v] &amp;&amp; w &lt; dist[v]) {
                dist[v] = w;
                pq.push({w, v});
            }
    }
    return ans;
}</code></pre>
    <p><strong>适用</strong>:稀疏图 <code>m ≤ 1e5</code>。</p>
  </section>

  <!-- 7 -->
  <section class="card" id="s7">
    <h2>7. 复杂度分析</h2>
    <table>
      <thead>
        <tr><th>实现</th><th>时间复杂度</th><th>空间复杂度</th></tr>
      </thead>
      <tbody>
        <tr><td>朴素 O(n²)</td><td>O(n²)</td><td>O(n²)(邻接矩阵)</td></tr>
        <tr><td>堆优化</td><td>O((n + m) log n)</td><td>O(n + m)</td></tr>
        <tr><td>堆优化(斐波那契堆)</td><td>O(m + n log n)</td><td>O(n + m)</td></tr>
      </tbody>
    </table>
    <div class="tip">
      <strong>实际选择:</strong>
      <code>n = 1e5, m = 1e5</code> → 堆优化;
      <code>n = 5000, m = 1e7</code>(稠密)→ 朴素;
      <code>n ≤ 500</code> → 随便,都可。
    </div>
  </section>

  <!-- 8 -->
  <section class="card" id="s8">
    <h2>8. Prim vs Kruskal vs Dijkstra</h2>
    <table>
      <thead>
        <tr><th>算法</th><th>解决的问题</th><th>贪心策略</th><th>复杂度</th><th>适用</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>Prim</strong></td><td>MST</td><td>每次选离 S 最近的点</td><td>O(n²) / O((n+m)log n)</td><td>稠密图</td></tr>
        <tr><td><strong>Kruskal</strong></td><td>MST</td><td>每次选全局最小边,判环</td><td>O(m log m)</td><td>稀疏图</td></tr>
        <tr><td><strong>Dijkstra</strong></td><td>单源最短路</td><td>每次选距源点最近的点</td><td>O((n+m)log n)</td><td>非负边权最短路</td></tr>
      </tbody>
    </table>

    <div class="warn">
      <strong>⚠️ Prim 和 Dijkstra 的关键区别</strong><br>
      代码骨架几乎一样,但<strong>一句不一样</strong>:
      <pre style="margin-top:10px;"><code>// Prim:松弛时用"边权 w"
dist[v] = min(dist[v], w);

// Dijkstra:松弛时用"路径长度 d + w"
dist[v] = min(dist[v], d + w);</code></pre>
      <ul>
        <li><strong>Prim</strong> 的 <code>dist[v]</code> = "v 到已选集合 S 的最小边权",反映的是<strong>单条边</strong></li>
        <li><strong>Dijkstra</strong> 的 <code>dist[v]</code> = "源点到 v 的最短路径长度",反映的是<strong>路径累加</strong></li>
      </ul>
      <p><strong>一句话记住:</strong>Prim 看的是"到集合的距离",Dijkstra 看的是"到起点的距离"。</p>
    </div>
  </section>

  <!-- 9 -->
  <section class="card" id="s9">
    <h2>9. 常见陷阱</h2>

    <div class="warn">
      <strong>1. dist 和 ans 用 long long</strong><br>
      <code>n × wi ≤ 1e5 × 1e6 = 1e11</code>,远超 <code>int</code>(2.1e9),会溢出。
      <code>INF</code> 用 <code>0x3f3f3f3f3f3f3f3fLL</code>。
    </div>

    <div class="warn">
      <strong>2. 判断图是否连通</strong><br>
      不连通时 Prim 会停在中间,返回的 <code>ans</code> 只是部分生成树的和。必须判:
      <ul>
        <li>堆优化:<code>used != n</code></li>
        <li>朴素:<code>dist[u] == INF</code> 时直接返回 -1</li>
      </ul>
    </div>

    <div class="warn">
      <strong>3. 自环</strong><br>
      <code>if (vis[v])</code> 检查会跳过,自然忽略;或 <code>w &lt; dist[v]</code> 也不成立(因为 <code>u</code> 已加入,<code>v == u</code> 已在 S 里)。
    </div>

    <div class="warn">
      <strong>4. 重边</strong><br>
      堆优化:<code>w &lt; dist[v]</code> 时更新,取更小的边权。<br>
      朴素:<code>min(dist[v], g[u][v])</code>,邻接矩阵天然保留最小。
    </div>

    <div class="warn">
      <strong>5. 起点无关性</strong><br>
      MST 结果与起点无关(权值一定),但具体选出的边可能不同(有多个 MST 时)。所以随便从 1 开始就行。
    </div>

    <div class="warn">
      <strong>6. vis[u] 必须在出队时标记</strong><br>
      如果在松弛时标记,可能导致错误(一个点被多次加入)。正确是<strong>出队后、加入 S 时</strong>标记。
    </div>
  </section>

  <!-- 10 -->
  <section class="card" id="s10">
    <h2>10. 总结:一句话记住 Prim</h2>
    <div class="tip" style="font-size:1.05rem;">
      <strong>"维护一个生成树,每次把树外离树最近的点拉进来,直到所有点进树。"</strong>
    </div>
    <ul>
      <li>靠<strong>割性质</strong>保证每一步都是最优的</li>
      <li><code>O((n+m)log n)</code> 堆优化是竞赛标准版</li>
      <li>和 Dijkstra 只差在松弛时用什么值:Prim 用 <code>w</code>,Dijkstra 用 <code>d + w</code></li>
      <li>记得 <code>long long</code>、判连通、清 <code>head</code></li>
    </ul>
  </section>

  <footer>
    Prim 算法详解 · 最小生成树专题 · 纯 HTML/CSS,离线可用
  </footer>

</div>
</body>
</html>

```cpp title="Prim算法 代码"

#include<bits/stdc++.h>
using namespace std;

#define endl '\n'
typedef long long ll;

const int N = 1e5+10;
const int M = N * 2;
const ll INF = 0x3f3f3f3f3f3f3f3fLL;

int n, m;
int h[N], nxt[M], to[M], val[M], cnt;
ll dist[N];         // 到当前生成树的最小边权
int vis[N];         // 是否已加入生成树

void add(int a, int b, int c){
    to[cnt] = b;
    val[cnt] = c;
    nxt[cnt] = h[a];
    h[a] = cnt++;
}

ll prim(int s){
    fill(dist, dist + n + 1, INF);
    priority_queue<pair<ll,int>, vector<pair<ll,int>>, greater<>> pq;

    dist[s] = 0;
    pq.push({0, s});

    ll ans = 0;
    int used = 0;                      // 已加入的边数(或点数)

    while (!pq.empty()){
        auto [d, u] = pq.top(); pq.pop();
        if (vis[u]) continue;          // 已入树,跳过
        if (d > dist[u]) continue;     // 过期

        vis[u] = 1;
        ans += d;
        ++used;

        for (int i = h[u]; i != -1; i = nxt[i]){
            int v = to[i], w = val[i];
            if (!vis[v] && dist[v] > w){
                dist[v] = w;
                pq.push({dist[v], v});
            }
        }
    }

    if (used != n) return -1;          // 图不连通,不存在 MST
    return ans;
}

int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);

    cnt = 0;
    memset(h, -1, sizeof h);
    cin >> n >> m;

    for (int i = 0; i < m; i++){
        int a, b, c;
        cin >> a >> b >> c;
        add(a, b, c);
        add(b, a, c);
    }

    ll ans = prim(1);
    if (ans == -1) cout << "impossible" << endl;   // 或按题目要求输出
    else cout << ans << endl;

    return 0;
}
```

<h2>Kruskal算法</h2>

Kruskal算法是一种贪心算法，用于求解最小生成树问题。









<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SPFA 算法详解</title>
<style>
  :root {
    --bg: #f6f7fb;
    --card: #ffffff;
    --text: #1f2430;
    --muted: #5b6473;
    --primary: #4f6ef7;
    --primary-dark: #3b56d6;
    --border: #e4e7ef;
    --code-bg: #1e1e2e;
    --code-text: #e6e8f0;
    --warn-bg: #fff7e6;
    --warn-border: #f0b429;
    --tip-bg: #ecfdf5;
    --tip-border: #10b981;
    --note-bg: #eef4ff;
    --note-border: #4f6ef7;
    --danger-bg: #fef2f2;
    --danger-border: #ef4444;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
                 "Microsoft YaHei", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.75;
    font-size: 16px;
  }
  .container { max-width: 900px; margin: 0 auto; padding: 40px 24px 80px; }
  header { text-align: center; margin-bottom: 40px; }
  header h1 { font-size: 2.2rem; margin: 0 0 8px; color: var(--primary-dark); }
  header p { color: var(--muted); margin: 0; }
  .card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 24px 28px;
    margin-bottom: 24px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  }
  h2 {
    font-size: 1.4rem;
    margin: 0 0 16px;
    padding-left: 12px;
    border-left: 4px solid var(--primary);
    color: var(--primary-dark);
  }
  h3 { font-size: 1.1rem; margin: 20px 0 10px; color: #2a3142; }
  p { margin: 10px 0; }
  ul, ol { padding-left: 22px; margin: 10px 0; }
  li { margin: 6px 0; }
  code {
    background: #eef0f7;
    color: #c026d3;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: ui-monospace, "SF Mono", Consolas, Monaco, monospace;
    font-size: 0.92em;
  }
  pre {
    background: var(--code-bg);
    color: var(--code-text);
    padding: 18px 20px;
    border-radius: 10px;
    overflow-x: auto;
    font-size: 0.9rem;
    line-height: 1.65;
    margin: 14px 0;
    border: 1px solid #2a2a3c;
  }
  pre code { background: transparent; color: inherit; padding: 0; font-size: inherit; }
  table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 0.93rem; }
  th, td { border: 1px solid var(--border); padding: 9px 12px; text-align: left; }
  th { background: #f0f2f9; font-weight: 600; }
  tbody tr:nth-child(even) { background: #fafbfe; }
  tbody tr:hover { background: #eef2ff; }
  .toc {
    background: #fafbfe;
    border: 1px dashed var(--border);
    border-radius: 10px;
    padding: 16px 22px;
    margin-bottom: 28px;
  }
  .toc h3 { margin: 0 0 8px; font-size: 1rem; color: var(--muted); }
  .toc ol { margin: 0; columns: 2; }
  .toc a { color: var(--primary-dark); text-decoration: none; }
  .toc a:hover { text-decoration: underline; }
  .warn, .tip, .note, .danger {
    padding: 14px 18px;
    border-radius: 8px;
    margin: 16px 0;
    border-left: 4px solid;
    font-size: 0.95rem;
  }
  .warn { background: var(--warn-bg); border-color: var(--warn-border); }
  .tip  { background: var(--tip-bg);  border-color: var(--tip-border); }
  .note { background: var(--note-bg); border-color: var(--note-border); }
  .danger { background: var(--danger-bg); border-color: var(--danger-border); }
  .warn strong { color: #b45309; }
  .tip strong { color: #047857; }
  .note strong { color: var(--primary-dark); }
  .danger strong { color: #b91c1c; }
  .highlight { background: linear-gradient(transparent 60%, #ffe58a 60%); padding: 0 2px; }
  .badge {
    display: inline-block;
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 0.82em;
    font-weight: 600;
    margin-right: 6px;
  }
  .badge-ok { background: #d1fae5; color: #065f46; }
  .badge-no { background: #fee2e2; color: #991b1b; }
  .badge-maybe { background: #fef3c7; color: #92400e; }
  footer { text-align: center; color: var(--muted); font-size: 0.88rem; margin-top: 40px; }
  @media (max-width: 600px) {
    .container { padding: 20px 14px 60px; }
    header h1 { font-size: 1.6rem; }
    .card { padding: 18px 16px; }
    .toc ol { columns: 1; }
  }
</style>
</head>
<body>
<div class="container">

  <header>
    <h1>SPFA 算法详解</h1>
    <p>Bellman-Ford 的队列优化 · 负权最短路 · 负环检测 · 为什么会被卡</p>
  </header>

  <nav class="toc">
    <h3>目录</h3>
    <ol>
      <li><a href="#s1">SPFA 是什么</a></li>
      <li><a href="#s2">核心思想:队列优化</a></li>
      <li><a href="#s3">算法流程</a></li>
      <li><a href="#s4">手动模拟</a></li>
      <li><a href="#s5">正确性</a></li>
      <li><a href="#s6">负环检测</a></li>
      <li><a href="#s7">完整代码</a></li>
      <li><a href="#s8">复杂度与"被卡"</a></li>
      <li><a href="#s9">SLF / LLL 优化</a></li>
      <li><a href="#s10">与其他算法对比</a></li>
      <li><a href="#s11">常见陷阱</a></li>
      <li><a href="#s12">总结</a></li>
    </ol>
  </nav>

  <!-- 1 -->
  <section class="card" id="s1">
    <h2>1. SPFA 是什么</h2>
    <p><strong>SPFA</strong> = Shortest Path Faster Algorithm,中文"最短路径快速算法"。</p>
    <p>它不是新算法,而是 <strong>Bellman-Ford 的队列优化版本</strong>:</p>
    <ul>
      <li>Bellman-Ford:每轮<strong>无脑遍历所有边</strong>,<code>n-1</code> 轮,<code>O(n·m)</code></li>
      <li>SPFA:只把<strong>真正被松弛成功过的点</strong>放进队列,处理它们的邻居</li>
    </ul>
    <p><strong>期望复杂度 <code>O(m)</code></strong>,和 Bellman-Ford 一样能处理负权边和负环检测。</p>

    <div class="warn">
      <strong>⚠️ 竞赛警告:</strong>
      SPFA 最坏情况仍可能退化到 <code>O(n·m)</code>,有专门的"卡 SPFA"构造数据(菊花图、网格图等)。
      <strong>能用 Dijkstra 就别用 SPFA</strong>——除非边权含负、图小,或者题目就是考 SPFA。
    </div>
  </section>

  <!-- 2 -->
  <section class="card" id="s2">
    <h2>2. 核心思想:队列优化</h2>
    <p>Bellman-Ford 每一轮要扫<strong>所有</strong>边,但大部分边其实"不会再更新"了。</p>
    <p>观察:</p>
    <ul>
      <li>只有<strong>刚被松弛成功的点</strong> <code>u</code>,它的邻居才可能被更新</li>
      <li>换句话说:<strong>没变的点,扫它邻居是浪费</strong></li>
    </ul>
    <p>SPFA 就是:</p>
    <ol>
      <li>把源点 <code>s</code> 放进<strong>队列</strong></li>
      <li>每次取队头 <code>u</code>,尝试松弛所有出边 <code>u → v</code></li>
      <li>如果 <code>v</code> 更新成功且 <code>v</code> 不在队中,把 <code>v</code> 入队</li>
      <li>重复直到队列空</li>
    </ol>

    <div class="note">
      <strong>关键理解:</strong>
      Bellman-Ford 是"<strong>按轮扫所有边</strong>",SPFA 是"<strong>按需只扫必要的点</strong>"。
      两者本质相同,SPFA 只是少做了无用功。
    </div>
  </section>

  <!-- 3 -->
  <section class="card" id="s3">
    <h2>3. 算法流程</h2>
    <pre><code>1. 初始化:dist[s] = 0,其余 dist[v] = INF,pre[] = -1
2. 把 s 入队,inq[s] = 1(在队标记)
3. while 队列非空:
     a. 取队头 u,出队,inq[u] = 0
     b. for u 的每条出边 (u, v, w):
           if dist[v] &gt; dist[u] + w:
               dist[v] = dist[u] + w
               pre[v] = u
               if !inq[v]:
                   v 入队,inq[v] = 1
                   cntIn[v]++       // 入队次数,用于判负环
                   if cntIn[v] &gt;= n:
                       return "存在负环"
4. 队列空,dist[] 就是最短距离</code></pre>
    <p>关键变量:</p>
    <ul>
      <li><code>inq[u]</code>:<strong>是否在队中</strong>(不是"是否访问过"!)</li>
      <li><code>cntIn[v]</code>:<strong>点 v 入队了几次</strong>,用来判负环</li>
      <li><code>pre[v]</code>:<strong>最短路上的前驱</strong>,用于回溯路径</li>
    </ul>

    <div class="danger">
      <strong>⚠️ <code>vis / inq</code> 易混:</strong>
      SPFA 里这个标记含义是"<strong>是否还在队列里</strong>",出队就要清 <code>0</code>。
      它<strong>不是</strong>"访问过就不再用"的 DFS 型 <code>vis</code>——点可以被<strong>多次</strong>入队。
    </div>
  </section>

  <!-- 4 -->
  <section class="card" id="s4">
    <h2>4. 手动模拟</h2>
    <p>图(5 个顶点,6 条边,含负权):</p>
    <pre><code>1 → 2  权 3
1 → 3  权 5
2 → 3  权 -2
3 → 4  权 4
2 → 4  权 7
3 → 5  权 1</code></pre>
    <p><strong>从 <code>s = 1</code> 出发</strong>,初始 <code>dist = [0, ∞, ∞, ∞, ∞]</code>,队列 <code>[1]</code>:</p>

    <table>
      <thead>
        <tr><th>步</th><th>队头 u</th><th>操作</th><th>dist</th><th>队列</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>0</td>
          <td>—</td>
          <td>初始化</td>
          <td>d[1]=0</td>
          <td>[1]</td>
        </tr>
        <tr>
          <td>1</td>
          <td><strong>1</strong></td>
          <td>松弛 1→2、1→3</td>
          <td>d[2]=3, d[3]=5</td>
          <td>[2, 3]</td>
        </tr>
        <tr>
          <td>2</td>
          <td><strong>2</strong></td>
          <td>松弛 2→3(3-2=1 &lt; 5)、2→4(3+7=10)</td>
          <td>d[3]=1, d[4]=10</td>
          <td>[3, 4, 3]</td>
        </tr>
        <tr>
          <td>3</td>
          <td><strong>3</strong></td>
          <td>松弛 3→4(1+4=5 &lt; 10)、3→5(1+1=2)</td>
          <td>d[4]=5, d[5]=2</td>
          <td>[4, 3, 4, 5]</td>
        </tr>
        <tr>
          <td>4</td>
          <td><strong>4</strong></td>
          <td>4 无出边</td>
          <td>不变</td>
          <td>[3, 4, 5]</td>
        </tr>
        <tr>
          <td>5</td>
          <td><strong>3</strong></td>
          <td>3→4(1+4=5 已最)，3→5 已最</td>
          <td>不变</td>
          <td>[4, 5]</td>
        </tr>
        <tr>
          <td>6</td>
          <td><strong>4</strong></td>
          <td>无出边</td>
          <td>不变</td>
          <td>[5]</td>
        </tr>
        <tr>
          <td>7</td>
          <td><strong>5</strong></td>
          <td>无出边</td>
          <td>不变</td>
          <td>[] 空,结束</td>
        </tr>
      </tbody>
    </table>

    <p><strong>最终结果</strong>:</p>
    <pre><code>dist[1] = 0
dist[2] = 3   (1 → 2)
dist[3] = 1   (1 → 2 → 3)
dist[4] = 5   (1 → 2 → 3 → 4)
dist[5] = 2   (1 → 2 → 3 → 5)</code></pre>

    <div class="note">
      <strong>注意第 3 步:</strong>队列里出现了 <code>[3, 4, 3]</code>——<code>3</code> 被 <code>2</code> 松弛后又进队一次。
      这正是 SPFA 的特点:<strong>点可多次入队</strong>,每次入队都要重新扫邻居。
      <code>inq[3]</code> 在队里是 1,但 <code>3</code> 出队后变成 0,所以下次能再进队。
    </div>
  </section>

  <!-- 5 -->
  <section class="card" id="s5">
    <h2>5. 正确性</h2>
    <p>SPFA 和 Bellman-Ford 本质相同,<strong>只是实现了调度优化</strong>。两者做的是同一件事:</p>
    <blockquote style="border-left: 3px solid var(--primary); padding-left: 16px; color: var(--muted); margin: 14px 0;">
      反复"松弛"每一条可能更新的边,直到不存在任何可松弛的边。
    </blockquote>

    <p><strong>关键事实</strong>:</p>
    <ol>
      <li>每次松弛 <code>dist[v] = dist[u] + w</code> 都对应<strong>一条真实路径</strong>,因此 <code>dist[v] ≥ δ[v]</code>(最短距离的下界)</li>
      <li>只要还存在"能松弛的边",队列就不会空(因为那条边的前驱 <code>u</code> 一定在队中或即将被处理)</li>
      <li>队列空意味着"所有边都不能松弛"→ 满足最短路的<strong>最优性条件</strong>(三角不等式)</li>
    </ol>

    <p><strong>结论</strong>:SPFA 正常结束时,<code>dist[v] = δ[v]</code> 对所有可达点成立。</p>

    <div class="tip">
      <strong>一句话证明思路:</strong>
      SPFA 结束时"没有边能再松弛",这恰好是"所有 dist 都等于最短距离"的等价条件。
    </div>
  </section>

  <!-- 6 -->
  <section class="card" id="s6">
    <h2>6. 负环检测</h2>
    <p><strong>负环</strong>:边权和为负的环。存在时绕它一圈 <code>dist</code> 就越小,算法<strong>永不结束</strong>。</p>

    <h3>检测方法:记录入队次数</h3>
    <p>一个点每次入队,就意味着它在某条最短路径上的"边数"又增加了一点。如果<strong>入队超过 <code>n</code> 次</strong>,那它的最短路必定经过 <code>≥ n</code> 条边——简单路径最多 <code>n-1</code> 条边,所以必然是负环。</p>

    <pre><code>int cntIn[N] = {0};       // 初始化全 0

// 入队时
q.push(v); inq[v] = 1;
cntIn[v]++;
if (cntIn[v] &gt;= n) {
    return "存在负环";
}</code></pre>

    <h3>另一种检测方法:记录最短路边数</h3>
    <p>用 <code>len[v]</code> 表示"<code>dist[v]</code> 对应路径的边数":</p>
    <pre><code>if (dist[v] &gt; dist[u] + w) {
    dist[v] = dist[u] + w;
    len[v] = len[u] + 1;
    if (len[v] &gt;= n) return "存在负环";
}</code></pre>
    <p>只要 <code>len[v] ≥ n</code>,说明出现了环。理论上和入队次数法等价,但<strong>实践上入队次数法更稳</strong>。</p>

    <div class="warn">
      <strong>⚠️ 注意可达性:</strong>
      只有从 <code>s</code> <strong>可达</strong>的负环才会导致 <code>dist</code> 无限变小。
      如果题目要检测<strong>全图负环</strong>(包括不可达部分),初始化时把所有点 <code>dist = 0</code> 一起入队,再跑 SPFA。
    </div>
  </section>

  <!-- 7 -->
  <section class="card" id="s7">
    <h2>7. 完整代码(竞赛模板)</h2>
    <p>用<strong>链式前向星</strong>建图(和前面几页风格一致):</p>

    <pre><code>#include&lt;bits/stdc++.h&gt;
using namespace std;
typedef long long ll;

const int N = 1e5+10;
const int M = N * 2;
const ll INF = 0x3f3f3f3f3f3f3f3fLL;

int n, m, s;
int h[N], nxt[M], to[M], val[M], cnt;
ll dist[N];
int pre[N];
int inq[N];             // 是否在队中
int cntIn[N];           // 入队次数,判负环

void add(int a, int b, int c) {
    to[cnt] = b; val[cnt] = c;
    nxt[cnt] = h[a]; h[a] = cnt++;
}

// 返回 true 表示无负环,false 表示存在负环
bool spfa(int s) {
    fill(dist, dist + n + 1, INF);
    fill(pre, pre + n + 1, -1);
    fill(inq, inq + n + 1, 0);
    fill(cntIn, cntIn + n + 1, 0);

    queue&lt;int&gt; q;
    dist[s] = 0;
    q.push(s);
    inq[s] = 1;
    cntIn[s] = 1;

    while (!q.empty()) {
        int u = q.front(); q.pop();
        inq[u] = 0;

        for (int i = h[u]; i != -1; i = nxt[i]) {
            int v = to[i], w = val[i];
            if (dist[v] &gt; dist[u] + w) {
                dist[v] = dist[u] + w;
                pre[v] = u;
                if (!inq[v]) {
                    q.push(v);
                    inq[v] = 1;
                    if (++cntIn[v] &gt;= n) return false;   // 负环
                }
            }
        }
    }
    return true;
}

int main() {
    ios::sync_with_stdio(0);
    cin.tie(0);

    cnt = 0;
    memset(h, -1, sizeof h);
    cin &gt;&gt; n &gt;&gt; m &gt;&gt; s;

    for (int i = 0; i &lt; m; i++) {
        int a, b, c;
        cin &gt;&gt; a &gt;&gt; b &gt;&gt; c;
        add(a, b, c);
        add(b, a, c);        // 无向图加两次,有向图删这行
    }

    if (!spfa(s)) {
        cout &lt;&lt; "存在负环" &lt;&lt; endl;
        return 0;
    }

    for (int i = 1; i &lt;= n; i++) {
        if (dist[i] == INF) cout &lt;&lt; "不可达 ";
        else cout &lt;&lt; dist[i] &lt;&lt; " ";
    }
    cout &lt;&lt; endl;

    // 若要输出某条路径
    // int t = n;
    // vector&lt;int&gt; path;
    // for (int x = t; x != s; x = pre[x]) path.push_back(x);
    // path.push_back(s);
    // reverse(path.begin(), path.end());
    // for (int x : path) cout &lt;&lt; x &lt;&lt; " ";

    return 0;
}</code></pre>

    <div class="tip">
      <strong>细节:</strong>
      入队次数判负环时,<code>cntIn[s]</code> 初始化为 <code>1</code>,因为 <code>s</code> 一开始就在队里。
      后续其它点每次入队都 <code>++</code>,达到 <code>n</code> 视为负环。
    </div>
  </section>

  <!-- 8 -->
  <section class="card" id="s8">
    <h2>8. 复杂度与"被卡"</h2>

    <table>
      <thead><tr><th>指标</th><th>值</th></tr></thead>
      <tbody>
        <tr><td>期望时间复杂度</td><td><code>O(k·m)</code>,通常 <code>k</code> 很小(2~3)</td></tr>
        <tr><td>最坏时间复杂度</td><td><code>O(n·m)</code>(和 Bellman-Ford 一样)</td></tr>
        <tr><td>空间复杂度</td><td><code>O(n + m)</code></td></tr>
      </tbody>
    </table>

    <h3>为什么会被卡</h3>
    <p>SPFA 的复杂度<strong>不是严格的 <code>O(m)</code></strong>,而是取决于"每个点入队几次"。如果图的构造故意让大量点<strong>反复入队</strong>,复杂度就退化到 <code>O(n·m)</code>。</p>

    <h3>经典的"卡 SPFA"图</h3>

    <h4>1. 菊花图(网格)型</h4>
    <pre><code>    s
   /|\
  / | \
 1  2  3 ... n-1
  \ | /
   \|
    t</code></pre>
    <p>构造这种图,让 <code>s</code> 先快速到 <code>t</code> 的近路径,但后续边反复"按半个环更新",点会被<strong>重新入队 O(n) 次</strong>。</p>

    <h4>2. 网格图</h4>
    <p>在 <code>n × m</code> 网格上,SPFA 从左上角跑到右下角,常见 <code>O(nm)</code> 级别的入队次数,数据轻松卡到 TLE。</p>

    <div class="danger">
      <strong>结论:</strong>
      竞赛中出现"SPFA 过不了"是常态。优先选择:
      <ul>
        <li>非负权 → <strong>Dijkstra</strong></li>
        <li>负权 + 大图 → 想尽办法<strong>转非负</strong>(加势能、Johnson 算法)</li>
        <li>负权 + 小图(<code>n·m ≤ 1e8</code>)→ Bellman-Ford(最坏也确定)</li>
        <li>负权 + 大图 + 无负环 + 能接受赌 → SPFA + 优化</li>
      </ul>
    </div>
  </section>

  <!-- 9 -->
  <section class="card" id="s9">
    <h2>9. SLF / LLL 优化</h2>
    <p>一些小技巧能稍微提速,但<strong>不能改变最坏复杂度</strong>,只能抗一般的数据。</p>

    <h3>9.1 SLF(Small Label First)</h3>
    <p>入队时比较 <code>dist[v]</code> 和队头 <code>dist[q.front()]</code>:如果 <code>v</code> 更小,插到<strong>队头</strong>,否则插队尾。</p>
    <pre><code>void push_slf(int v) {
    if (!q.empty() &amp;&amp; dist[v] &lt; dist[q.front()])
        q.push_front(v);
    else
        q.push_back(v);
}</code></pre>
    <p>用 <code>deque</code> 替代 <code>queue</code> 才能 <code>push_front</code>。</p>

    <h3>9.2 LLL(Large Label Last)</h3>
    <p>出队时,如果 <code>dist[u]</code> 大于当前队中所有点的<strong>平均值</strong>,把它<strong>放回队尾</strong>重新排队:</p>
    <pre><code>while (!q.empty()) {
    int u = q.front();
    if (dist[u] * (int)q.size() &gt; sumDist) {
        q.pop_front();
        q.push_back(u);
        continue;
    }
    q.pop_front();
    // ... 正常处理 u
}</code></pre>
    <p>要维护 <code>sumDist</code>(队中所有点的 <code>dist</code> 之和,入队加、出队减)。</p>

    <h3>9.3 综合版模板</h3>
    <pre><code>deque&lt;int&gt; q;
ll sumDist = 0;

auto push = [&amp;(void)(int v){
    inq[v] = 1;
    if (!q.empty() &amp;&amp; dist[v] &lt; dist[q.front()]) {
        q.push_front(v);
    } else {
        q.push_back(v);
    }
    sumDist += dist[v];
};

// 出队前检查 LLL
// 处理边时若更新 dist[v],注意更新 sumDist
</code></pre>

    <div class="warn">
      <strong>⚠️ 优化只能"提速常数"</strong>,不能把最坏 <code>O(n·m)</code> 变成 <code>O(m)</code>。
      真正恶意数据(<code>n = 1e5, m = 1e5</code> 的菊花)照样卡死。
      <strong>能用 Dijkstra 就别用 SPFA</strong> 这句话永远成立。
    </div>
  </section>

  <!-- 10 -->
  <section class="card" id="s10">
    <h2>10. 与其他算法对比</h2>
    <table>
      <thead>
        <tr><th>算法</th><th>问题</th><th>负权</th><th>负环</th><th>复杂度</th><th>推荐场景</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Dijkstra</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-no">✗</span></td>
          <td><span class="badge badge-no">✗</span></td>
          <td>O((n+m)log n)</td>
          <td>非负权,首选</td>
        </tr>
        <tr>
          <td><strong>Bellman-Ford</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-ok">✓</span></td>
          <td><span class="badge badge-ok">✓</span></td>
          <td>O(n·m)</td>
          <td>负权,小图,确定复杂度</td>
        </tr>
        <tr>
          <td><strong>SPFA</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-ok">✓</span></td>
          <td><span class="badge badge-ok">✓</span></td>
          <td><span class="badge badge-maybe">期望 O(m) / 最坏 O(nm)</span></td>
          <td>负权,赌数据不强</td>
        </tr>
        <tr>
          <td><strong>Floyd</strong></td>
          <td>全源最短路</td>
          <td><span class="badge badge-ok">✓</span></td>
          <td><span class="badge badge-ok">✓</span></td>
          <td>O(n³)</td>
          <td>n ≤ 500,全源</td>
        </tr>
        <tr>
          <td><strong>0-1 BFS</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-no">✗</span></td>
          <td><span class="badge badge-no">✗</span></td>
          <td>O(n + m)</td>
          <td>边权 0/1</td>
        </tr>
      </tbody>
    </table>

    <h3>SPFA vs Bellman-Ford</h3>
    <div class="note">
      SPFA 就是 Bellman-Ford 的"聪明版":<strong>不重复扫没用过的边</strong>。
      二者<strong>正确性完全等价</strong>,只是 SPFA 少做无用功。
      但在恶意数据下,SPFA 会退化回 Bellman-Ford 的最坏 <code>O(n·m)</code>,甚至更糟。
    </div>

    <h3>SPFA vs Dijkstra</h3>
    <div class="note">
      Dijkstra:<strong>每轮锁定一个点</strong>,只适合非负权。<br>
      SPFA:<strong>不锁定任何点</strong>,能处理负权,但可能反复更新。
      <strong>非负权时,永远优先 Dijkstra</strong>。
    </div>
  </section>

  <!-- 11 -->
  <section class="card" id="s11">
    <h2>11. 常见陷阱</h2>

    <div class="warn">
      <strong>1. <code>inq</code> 不能当"访问过"用</strong><br>
      SPFA 里 <code>inq[u]</code> 表示"<strong>是否还在队里</strong>",出队要清 <code>0</code>。
      很多同学把它当成 DFS 的 <code>vis</code>,出队不清,导致点永远不再入队,算法直接出错。
    </div>

    <div class="warn">
      <strong>2. <code>dist[u] == INF</code> 时不能加</strong><br>
      如果 <code>dist[u]</code> 是 <code>INF</code>(不可达),<code>dist[u] + w</code> 可能溢出成负数或小数,导致错误更新。
      <code>SPFA 里 <code>u</code> 既然出队了,<code>dist[u]</code> 必然不是 <code>INF</code></strong>——但保险起见加一个 <code>if (dist[u] == INF) continue;</code>。
    </div>

    <div class="warn">
      <strong>3. <code>long long</code> 和 <code>INF</code></strong><br>
      <code>dist</code>、<code>dist[u] + w</code> 全用 <code>long long</code>,
      <code>INF</code> 用 <code>0x3f3f3f3f3f3f3f3fLL</code>。
      <code>n × |w| ≤ 1e5 × 1e6 = 1e11</code>,<code>int</code> 必溢出。
    </div>

    <div class="warn">
      <strong>4. 负环判断的阈值</strong><br>
      <code>cntIn[v] &gt;= n</code>(不是 <code>n-1</code>,也不是 <code>n+1</code>)。
      因为简单路径最多 <code>n-1</code> 条边,入队 <code>n</code> 次说明至少 <code>n</code> 条边,必然有环。
    </div>

    <div class="warn">
      <strong>5. <code>cntIn[s]</code> 的初始化</strong><br>
      <code>s</code> 一开始就在队里,所以 <code>cntIn[s] = 1</code>(不是 0)。
      否则 <code>n=1</code> 或 <code>n=2</code> 的小图容易出错。
    </div>

    <div class="warn">
      <strong>6. 队列空 = 结束,但负环时永不空</strong><br>
      如果数据有负环,SPFA 的 <code>while</code> 会一直跑下去。必须在<strong>入队时判 <code>cntIn[v] >= n</code></strong>,及时 <code>return</code>。
    </div>

    <div class="warn">
      <strong>7. 多组数据要清空</strong><br>
      <code>dist</code>、<code>pre</code>、<code>inq</code>、<code>cntIn</code> 都要重新初始化。
      <code>head</code> 用 <code>memset(h, -1, sizeof h)</code>,其他用 <code>fill</code>。
    </div>

    <div class="warn">
      <strong>8. 无向图 / 有向图的边数</strong><br>
      无向图每条边加两次,<code>M = 2 * 边数 + 10</code>。
      有向图只加一次,但别忘更新 <code>m</code> 计数。
    </div>
  </section>

  <!-- 12 -->
  <section class="card" id="s12">
    <h2>12. 总结:一句话记住 SPFA</h2>
    <div class="tip" style="font-size:1.05rem;">
      <strong>"把刚被更新过的点放进队列,再去更新它的邻居,反复直到队列空。"</strong>
    </div>
    <ul>
      <li><strong>本质</strong>:Bellman-Ford 的队列优化版</li>
      <li><strong>期望</strong> <code>O(m)</code>,<strong>最坏</strong> <code>O(n·m)</code></li>
      <li><strong>能处理负权边</strong>,能<strong>检测负环</strong>(入队次数 ≥ n)</li>
      <li><strong>inq 是"在队中"标记</strong>,不是"访问过"</li>
      <li><strong>SLF / LLL 优化</strong>只能常数提速,改不了最坏复杂度</li>
      <li><strong>非负权 → 用 Dijkstra</strong>;负权 + 小图 → Bellman-Ford 最稳;负权 + 大图 → 赌 SPFA 或上 Johnson</li>
      <li>记得:<code>long long</code>、<code>cntIn[s] = 1</code>、<code>cntIn[v] >= n</code>、多组清数组</li>
    </ul>
  </section>

  <footer>
    SPFA 算法详解 · 负权最短路专题 · 纯 HTML/CSS,离线可用
  </footer>

</div>
</body>
</html>




<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Floyd 算法详解</title>
<style>
  :root {
    --bg: #f6f7fb;
    --card: #ffffff;
    --text: #1f2430;
    --muted: #5b6473;
    --primary: #4f6ef7;
    --primary-dark: #3b56d6;
    --border: #e4e7ef;
    --code-bg: #1e1e2e;
    --code-text: #e6e8f0;
    --warn-bg: #fff7e6;
    --warn-border: #f0b429;
    --tip-bg: #ecfdf5;
    --tip-border: #10b981;
    --note-bg: #eef4ff;
    --note-border: #4f6ef7;
    --danger-bg: #fef2f2;
    --danger-border: #ef4444;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
                 "Microsoft YaHei", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.75;
    font-size: 16px;
  }
  .container { max-width: 900px; margin: 0 auto; padding: 40px 24px 80px; }
  header { text-align: center; margin-bottom: 40px; }
  header h1 { font-size: 2.2rem; margin: 0 0 8px; color: var(--primary-dark); }
  header p { color: var(--muted); margin: 0; }
  .card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 24px 28px;
    margin-bottom: 24px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  }
  h2 {
    font-size: 1.4rem;
    margin: 0 0 16px;
    padding-left: 12px;
    border-left: 4px solid var(--primary);
    color: var(--primary-dark);
  }
  h3 { font-size: 1.1rem; margin: 20px 0 10px; color: #2a3142; }
  p { margin: 10px 0; }
  ul, ol { padding-left: 22px; margin: 10px 0; }
  li { margin: 6px 0; }
  code {
    background: #eef0f7;
    color: #c026d3;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: ui-monospace, "SF Mono", Consolas, Monaco, monospace;
    font-size: 0.92em;
  }
  pre {
    background: var(--code-bg);
    color: var(--code-text);
    padding: 18px 20px;
    border-radius: 10px;
    overflow-x: auto;
    font-size: 0.9rem;
    line-height: 1.65;
    margin: 14px 0;
    border: 1px solid #2a2a3c;
  }
  pre code { background: transparent; color: inherit; padding: 0; font-size: inherit; }
  table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 0.93rem; }
  th, td { border: 1px solid var(--border); padding: 9px 12px; text-align: left; }
  th { background: #f0f2f9; font-weight: 600; }
  tbody tr:nth-child(even) { background: #fafbfe; }
  tbody tr:hover { background: #eef2ff; }
  .toc {
    background: #fafbfe;
    border: 1px dashed var(--border);
    border-radius: 10px;
    padding: 16px 22px;
    margin-bottom: 28px;
  }
  .toc h3 { margin: 0 0 8px; font-size: 1rem; color: var(--muted); }
  .toc ol { margin: 0; columns: 2; }
  .toc a { color: var(--primary-dark); text-decoration: none; }
  .toc a:hover { text-decoration: underline; }
  .warn, .tip, .note, .danger {
    padding: 14px 18px;
    border-radius: 8px;
    margin: 16px 0;
    border-left: 4px solid;
    font-size: 0.95rem;
  }
  .warn { background: var(--warn-bg); border-color: var(--warn-border); }
  .tip  { background: var(--tip-bg);  border-color: var(--tip-border); }
  .note { background: var(--note-bg); border-color: var(--note-border); }
  .danger { background: var(--danger-bg); border-color: var(--danger-border); }
  .warn strong { color: #b45309; }
  .tip strong { color: #047857; }
  .note strong { color: var(--primary-dark); }
  .danger strong { color: #b91c1c; }
  .highlight { background: linear-gradient(transparent 60%, #ffe58a 60%); padding: 0 2px; }
  .badge {
    display: inline-block;
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 0.82em;
    font-weight: 600;
    margin-right: 6px;
  }
  .badge-ok { background: #d1fae5; color: #065f46; }
  .badge-no { background: #fee2e2; color: #991b1b; }
  .badge-maybe { background: #fef3c7; color: #92400e; }
  .matrix {
    display: inline-block;
    margin: 8px 16px 8px 0;
    vertical-align: top;
  }
  .matrix table { margin: 0; }
  .matrix td { padding: 6px 10px; text-align: center; min-width: 32px; }
  .matrix td.hl { background: #ffe58a; font-weight: 600; }
  .matrix td.k { background: #c7d2fe; font-weight: 600; }
  footer { text-align: center; color: var(--muted); font-size: 0.88rem; margin-top: 40px; }
  @media (max-width: 600px) {
    .container { padding: 20px 14px 60px; }
    header h1 { font-size: 1.6rem; }
    .card { padding: 18px 16px; }
    .toc ol { columns: 1; }
    .matrix { display: block; margin: 12px 0; }
  }
</style>
</head>
<body>
<div class="container">

  <header>
    <h1>Floyd 算法详解</h1>
    <p>全源最短路 · 动态规划 · 三重循环 · 路径还原 · 与 Dijkstra / Bellman-Ford 对比</p>
  </header>

  <nav class="toc">
    <h3>目录</h3>
    <ol>
      <li><a href="#s1">问题定义</a></li>
      <li><a href="#s2">核心思想:DP 状态</a></li>
      <li><a href="#s3">状态转移方程</a></li>
      <li><a href="#s4">三重循环顺序为什么是 k 在外</a></li>
      <li><a href="#s5">手动模拟</a></li>
      <li><a href="#s6">正确性证明</a></li>
      <li><a href="#s7">完整代码</a></li>
      <li><a href="#s8">输出路径</a></li>
      <li><a href="#s9">负环检测</a></li>
      <li><a href="#s10">复杂度与适用场景</a></li>
      <li><a href="#s11">与其他算法对比</a></li>
      <li><a href="#s12">常见陷阱</a></li>
      <li><a href="#s13">总结</a></li>
    </ol>
  </nav>

  <!-- 1 -->
  <section class="card" id="s1">
    <h2>1. 问题定义:全源最短路</h2>
    <p><strong>输入</strong>:一张带权图 <code>G = (V, E)</code>(<strong>可有负权边</strong>,顶点数 <code>n</code>)。</p>
    <p><strong>输出</strong>:对<strong>任意两点</strong> <code>i, j</code>,输出从 <code>i</code> 到 <code>j</code> 的最短距离 <code>dist[i][j]</code>。</p>
    <p>Floyd 解决的是:<strong>全源、可负权、最短路</strong>,一次性算完所有点对。</p>

    <div class="danger">
      <strong>⚠️ 与 Dijkstra 的关键区别:</strong>
      Dijkstra 是"单源"(从 1 个源点到所有点),要全源就得跑 <code>n</code> 次。<br>
      Floyd 是"全源"一次算完,虽然复杂度 <code>O(n³)</code>,但常数极小、代码只有 3 行。
    </div>
  </section>

  <!-- 2 -->
  <section class="card" id="s2">
    <h2>2. 核心思想:DP 状态</h2>
    <p>Floyd 的本质是<strong>动态规划</strong>。</p>
    <p>设 <code>d[i][j]</code> = "从 <code>i</code> 到 <code>j</code> 的最短距离"。</p>
    <p>定义<strong>子问题</strong>:</p>
    <blockquote style="border-left: 3px solid var(--primary); padding-left: 16px; color: var(--muted); margin: 14px 0;">
      <code>d_k[i][j]</code> = 从 <code>i</code> 到 <code>j</code>,<strong>中间点只允许经过 {1, 2, ..., k}</strong> 时的最短路长度。
    </blockquote>

    <p><strong>目标</strong>:求 <code>d_n[i][j]</code>——中间点允许经过所有顶点 <code>{1, 2, ..., n}</code>,也就是真正的最短路。</p>
    <p><strong>初始</strong>:<code>d_0[i][j]</code> = 只用 <code>i → j</code> 这一条边(即邻接矩阵)。</p>

    <div class="note">
      <strong>关键理解:</strong>
      "中间点只允许经过 1..k" 意味着:<code>i → ... → j</code> 上的所有<strong>中间</strong>顶点都在 {1, ..., k} 里。
      起点 <code>i</code> 和终点 <code>j</code> 可以不在 {1..k} 里。
    </div>
  </section>

  <!-- 3 -->
  <section class="card" id="s3">
    <h2>3. 状态转移方程</h2>
    <p>考虑"<code>d_k[i][j]</code>"怎么从 <code>d_{k-1}[i][j]</code> 得来。对于点对 <code>(i, j)</code>,中间点允许经过 <code>{1..k}</code>,但<strong>点 k 只有两种可能</strong>:</p>

    <ul>
      <li><strong>不走点 k</strong>:那么 <code>d_k[i][j] = d_{k-1}[i][j]</code>(和上一轮一样)</li>
      <li><strong>走点 k</strong>:那么最短路就是 <code>i → ... → k → ... → j</code>,分成两段:
        <ul>
          <li>前段:从 <code>i</code> 到 <code>k</code>,中间点只用 <code>{1..k-1}</code>,长度 <code>d_{k-1}[i][k]</code></li>
          <li>后段:从 <code>k</code> 到 <code>j</code>,中间点只用 <code>{1..k-1}</code>,长度 <code>d_{k-1}[k][j]</code></li>
        </ul>
        总长 = <code>d_{k-1}[i][k] + d_{k-1}[k][j]</code>
      </li>
    </ul>

    <p>两种取 min:</p>
    <pre><code>d_k[i][j] = min( d_{k-1}[i][j],  d_{k-1}[i][k] + d_{k-1}[k][j] )</code></pre>

    <p><strong>滚动数组</strong>:因为 <code>d_k</code> 只依赖 <code>d_{k-1}</code>,可以<strong>原地更新</strong>,用同一张 <code>d[][]</code> 数组:</p>
    <pre><code>for (int k = 1; k &lt;= n; k++)
    for (int i = 1; i &lt;= n; i++)
        for (int j = 1; j &lt;= n; j++)
            d[i][j] = min(d[i][j], d[i][k] + d[k][j]);</code></pre>

    <div class="tip">
      <strong>就是这 3 行!</strong>
      Floyd 的精髓全在这——用 <code>k</code> 作为"中转点",反复更新所有点对。
    </div>
  </section>

  <!-- 4 -->
  <section class="card" id="s4">
    <h2>4. 三重循环顺序:为什么 k 必须在外层?</h2>
    <p>这是<strong>最容易被忽略的关键点</strong>。写成 <code>i, j, k</code> 或者 <code>i, k, j</code> 都是<strong>错的</strong>!</p>

    <p><strong>正确顺序</strong>:</p>
    <pre><code>for k:                    // 中转点,必须最外层
    for i:                // 起点
        for j:            // 终点
            d[i][j] = min(d[i][j], d[i][k] + d[k][j]);</code></pre>

    <p><strong>为什么?</strong></p>
    <p>状态定义强调:<strong>"d_k 只考虑中间点为 {1..k} 的路径"</strong>。<br>
    当处理 <code>k</code> 这一轮时,<code>d[i][k]</code> 和 <code>d[k][j]</code> 必须<strong>已经是 d_{k-1} 的值</strong>——
    即它们的中间点只用了 <code>{1..k-1}</code>,不含 <code>k</code>。</p>

    <p>如果把 <code>k</code> 放内层:</p>
    <pre><code>for i:
    for j:
        for k:  // ❌ 错误
            d[i][j] = min(d[i][j], d[i][k] + d[k][j]);</code></pre>
    <p>这时 <code>d[i][k]</code> 可能已经被本轮 <code>k' &lt; k</code> 更新过——不是纯粹的"<code>d_{k-1}</code>",破坏了 DP 的<strong>阶段划分</strong>,可能算出错误结果。</p>

    <div class="warn">
      <strong>⚠️ 记住口诀:</strong>
      <code>k</code> 在最外层,因为它代表"<strong>DP 阶段</strong>";
      <code>i, j</code> 在内层可以交换顺序。
      <strong>写成 <code>i, j, k</code> 或 <code>i, k, j</code> 都会 WA</strong>。
    </div>
  </section>

  <!-- 5 -->
  <section class="card" id="s5">
    <h2>5. 手动模拟</h2>
    <p>图(4 个顶点):</p>
    <pre><code>1 → 2  权 3
1 → 3  权 8
2 → 3  权 2
2 → 4  权 1
3 → 4  权 1</code></pre>
    <p>邻接矩阵初始化(对角线 0,无边 INF):</p>

    <div class="matrix">
      <table>
        <thead><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>
        <tbody>
          <tr><td><b>1</b></td><td>0</td><td>3</td><td>8</td><td>∞</td></tr>
          <tr><td><b>2</b></td><td>∞</td><td>0</td><td>2</td><td>1</td></tr>
          <tr><td><b>3</b></td><td>∞</td><td>∞</td><td>0</td><td>1</td></tr>
          <tr><td><b>4</b></td><td>∞</td><td>∞</td><td>∞</td><td>0</td></tr>
        </tbody>
      </table>
    </div>

    <h3>k = 1:尝试用 1 作为中转</h3>
    <p>以 1 为中转,<code>d[i][j] = min(d[i][j], d[i][1] + d[1][j])</code>:</p>
    <p>本图中 <code>i=1</code> 或 <code>j=1</code> 的情况自己到自己是 0,无影响,不变:</p>

    <div class="matrix">
      <table>
        <thead><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>
        <tbody>
          <tr><td><b>1</b></td><td>0</td><td>3</td><td>8</td><td>∞</td></tr>
          <tr><td><b>2</b></td><td>∞</td><td>0</td><td>2</td><td>1</td></tr>
          <tr><td><b>3</b></td><td>∞</td><td>∞</td><td>0</td><td>1</td></tr>
          <tr><td><b>4</b></td><td>∞</td><td>∞</td><td>∞</td><td>0</td></tr>
        </tbody>
      </table>
    </div>

    <h3>k = 2:尝试用 2 作为中转</h3>
    <p>看 <code>d[1][3] = min(8, d[1][2]+d[2][3]) = min(8, 3+2) = 5</code> ✅ 变小了</p>
    <p>看 <code>d[1][4] = min(∞, d[1][2]+d[2][4]) = min(∞, 3+1) = 4</code> ✅ 变小了</p>

    <div class="matrix">
      <table>
        <thead><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>
        <tbody>
          <tr><td><b>1</b></td><td>0</td><td>3</td><td class="hl">5</td><td class="hl">4</td></tr>
          <tr><td><b>2</b></td><td>∞</td><td>0</td><td>2</td><td>1</td></tr>
          <tr><td><b>3</b></td><td>∞</td><td>∞</td><td>0</td><td>1</td></tr>
          <tr><td><b>4</b></td><td>∞</td><td>∞</td><td>∞</td><td>0</td></tr>
        </tbody>
      </table>
    </div>

    <h3>k = 3:尝试用 3 作为中转</h3>
    <p>看 <code>d[1][4] = min(4, d[1][3]+d[3][4]) = min(4, 5+1) = 4</code>,不变</p>
    <p>看 <code>d[2][4] = min(1, d[2][3]+d[3][4]) = min(1, 2+1) = 1</code>,不变</p>
    <p>其他情况不变。</p>

    <h3>k = 4:尝试用 4 作为中转</h3>
    <p>所有 <code>d[i][4]</code> 和 <code>d[4][j]</code> 都是 ∞ 或 0,无更新。</p>

    <p><strong>最终结果</strong>:</p>
    <div class="matrix">
      <table>
        <thead><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>
        <tbody>
          <tr><td><b>1</b></td><td>0</td><td>3</td><td>5</td><td>4</td></tr>
          <tr><td><b>2</b></td><td>∞</td><td>0</td><td>2</td><td>1</td></tr>
          <tr><td><b>3</b></td><td>∞</td><td>∞</td><td>0</td><td>1</td></tr>
          <tr><td><b>4</b></td><td>∞</td><td>∞</td><td>∞</td><td>0</td></tr>
        </tbody>
      </table>
    </div>

    <p>例如:<code>d[1][4] = 4</code>,对应路径 <code>1 → 2 → 4</code>(3+1=4)。</p>

    <div class="note">
      <strong>观察:</strong>
      k=1 这轮什么都没更新(因为 1 没有前驱),说明<strong>每轮不一定都有效</strong>,但<strong>必须跑 n 轮</strong>才能保证覆盖所有可能的中转点。
    </div>
  </section>

  <!-- 6 -->
  <section class="card" id="s6">
    <h2>6. 正确性证明</h2>
    <p><strong>定理</strong>:Floyd 算法结束时,<code>d[i][j]</code> 就是 <code>i</code> 到 <code>j</code> 的最短距离。</p>

    <p><strong>证明(数学归纳法)</strong>:</p>
    <p>设 <code>d_k[i][j]</code> 表示第 <code>k</code> 轮结束后 <code>d[i][j]</code> 的值。</p>
    <p><strong>命题</strong>:<code>d_k[i][j]</code> = 从 <code>i</code> 到 <code>j</code>,中间点只允许用 <code>{1..k}</code> 时的最短路长度。</p>

    <ul>
      <li><strong>基础(k=0)</strong>:初始 <code>d_0[i][j]</code> 是直接边,中间不经过任何点,命题成立。</li>
      <li><strong>归纳步骤</strong>:假设 <code>d_{k-1}</code> 满足命题。对于第 <code>k</code> 轮,考虑 <code>d_k[i][j]</code>:
        <ul>
          <li>若最短路不经过 <code>k</code>,则 <code>d_k[i][j] = d_{k-1}[i][j]</code>(取 min 的第一项)</li>
          <li>若最短路经过 <code>k</code>,则路径可拆成 <code>i → ... → k</code> 和 <code>k → ... → j</code>,两段中间点都不含 <code>k</code>,即 <code>d_{k-1}[i][k]</code> 和 <code>d_{k-1}[k][j]</code>。所以 <code>d_k[i][j] = d_{k-1}[i][k] + d_{k-1}[k][j]</code>(取 min 的第二项)</li>
        </ul>
        两者取 min 即得 DP 方程,与算法一致。
      </li>
      <li><strong>终止</strong>:<code>k = n</code> 时,中间点允许经过所有顶点,即真正的全源最短路。</li>
    </ul>
    <p>∎</p>

    <div class="note">
      <strong>关键:</strong>证明里用到"若最短路经过 k,可以拆成两段"——这依赖最短路的<strong>子结构最优性</strong>:
      最短路任意子段也一定是最短路。
    </div>
  </section>

  <!-- 7 -->
  <section class="card" id="s7">
    <h2>7. 完整代码(竞赛模板)</h2>
    <p>Floyd 用<strong>邻接矩阵</strong>最方便,不用链式前向星。</p>

    <pre><code>#include&lt;bits/stdc++.h&gt;
using namespace std;
typedef long long ll;

const int N = 505;
const ll INF = 0x3f3f3f3f3f3f3f3fLL;

int n, m;
ll d[N][N];

void floyd() {
    for (int k = 1; k &lt;= n; k++) {
        for (int i = 1; i &lt;= n; i++) {
            for (int j = 1; j &lt;= n; j++) {
                // 防溢出:只有可达的才更新
                if (d[i][k] &lt; INF &amp;&amp; d[k][j] &lt; INF) {
                    d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
                }
            }
        }
    }
}

int main() {
    ios::sync_with_stdio(0);
    cin.tie(0);

    cin &gt;&gt; n &gt;&gt; m;

    // 初始化:自己到 0,其余 INF
    for (int i = 1; i &lt;= n; i++) {
        for (int j = 1; j &lt;= n; j++) {
            d[i][j] = (i == j ? 0 : INF);
        }
    }

    // 读边:重边取最小(邻接矩阵天然处理)
    for (int i = 0; i &lt; m; i++) {
        int a, b, c;
        cin &gt;&gt; a &gt;&gt; b &gt;&gt; c;
        d[a][b] = min(d[a][b], (ll)c);      // 有向图
        // d[b][a] = min(d[b][a], (ll)c);   // 无向图加这一行
    }

    floyd();

    // 输出 d[i][j]
    for (int i = 1; i &lt;= n; i++) {
        for (int j = 1; j &lt;= n; j++) {
            if (d[i][j] &gt;= INF / 2) cout &lt;&lt; "INF ";
            else cout &lt;&lt; d[i][j] &lt;&lt; " ";
        }
        cout &lt;&lt; endl;
    }

    return 0;
}</code></pre>

    <div class="tip">
      <strong>细节:</strong>
      <ul>
        <li>邻接矩阵初始化:<code>d[i][i] = 0</code> 一定要有(自己到自己长度 0)</li>
        <li>重边取 <code>min</code>,自环也自动处理(自己到自己已有 0,更大的自环会被忽略)</li>
        <li>无向图要加 <code>d[b][a] = min(d[b][a], w)</code></li>
      </ul>
    </div>
  </section>

  <!-- 8 -->
  <section class="card" id="s8">
    <h2>8. 输出路径(记录中转点)</h2>
    <p>增加一个 <code>path[i][j]</code> 数组,记录 <code>i → j</code> 最短路上的<strong>第一个中转点</strong>:</p>

    <pre><code>int path[N][N];

// 初始化
for (int i = 1; i &lt;= n; i++)
    for (int j = 1; j &lt;= n; j++)
        path[i][j] = i;         // 初始:直接从 i 出发

// 更新
for (int k = 1; k &lt;= n; k++) {
    for (int i = 1; i &lt;= n; i++) {
        for (int j = 1; j &lt;= n; j++) {
            if (d[i][k] + d[k][j] &lt; d[i][j]) {
                d[i][j] = d[i][k] + d[k][j];
                path[i][j] = path[i][k];    // i 到 j 的第一个中转 = i 到 k 的第一个中转
            }
        }
    }
}

// 回溯输出 i → j 路径
void printPath(int i, int j) {
    cout &lt;&lt; i &lt;&lt; " ";
    while (i != j) {
        i = path[i][j];
        cout &lt;&lt; i &lt;&lt; " ";
    }
}</code></pre>

    <div class="warn">
      <strong>⚠️ <code>path[i][j]</code> 的含义</strong>:
      是"<code>i</code> 到 <code>j</code> 最短路上,<strong>紧跟在 i 后面的那个点</strong>",不是中继点。
      更新时 <code>path[i][j] = path[i][k]</code>,因为 <code>i → j</code> 先走 <code>i → k</code> 的路径。
    </div>
  </section>

  <!-- 9 -->
  <section class="card" id="s9">
    <h2>9. 负环检测</h2>
    <p>Floyd 跑完后,看对角线:</p>
    <pre><code>for (int i = 1; i &lt;= n; i++) {
    if (d[i][i] &lt; 0) {
        cout &lt;&lt; "存在负环" &lt;&lt; endl;
        break;
    }
}</code></pre>

    <p><strong>原理</strong>:</p>
    <ul>
      <li>正常情况下,<code>d[i][i] = 0</code>(自己到自己最短是"不走")</li>
      <li>如果存在<strong>经过 i 的负环</strong>,那么 <code>i</code> 绕一圈回到 <code>i</code> 长度 &lt; 0,<code>d[i][i]</code> 会被更新成负数</li>
      <li>所以 <code>d[i][i] &lt; 0</code> 就意味着 i 可达一个负环</li>
    </ul>

    <div class="tip">
      <strong>注意</strong>:Floyd 检测的是"<strong>经过 i 的负环</strong>",不是"<strong>全图负环</strong>"。
      如果图里有个负环 2↔3,那么 <code>d[2][2]</code> 和 <code>d[3][3]</code> 会变负,但 <code>d[1][1]</code> 可能仍为 0(即使 1 能走到负环又走不回来)。
    </div>
  </section>

  <!-- 10 -->
  <section class="card" id="s10">
    <h2>10. 复杂度与适用场景</h2>

    <table>
      <thead><tr><th>指标</th><th>值</th></tr></thead>
      <tbody>
        <tr><td>时间复杂度</td><td><code>O(n³)</code></td></tr>
        <tr><td>空间复杂度</td><td><code>O(n²)</code>(邻接矩阵)</td></tr>
        <tr><td>常数</td><td>极小(内层就 3 个操作)</td></tr>
      </tbody>
    </table>

    <h3>能跑多大的 n</h3>
    <table>
      <thead><tr><th>n</th><th>大约耗时(参考)</th><th>能不能过</th></tr></thead>
      <tbody>
        <tr><td>100</td><td>1e6 次</td><td>秒过</td></tr>
        <tr><td>300</td><td>2.7e7 次</td><td>秒过</td></tr>
        <tr><td>500</td><td>1.25e8 次</td><td>1 秒左右</td></tr>
        <tr><td>800</td><td>5e8 次</td><td>接近 TLE</td></tr>
        <tr><td>1000</td><td>1e9 次</td><td>可能 TLE</td></tr>
      </tbody>
    </table>

    <div class="warn">
      <strong>⚠️ 结论:</strong>
      <code>n ≤ 500</code> → 可以放心用 Floyd。<br>
      <code>n &gt; 500</code> 且需要全源 → 换成"跑 n 次 Dijkstra"(复杂度 <code>O(n · (n+m)log n)</code>)或者<strong>Johnson 算法</strong>(先 Bellman-Ford 处理负权,再 n 次 Dijkstra)。
    </div>
  </section>

  <!-- 11 -->
  <section class="card" id="s11">
    <h2>11. 与其他算法对比</h2>
    <table>
      <thead>
        <tr><th>算法</th><th>问题</th><th>负权</th><th>负环</th><th>复杂度</th><th>适用</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Floyd</strong></td>
          <td>全源最短路</td>
          <td><span class="badge badge-ok">✓</span></td>
          <td><span class="badge badge-ok">✓</span></td>
          <td>O(n³)</td>
          <td>n ≤ 500,全源</td>
        </tr>
        <tr>
          <td><strong>Dijkstra</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-no">✗</span></td>
          <td><span class="badge badge-no">✗</span></td>
          <td>O((n+m)log n)</td>
          <td>非负权,大图</td>
        </tr>
        <tr>
          <td><strong>n 次 Dijkstra</strong></td>
          <td>全源最短路</td>
          <td><span class="badge badge-no">✗</span></td>
          <td><span class="badge badge-no">✗</span></td>
          <td>O(n(n+m)log n)</td>
          <td>非负权,大图,全源</td>
        </tr>
        <tr>
          <td><strong>Bellman-Ford</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-ok">✓</span></td>
          <td><span class="badge badge-ok">✓</span></td>
          <td>O(n·m)</td>
          <td>负权,小图</td>
        </tr>
        <tr>
          <td><strong>SPFA</strong></td>
          <td>单源最短路</td>
          <td><span class="badge badge-ok">✓</span></td>
          <td><span class="badge badge-ok">✓</span></td>
          <td><span class="badge badge-maybe">期望 O(m)</span></td>
          <td>负权,慎用</td>
        </tr>
        <tr>
          <td><strong>Johnson</strong></td>
          <td>全源最短路</td>
          <td><span class="badge badge-ok">✓</span></td>
          <td><span class="badge badge-ok">✓</span></td>
          <td>O(n·m + n·(n+m)log n)</td>
          <td>负权 + 大图 + 全源</td>
        </tr>
      </tbody>
    </table>

    <h3>Floyd 的优势场景</h3>
    <ul>
      <li><strong>n ≤ 500 的全源最短路</strong>:代码最短,最不易错</li>
      <li><strong>传递闭包</strong>:把 <code>min</code> 换成 <code>|</code>,用 <code>bool d[][]</code></li>
      <li><strong>统计"经过每条边几次"的变体</strong>:Floyd 是少有的能"顺带做点别的"的算法</li>
      <li><strong>动态加边/删边</strong>:Floyd 的 <code>d[i][j]</code> 值有"当前状态"含义,可以<strong>在线更新</strong>(比如加一条新边,就更新 <code>d[i][j] = min(d[i][j], d[i][u]+w+d[v][j])</code>)</li>
    </ul>

    <h3>Floyd 的劣势</h3>
    <ul>
      <li><strong>n 大就 TLE</strong>:<code>n = 1e5</code> 用 <code>O(n³)</code> 直接炸</li>
      <li><strong>稀疏图浪费</strong>:即使只有 1e4 条边,也要 O(n³) 遍历 <code>n²</code> 个点对</li>
    </ul>
  </section>

  <!-- 12 -->
  <section class="card" id="s12">
    <h2>12. 常见陷阱</h2>

    <div class="warn">
      <strong>1. 三重循环顺序错</strong><br>
      必须 <code>k</code> 在最外层。<code>i, j, k</code> 或 <code>i, k, j</code> 都<strong>会 WA</strong>——不是速度问题,是<strong>正确性</strong>问题。
      这是 Floyd 最经典的坑。
    </div>

    <div class="warn">
      <strong>2. <code>d[i][i] = 0</code> 忘了初始化</strong><br>
      自己到自己必须为 0。不初始化的话,对 <code>i ≠ j</code> 的路径会受影响(比如 <code>d[i][k] + d[k][j]</code> 若 <code>i == k</code> 且 <code>d[i][i] = INF</code>,则 <code>INF + w</code> 溢出或变坏)。
    </div>

    <div class="warn">
      <strong>3. 重边取最小</strong><br>
      输入可能有两条相同点对 <code>(u, v)</code> 的边。
      <strong>必须</strong> <code>d[u][v] = min(d[u][v], w)</code>,不能直接赋值。<br>
      自环同理:自己到自己是 0,更大权值的自环自然被忽略。
    </div>

    <div class="warn">
      <strong>4. 无向图要双向建</strong><br>
      <code>d[a][b] = d[b][a] = min(..., w)</code>。
      只加一个方向会漏解。
    </div>

    <div class="warn">
      <strong>5. <code>int</code> 溢出 / <code>INF</code> 相加溢出</strong><br>
      <code>n × |w|</code> 可能达到 <code>1e11</code>,<code>d</code> 数组用 <code>long long</code>。<br>
      但 <code>long long</code> 的 <code>INF</code> 是 <code>0x3f3f3f3f3f3f3f3fLL</code>(约 4.5e18),两个相加<strong>仍可能溢出</strong>。
      所以更新前加一句:<br>
      <code>if (d[i][k] &lt; INF &amp;&amp; d[k][j] &lt; INF) d[i][j] = min(...);</code>
    </div>

    <div class="warn">
      <strong>6. 判断"不可达"不能用 <code>d[i][j] == INF</code></strong><br>
      因为可能被多次加法干扰,实际值接近但不等于 <code>INF</code>。<br>
      正确写法:<code>if (d[i][j] &gt;= INF / 2) 不可达</code>。
    </div>

    <div class="warn">
      <strong>7. 负环检测要判对角线</strong><br>
      不是 <code>d[s][t] &lt; 0</code>,而是 <code>d[i][i] &lt; 0</code>。
      因为负环意味着绕一圈回来更短,所以 <code>i → i</code> 变负。
    </div>

    <div class="warn">
      <strong>8. <code>path[][]</code> 的更新时机</strong><br>
      只有在"<code>d[i][k] + d[k][j] &lt; d[i][j]</code>"<strong>严格小于</strong>时才更新 <code>path</code>。
      <code>≤</code> 会导致路径记录混乱(可能记录到已经更新的 <code>d[i][k]</code>)。
    </div>

    <div class="warn">
      <strong>9. 多组数据 / 多次调用</strong><br>
      <code>d[][]</code> 每轮都要重新初始化,不能沿用上次的值。<code>n</code> 变小时别忘只清前 <code>n</code> 行。
    </div>
  </section>

  <!-- 13 -->
  <section class="card" id="s13">
    <h2>13. 总结:一句话记住 Floyd</h2>
    <div class="tip" style="font-size:1.05rem;">
      <strong>"以 k 为中转,反复刷新所有点对的距离。"</strong>
    </div>
    <ul>
      <li><strong>本质</strong>:动态规划,状态是"中间点只用 1..k"</li>
      <li><strong>三行代码</strong>:<code>k</code> 在最外层,<code>i, j</code> 在内层</li>
      <li><strong>复杂度</strong>:<code>O(n³)</code> 时间,<code>O(n²)</code> 空间</li>
      <li><strong>支持负权</strong>,能检测负环(对角 <code>&lt; 0</code>)</li>
      <li><strong>适用</strong>:<code>n ≤ 500</code> 的全源最短路;传递闭包;动态加点</li>
      <li><strong>不适用</strong>:<code>n &gt; 500</code>(换 n 次 Dijkstra 或 Johnson)</li>
      <li>记住:对角线设 0、重边取 min、无向图双向、<code>long long</code>、判 <code>INF / 2</code></li>
    </ul>
  </section>

  <footer>
    Floyd 算法详解 · 全源最短路专题 · 纯 HTML/CSS,离线可用
  </footer>

</div>
</body>
</html>
















<h3>最长路径问题：</h3>

我们一般用DAG的拓扑排序来求解最长路径问题。

核心就是拓扑排序+动态规划求解最长路径问题。

<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<title>最长路 - 题解</title>
<style>
  body { font-family: "Segoe UI", "Microsoft YaHei", sans-serif; line-height: 1.75;
         max-width: 960px; margin: 0 auto; padding: 24px; color: #222; background: #fafafa; }
  h1 { border-bottom: 3px solid #3b82f6; padding-bottom: 8px; }
  h2 { margin-top: 32px; color: #1e40af; border-left: 5px solid #3b82f6; padding-left: 10px; }
  pre { background: #1e1e1e; color: #d4d4d4; padding: 16px; border-radius: 8px;
        overflow-x: auto; font-size: 14px; line-height: 1.55; }
  code { font-family: Consolas, "Courier New", monospace; }
  .inline { background: #eee; padding: 2px 6px; border-radius: 4px; color: #c7254e; }
  table { border-collapse: collapse; width: 100%; margin: 12px 0; }
  th, td { border: 1px solid #ccc; padding: 8px 12px; text-align: left; }
  th { background: #e0e7ff; }
  .ok { color: #16a34a; font-weight: bold; }
  .bad { color: #dc2626; font-weight: bold; }
  .box { background: #fff; border: 1px solid #ddd; border-radius: 8px; padding: 16px; margin: 12px 0; }
  .warn { background: #fff7e6; border-left: 5px solid #f59e0b; padding: 12px 16px; border-radius: 6px; }
</style>
</head>
<body>

<h1>问题 G：最长路（DAG 固定 1 → n）</h1>

<div class="box">
  <p><b>题目：</b>给定 <span class="inline">n</span> 个顶点、<span class="inline">m</span> 条边的带权有向无环图，求从顶点 1 到顶点 n 的最长路径长度。不可达输出 <span class="inline">-1</span>。</p>
  <p><b>数据范围：</b><span class="inline">1 ≤ n ≤ 1500</span>，<span class="inline">0 ≤ m ≤ 5×10⁴</span>，<span class="inline">-10⁵ ≤ w ≤ 10⁵</span>，且 <b>保证 u &lt; v</b>。</p>
  <p><b>内存/时间：</b>128 MB / 1.0 s</p>
</div>

<h2>关键观察</h2>
<div class="warn">
  题目明确给出 <b>u &lt; v</b>：每条边都从小编号指向大编号。
  <br>这意味着 <b>1, 2, …, n 这个顺序天然就是拓扑序</b>，
  不需要额外的拓扑排序、入度数组和队列。
  按 <span class="inline">u = 1 → n</span> 顺序做 DP 即可，复杂度 <span class="inline">O(n + m)</span>。
</div>

<h2>方法一：按编号直接 DP（推荐，最简）</h2>

<pre><code>#include&lt;bits/stdc++.h&gt;
using namespace std;
#define endl '\n'
typedef long long ll;

const int N = 1505;
const int M = 50005;
const ll NEG = -(1LL &lt;&lt; 60);

int h[N], nxt[M], to[M], val[M], cnt;
ll dp[N];

int n, m;

void add(int a, int b, int c) {
    to[cnt] = b;
    val[cnt] = c;
    nxt[cnt] = h[a];
    h[a] = cnt++;
}

int main() {
    ios::sync_with_stdio(0);
    cin.tie(0);

    cnt = 0;
    memset(h, -1, sizeof h);
    cin &gt;&gt; n &gt;&gt; m;

    for (int i = 0; i &lt; m; i++) {
        int a, b, c;
        cin &gt;&gt; a &gt;&gt; b &gt;&gt; c;
        add(a, b, c);            // 有向边，只加单向
    }

    // 初始化：NEG 表示不可达
    fill(dp, dp + n + 1, NEG);
    dp[1] = 0;

    // u &lt; v 保证编号顺序即拓扑序
    for (int u = 1; u &lt;= n; u++) {
        if (dp[u] == NEG) continue;              // 1 到 u 不可达，跳过
        for (int i = h[u]; i != -1; i = nxt[i]) {
            int v = to[i], w = val[i];
            dp[v] = max(dp[v], dp[u] + w);       // 求最长路用 max
        }
    }

    if (dp[n] == NEG) cout &lt;&lt; -1 &lt;&lt; endl;
    else cout &lt;&lt; dp[n] &lt;&lt; endl;

    return 0;
}</code></pre>

<h2>方法二：拓扑排序 + DP（通用写法）</h2>
<p>若题目不保证 <span class="inline">u &lt; v</span>，则需要显式拓扑排序。下面保留你原本的链式前向星风格：</p>

<pre><code>#include&lt;bits/stdc++.h&gt;
using namespace std;
#define endl '\n'
typedef long long ll;

const int N = 1505;
const int M = 50005;
const ll NEG = -(1LL &lt;&lt; 60);

int h[N], nxt[M], to[M], val[M], cnt;
int indeg[N];
ll dp[N];

int n, m;

void add(int a, int b, int c) {
    to[cnt] = b;
    val[cnt] = c;
    nxt[cnt] = h[a];
    h[a] = cnt++;
}

int main() {
    ios::sync_with_stdio(0);
    cin.tie(0);

    cnt = 0;
    memset(h, -1, sizeof h);
    cin &gt;&gt; n &gt;&gt; m;

    for (int i = 0; i &lt; m; i++) {
        int a, b, c;
        cin &gt;&gt; a &gt;&gt; b &gt;&gt; c;
        add(a, b, c);
        indeg[b]++;
    }

    queue&lt;int&gt; q;
    for (int i = 1; i &lt;= n; i++)
        if (indeg[i] == 0) q.push(i);

    fill(dp, dp + n + 1, NEG);
    dp[1] = 0;

    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int i = h[u]; i != -1; i = nxt[i]) {
            int v = to[i], w = val[i];
            if (dp[u] != NEG)
                dp[v] = max(dp[v], dp[u] + w);
            if (--indeg[v] == 0)              // 前置自减！
                q.push(v);
        }
    }

    if (dp[n] == NEG) cout &lt;&lt; -1 &lt;&lt; endl;
    else cout &lt;&lt; dp[n] &lt;&lt; endl;

    return 0;
}</code></pre>

<h2>你之前代码的错误对照</h2>
<table>
  <tr><th>项</th><th>之前的写法</th><th>正确写法</th></tr>
  <tr>
    <td>dp 类型</td>
    <td class="bad">int dp[N]</td>
    <td class="ok">ll dp[N]（NEG=-1e18 截断到 int 会溢出）</td>
  </tr>
  <tr>
    <td>不可达值</td>
    <td class="bad">const ll INF = -1e18;</td>
    <td class="ok">const ll NEG = -(1LL&lt;&lt;60);</td>
  </tr>
  <tr>
    <td>转移方向</td>
    <td class="bad">min(dp[v], dp[u]+w)</td>
    <td class="ok">max(dp[v], dp[u]+w)</td>
  </tr>
  <tr>
    <td>入队条件</td>
    <td class="bad">if (dist[v]-- == 0)</td>
    <td class="ok">if (--indeg[v] == 0)（前置自减）</td>
  </tr>
  <tr>
    <td>多余判断</td>
    <td class="bad">if (dist[v] == dist[u] + 1)</td>
    <td class="ok">删掉（入度不等于层级）</td>
  </tr>
  <tr>
    <td>命名</td>
    <td class="bad">dist 实际是入度</td>
    <td class="ok">改叫 indeg 更清晰</td>
  </tr>
</table>

<h2>小数据验证（自造用例）</h2>
<p>样例太弱，建议测这几组：</p>
<ul>
  <li><code>1 0</code> → 输出 <code>0</code>（1 到 1 路径长度 0）</li>
  <li><code>3 2 / 1 2 5 / 2 3 7</code> → 输出 <code>12</code></li>
  <li><code>3 2 / 1 2 -5 / 2 3 2</code> → 输出 <code>-3</code>（负权也要能处理）</li>
  <li><code>4 3 / 1 2 10 / 2 4 1 / 1 3 1 / 3 4 1</code> → 输出 <code>11</code>（要选最大那条路）</li>
  <li><code>4 2 / 1 2 1 / 3 4 1</code> → 输出 <code>-1</code>（1 到 4 不可达）</li>
</ul>

<h2>提交注意</h2>
<ul>
  <li>按题目要求把昵称改成「专业班级姓名」，账号 <code>haue_学号</code>。</li>
  <li>本题 <b>无需 freopen</b>，直接 <code>cin</code> 读入。</li>
  <li>复杂度 <code>O(n+m)</code>，数据量 <code>n≤1500, m≤5×10⁴</code>，1 s 绰绰有余。</li>
  <li>由于 <code>u&lt;v</code>，直接按编号 DP 的写法最短最稳，出错的概率最低。</li>
</ul>

</body>
</html>



<div class="admonition info">
<p class="admonition-title">🚧 内容整理中</p>
<p>本周练习：图论相关题目，整理中。</p>
<p>这一页还在整理，可以先去<a href="../">首页</a>看看其他板块～</p>
</div>

本周主要是图论相关题目，整理中。