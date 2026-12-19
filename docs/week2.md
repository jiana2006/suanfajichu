# 第二周 · 图论

这一周主要是图论。

<h2>最短路径问题：</h2>

1.<h3>Dijkstra算法</h3>

Dijkstra算法是一种贪心算法，用于求解单源最短路径问题。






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
<p>本周练习：广度优先搜索（BFS）相关题目，整理中。</p>
<p>这一页还在整理，可以先去<a href="../">首页</a>看看其他板块～</p>
</div>

本周主要是图论相关题目，整理中。