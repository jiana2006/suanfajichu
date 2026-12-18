# 第二周 · 图论

这一周主要是图论。

<h2>最短路径问题：</h2>

1.<h3>Dijkstra算法</h3>

Dijkstra算法是一种贪心算法，用于求解单源最短路径问题。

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




2.<h3>Prim算法</h3>
Prim算法是一种贪心算法，用于求解最小生成树问题。

Prim算法的思路是：每次

每次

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