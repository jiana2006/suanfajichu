# 第二周 · 图论

这一周主要是图论。

## 最短路径问题

### 算法概览

- **Dijkstra 算法**：每次从当前未访问的节点中选择距离起点最近的节点，将其加入到已访问节点集合中。
    - 时间复杂度：朴素版 `O(n²)`，堆优化 `O(m log n)`
    - 使用前提：图中没有负权边
    - 朴素版本 `O(n²)`：适合稠密图
    - 堆优化 `O(m log n)`：适合稀疏图
- **Bellman-Ford 算法**：有负权边时使用；重复 `n-1` 次，每次更新所有边的最短路径。时间复杂度 `O(nm)`，空间复杂度 `O(n)`。
- **SPFA 算法**：时间复杂度 `O(nm)`，空间复杂度 `O(n)`。
- **Floyd 算法**：多源汇最短路径问题，`O(n³)`。

### 1. Dijkstra 算法

Dijkstra 算法是一种贪心算法，用于求解单源最短路径问题。

*单源最短路 · 贪心 · 堆优化 · 与 Prim / Bellman-Ford 的对比*

![图论图片](assets/gif/图论.jpg)

#### 1. 问题定义:单源最短路

**输入**:一张带权图 `G = (V, E)`,**边权非负**,一个源点 `s`。

**输出**:从 `s` 到**每个顶点** `v` 的最短路径长度 `dist[v]`。

Dijkstra 解决的是:**单源、非负边权、最短路**。

!!! danger
    **❌ 不适用场景:**有负权边的图。原因见第 6 节。

#### 2. 核心思想:贪心 + 最短路的"单调性"

Dijkstra 的本质是**维护两个集合**:

- `S`:**已经确定最短路径**的顶点集合
- `V \ S`:还没确定最短路的顶点

每一轮,从 `V \ S` 里挑一个 `dist[u]` **最小**的 `u`,把它加入 `S`,然后**用 u 去松弛它的所有邻居**:

```text
for each 边 (u, v, w):
    if dist[v] > dist[u] + w:
        dist[v] = dist[u] + w
```

重复 `n` 轮,所有点的最短路就确定了。

!!! note
    **为什么贪心是对的?** 因为**边权非负**。设当前 `dist[u]` 是 `V \ S` 里最小的,那么 `u` 的最短路已经确定——任何经过 `V \ S` 中其他点的路径都会更长(因为还没走的边权 ≥ 0,加上去只会更大)。这一步的"单调性"就是 Dijkstra 成立的根本。

#### 3. 算法流程

```text
1. 初始化:dist[s] = 0,其余 dist[v] = INF,pre[] 全部 = -1
2. 重复 n 次:
   a. 在未确定的顶点中,找 dist[u] 最小的 u
   b. 若 dist[u] == INF,说明剩余点均不可达,退出
   c. 标记 u 已确定(vis[u] = 1)
   d. 对 u 的每个邻居 v:
        如果 dist[v] > dist[u] + w(u,v):
            dist[v] = dist[u] + w(u,v)
            pre[v] = u
3. 结束,dist[v] 就是 s 到 v 的最短距离
```

其中 `dist[v]` 的含义是:**当前已知的从 s 到 v 的最短距离上界**。

#### 4. 手动模拟

图(5 个顶点,6 条无向边):

```text
1 -2- 2      1 -1- 4
2 -4- 3      4 -3- 3
2 -5- 5      3 -1- 5
```

**从 `s = 1` 出发**,初始 `dist = [0, ∞, ∞, ∞, ∞]`:

| 轮次 | S | dist | 选中的 u | 松弛结果 |
| --- | --- | --- | --- | --- |
| 0 | {} | d[1]=0, 其余 ∞ | **1**(d=0) | d[2]=2, d[4]=1 |
| 1 | {1} | d[2]=2, d[4]=1 | **4**(d=1) | d[3]=min(∞, 1+3)=4 |
| 2 | {1,4} | d[2]=2, d[3]=4 | **2**(d=2) | d[3]=min(4, 2+4)=4, d[5]=2+5=7 |
| 3 | {1,4,2} | d[3]=4, d[5]=7 | **3**(d=4) | d[5]=min(7, 4+1)=5 |
| 4 | {1,4,2,3} | d[5]=5 | **5**(d=5) | 无(所有邻居已确定) |

**最终结果**:

```text
dist[1] = 0
dist[2] = 2   (路径 1 → 2)
dist[4] = 1   (路径 1 → 4)
dist[3] = 4   (路径 1 → 4 → 3)
dist[5] = 5   (路径 1 → 4 → 3 → 5)
```

!!! note
    注意第 2 轮:选 `2` 而不是 `3`,因为 `d[2]=2 < d[3]=4`。 第 3 轮 `d[5]` 从 7 被 `3` 松弛到 5,这就是"后到的路径也能更新"。

#### 5. 正确性证明(归纳 + 反证)

**定理**:每轮选中的 `u`,`dist[u]` 就是 `s` 到 `u` 的最短距离。

**证明(数学归纳法)**:

- **基础**:第一轮选 `s`,`dist[s] = 0` 显然正确。
- **归纳假设**:前 `k` 轮选中的点,`dist[]` 都是正确的最短路。
- **归纳步骤**:第 `k+1` 轮选中 `u`。假设存在更短路径 `P` 到 `u`,设 `P` 上第一个不在 `S` 中的点为 `x`,`x` 的前驱为 `y`(`y ∈ S`)。那么:

    `dist[x] ≤ dist[y] + w(y, x) ≤ 长度(P 到 x) ≤ 长度(P)`

    又因为 `u` 是 `V \ S` 中 `dist` 最小的,`dist[u] ≤ dist[x] ≤ 长度(P)`,与"P 更短"矛盾。

**所以 `dist[u]` 就是最短距离。** ∎

证的关键用到了 `w(y,x) ≥ 0`——保证 `dist[x]` 不会因为走一段负权边而变小。

#### 6. 为什么不能有负权边

Dijkstra 的核心假设是:**一旦 `u` 出队,它的最短路就永久确定,不会再被更短的路径覆盖**。这个假设在负权边下会崩溃。

##### 反例

```text
顶点:1, 2, 3
边:
  1 → 2  权 2
  1 → 3  权 3
  2 → 3  权 -2   ← 负权边
```

从 `1` 出发:

1. 第 1 轮选 `1`,松弛:`d[2]=2, d[3]=3`
2. 第 2 轮选 `2`(`d=2`),松弛:`d[3] = min(3, 2 + (-2)) = 0`
3. 第 3 轮选 `3`(`d=0`) ✅ 这个碰巧对

换个顺序:

1. 第 1 轮选 `1`,`d[2]=2, d[3]=3`
2. 第 2 轮选 `3`?不行,`d[2]=2 < d[3]=3`,所以还是选 `2`。

换一条路径结构:

```text
1 → 3  权 1      (直接到 3 很近)
1 → 2  权 10
2 → 3  权 -9
```

从 `1` 出发,`d[3] = 1`,`d[2] = 10`。**第 2 轮先选 3**(`d=1 < 10`),`3` 出队并标记"已确定"。

然后第 3 轮选 2,松弛时想更新 `3`:`d[3] = 10 + (-9) = 1`,**和之前一样**,没变。

再构造个更明显的:

```text
1 → 3  权 5
1 → 2  权 10
2 → 3  权 -20
```

1. 第 1 轮:`d[3]=5, d[2]=10`
2. 第 2 轮:选 `3`(`d=5 < 10`),**3 出队,标记确定**
3. 第 3 轮:选 `2`,松弛 `3` 得 `10 + (-20) = -10`,**但 3 已经被"确定"了,不再更新**

结果 `d[3] = 5`,**但真正的最短路是 `1 → 2 → 3`,长 -10**。

!!! danger
    **总结:**负权边下,"先确定的点"可能后面会被更短的路径推翻,贪心不成立。此时要用 **Bellman-Ford**、**SPFA** 或 **Floyd**。

#### 7. 两种实现

##### 7.1 朴素版 O(n²)

每轮线性扫描找最小 `dist`,适合稠密图 `n ≤ 500`。

```cpp
ll dijkstra(int n, int s, ll g[][N]) {
    vector<ll> dist(n+1, INF);
    vector<int> vis(n+1, 0);
    dist[s] = 0;

    for (int iter = 1; iter <= n; iter++) {
        int u = -1;
        for (int i = 1; i <= n; i++)
            if (!vis[i] && (u == -1 || dist[i] < dist[u]))
                u = i;
        if (dist[u] == INF) break;
        vis[u] = 1;

        for (int v = 1; v <= n; v++)
            if (!vis[v] && dist[u] + g[u][v] < dist[v])
                dist[v] = dist[u] + g[u][v];
    }
    return dist;
}
```

##### 7.2 堆优化版 O((n + m) log n)【竞赛标准】

用 `priority_queue` 维护"按 dist 排序",适合 `n, m ≤ 1e5`。

```cpp
#include<bits/stdc++.h>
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
    priority_queue<pair<ll,int>,
                   vector<pair<ll,int>>,
                   greater<>> pq;
    dist[s] = 0;
    pre[s] = 0;
    pq.push({0, s});

    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;     // 过期节点,跳过

        for (int i = h[u]; i != -1; i = nxt[i]) {
            int v = to[i], w = val[i];
            if (dist[v] > d + w) {
                dist[v] = d + w;
                pre[v] = u;
                pq.push({dist[v], v});
            }
        }
    }
}
```

!!! tip
    **关键细节:** `if (d > dist[u]) continue;` 这行必须有,否则一个节点可能被多次处理(堆里 push 了多个版本的 `u`),虽然结果对但性能差。

#### 8. 记录并输出最短路径

在松弛时加一行 `pre[v] = u`,回溯即可得到路径:

```cpp
// 在 dijkstra 里的松弛部分加:
if (dist[v] > d + w) {
    dist[v] = d + w;
    pre[v] = u;              // ★ 记录前驱
    pq.push({dist[v], v});
}

// 输出从 s 到 t 的路径
vector<int> path;
for (int x = t; x != 0; x = pre[x]) {
    path.push_back(x);
}
reverse(path.begin(), path.end());

for (int i = 0; i < path.size(); i++) {
    cout << path[i];
    if (i + 1 < (int)path.size()) cout << " ";
}
cout << endl;

// 若 dist[t] == INF,说明不可达
if (dist[t] == INF) cout << -1 << endl;
```

!!! note
    **为什么回溯能停?** `pre[s] = 0` 作为哨兵,`0` 是顶点编号里不用的,循环到 `0` 自动停。

#### 9. 复杂度分析

| 实现 | 时间复杂度 | 空间复杂度 | 适用 |
| --- | --- | --- | --- |
| 朴素 O(n²) | O(n²) | O(n²)(邻接矩阵) | 稠密图 n ≤ 500 |
| 堆优化(二叉堆) | O((n + m) log n) | O(n + m) | 稀疏图 m ≤ 1e5 |
| 堆优化(斐波那契堆) | O(m + n log n) | O(n + m) | 理论最优,竞赛少用 |

!!! tip
    **实际选择:** `n, m ≤ 1e5` → 堆优化; `n ≤ 500, m ≈ n²` → 朴素; `边权为 0/1` → 用 **0-1 BFS**,复杂度降到 `O(n + m)`。

#### 10. 与其他算法对比

| 算法 | 问题 | 负权边 | 复杂度 | 适用 |
| --- | --- | --- | --- | --- |
| **Dijkstra** | 单源最短路 | ❌ | O((n+m)log n) | 非负权,稀疏图 |
| **Bellman-Ford** | 单源最短路 | ✅ | O(n·m) | 负权边,可判负环 |
| **SPFA** | 单源最短路 | ✅ | 期望 O(m),最坏 O(n·m) | 负权边,竞赛慎用 |
| **Floyd** | 全源最短路 | ✅ | O(n³) | n ≤ 500,小图 |
| **0-1 BFS** | 单源最短路 | ❌ | O(n + m) | 边权仅 0/1 |
| **Prim** | 最小生成树 | — | O((n+m)log n) | MST,稠密图 |

##### Dijkstra vs Prim:一句代码的差别

两个算法骨架几乎一模一样,**只有松弛这一行不同**:

```text
// Dijkstra:累加路径长度
dist[v] = min(dist[v], d + w);

// Prim:只取边权
dist[v] = min(dist[v], w);
```

!!! note
    **一句话记住:** **Dijkstra 看的是"到起点的距离",Prim 看的是"到集合的距离"。**

#### 11. 常见陷阱

!!! warning
    **1. `dist` 和 `d + w` 用 `int` 会溢出**  
     `n × wi ≤ 1e5 × 1e6 = 1e11`,远超 `int` 的 2.1e9。 `dist`、`d`、优先队列 `pair` 第一项都必须是 `long long`, `INF` 用 `0x3f3f3f3f3f3f3f3fLL`。

!!! warning
    **2. 忘记处理"过期节点"**  
     堆里可能有多个 `u` 的旧版本,`if (d > dist[u]) continue;` 必须有。 不加不影响结果,但会让算法变慢。

!!! warning
    **3. 不连通判断**  
     不可达时 `dist[t] == INF`,要输出 `-1`(或题目指定的值)。 不要直接输出 `dist[t]`,会得到 `INF`。

!!! warning
    **4. 重边、自环**  
     重边:堆优化里 `dist[v] > d + w` 会取较小的边,天然处理。  
     自环:`u → u` 的边在松弛时 `d + w > d`,不会更新。

!!! warning
    **5. `vis` 标记的时机**  
     堆优化里**不要**用 `vis` 判重(过期节点跳过就够了)。 如果非要用,必须在**出队时**标记,不能在松弛时标记。

!!! warning
    **6. 多组数据要清空**  
     `memset(h, -1, sizeof h)` 只清了 `head`。 `dist` 用 `fill(dist, dist + n + 1, INF)` 清(不是 `memset`,因为 `long long` 的 `INF` 不能用字节填充)。

!!! warning
    **7. `M = N * 2` 在 `m = 1e5` 无向图刚好够**  
     但若还要加反向边(网络流),`M` 要再翻倍。安全起见开 `M = N * 4`。

!!! warning
    **8. 多源最短路**  
     建一个虚源 `0`,连到每个源点权为 `0`,再跑一遍 Dijkstra。 初始化时所有源点 `dist = 0` 一起入队也行。

#### 12. 总结:一句话记住 Dijkstra

!!! tip
    **"每次把离源点最近的点拉进来,用它去更新邻居,直到所有点处理完。"**

- 靠**非负边权**保证贪心正确
- 堆优化 `O((n+m)log n)` 是竞赛标准版
- 和 Prim 只差在松弛时用 `d + w` 还是 `w`
- 和 Bellman-Ford 只差在"是否允许负权边"
- 记得:`long long`、过期节点跳过、不可达判 `INF`、多组数据清数组

#### Dijkstra 代码模板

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

### 2. Bellman-Ford 算法

*单源最短路 · 负权边 · 负环检测 · 与 Dijkstra / SPFA 的对比*

#### 1. 问题定义:带负权边的单源最短路

**输入**:一张带权图 `G = (V, E)`,**边权可正可负**,一个源点 `s`。

**输出**:

- 从 `s` 到每个顶点 `v` 的最短路径长度 `dist[v]`(若可达)
- 若图中**存在从 s 可达的负环**,则最短路径无意义,需报告"存在负环"

!!! danger
    **⚠️ 与 Dijkstra 的根本区别:** Dijkstra 只能处理**非负边权**,Bellman-Ford **允许负权边**,并能**检测负环**。代价是复杂度更高:`O(n·m)` vs `O((n+m)log n)`。

#### 2. 核心思想:反复松弛 `n - 1` 轮

Bellman-Ford 的核心操作叫**松弛(relax)**:

```text
for each 边 (u, v, w):
    if dist[u] + w < dist[v]:
        dist[v] = dist[u] + w
```

意思是:"如果经过 `u` 再到 `v` 更近,就更新 `v`"。

##### 关键洞察

一条最短路径最多经过 **`n - 1` 条边**(没有重复顶点)。

所以,只要做 **`n - 1` 轮**松弛,每一轮保证至少多确定一条边的长度:

- 第 1 轮:确定所有"**走 1 条边**能到"的最短路
- 第 2 轮:确定所有"**走 2 条边**能到"的最短路
- ...
- 第 `n-1` 轮:确定所有"走 `n-1` 条边"能到的最短路

再做第 `n` 轮,如果还能松弛,说明**存在负环**——因为最短路径不会需要走 `n` 条边。

!!! note
    **一句话记住:** "松弛 n-1 轮保证正确;再试一轮还能更新 = 负环。"

#### 3. 算法流程

```text
1. 初始化:dist[s] = 0,其余 dist[v] = INF,pre[] = -1
2. 重复 n-1 轮:
   for 每条边 (u, v, w):
       if dist[u] != INF && dist[v] > dist[u] + w:
           dist[v] = dist[u] + w
           pre[v] = u
   (若某轮完全没更新,可提前 break)
3. 负环检测:再做一轮
   for 每条边 (u, v, w):
       if dist[u] != INF && dist[v] > dist[u] + w:
           return "存在负环"
4. 输出 dist[] 和路径
```

算法本身就是**枚举所有边**,不管图的形状,边可以存在任意数据结构里——通常用**边的列表**,而不是邻接表。

#### 4. 手动模拟

图(5 个顶点,6 条边,含负权):

```text
1 → 2  权 3
1 → 3  权 5
2 → 3  权 -2
3 → 4  权 4
2 → 4  权 7
3 → 5  权 1
```

**从 `s = 1` 出发**,初始 `dist = [0, ∞, ∞, ∞, ∞]`:

##### 第 1 轮(遍历所有边一次)

| 处理的边 | dist | 是否更新 |
| --- | --- | --- |
| 1→2 (3) | d[2]=3 | ✓ |
| 1→3 (5) | d[3]=5 | ✓ |
| 2→3 (-2) | d[3]=min(5, 3-2)=1 | ✓ |
| 3→4 (4) | d[4]=1+4=5 | ✓ |
| 2→4 (7) | d[4]=min(5, 3+7)=5 | ✗ |
| 3→5 (1) | d[5]=1+1=2 | ✓ |

轮 1 结束:`dist = [0, 3, 1, 5, 2]`

##### 第 2 轮

| 处理的边 | dist | 是否更新 |
| --- | --- | --- |
| 1→2 (3) | d[2]=3 | ✗ |
| 1→3 (5) | d[3]=1 | ✗ |
| 2→3 (-2) | d[3]=1 | ✗ |
| 3→4 (4) | d[4]=1+4=5 | ✗ |
| 2→4 (7) | d[4]=3+7=10 | ✗ |
| 3→5 (1) | d[5]=1+1=2 | ✗ |

轮 2 **没有更新**,可提前结束。

**最终结果**:

```text
dist[1] = 0
dist[2] = 3   (1 → 2)
dist[3] = 1   (1 → 2 → 3)
dist[4] = 5   (1 → 2 → 3 → 4)
dist[5] = 2   (1 → 2 → 3 → 5)
```

!!! note
    **为什么第 1 轮就收敛了?** 因为边的处理顺序碰巧"顺"了: `1→2` 先于 `2→3`,`2→3` 先于 `3→4`。 最坏情况(边序完全逆着最短路径的顺序)才需要 `n-1` 轮。

#### 5. 为什么能处理负权边

Dijkstra 挂掉的原因:一旦点出队就"确定",不再允许被推翻。**Bellman-Ford 没有这个假设**。

看一个 Dijkstra 会挂的例子:

```text
1 → 3  权 5
1 → 2  权 10
2 → 3  权 -20
```

**Bellman-Ford** 从 1 出发:

- 第 1 轮:`d[3]=5, d[2]=10`(顺序好)
- 第 2 轮:`2→3 (-20)` 让 `d[3] = 10 - 20 = -10` ✅

只要**还能松弛就继续**,负权边的"更短路径"不会被错过。

!!! note
    **本质区别:**Dijkstra 每轮"锁定"一个点;Bellman-Ford 每轮"重新检查所有边",直到收敛。 这正是它能处理负权、也能检测负环的原因。

#### 6. 正确性证明

**定理**:经过 `n-1` 轮松弛后,`dist[v]` 就是从 `s` 到 `v` 的最短距离。

**证明(数学归纳法)**:

设 `d_k[v]` 表示第 `k` 轮结束后的 `dist[v]`,`δ[v]` 表示真正的最短距离。

**归纳命题**:`d_k[v] ≤ δ[v]` 对所有 `k` 成立,且 `d_k[v]` 至多是"`s` 到 `v` 经过 `≤ k` 条边的最短路"。

- **基础(k=0)**:`d_0[s]=0, 其余 ∞`,显然成立。
- **归纳步骤**:假设第 `k` 轮结束满足命题。设 `v` 经过 `k+1` 条边的最短路是 `s → ... → u → v`,其中 `u` 是 `v` 的前驱,`s→u` 用 `k` 条边。 第 `k+1` 轮处理边 `(u, v, w)` 时:`dist[u] ≤ δ_k[u]`,所以 `dist[v] ≤ dist[u] + w ≤ δ_k[u] + w = δ_{k+1}[v]`。
- **终止**:`v` 的最短路最多 `n-1` 条边(简单路径),所以 `d_{n-1}[v] = δ[v]`。

**同时 `d_k[v] ≥ δ[v]`**(因为每次更新都是一条实际路径的长度,不可能小于最短距离)。两边合起来 `d_{n-1}[v] = δ[v]`。∎

#### 7. 负环检测

**负环**:边权和为负的环路,例如 `2 → 3 (-5), 3 → 2 (-5)`,总和 -10。

如果从 `s` 可达某个负环,那么可以无限次绕负环,`dist` 会**一直变小、永远不收敛**——最短路径不存在(可视为 -∞)。

##### 检测方法

做完 `n-1` 轮后再遍历所有边一次:

```text
bool hasNegativeCycle = false;
for each 边 (u, v, w):
    if dist[u] != INF && dist[v] > dist[u] + w:
        hasNegativeCycle = true;
        break;
```

为什么?因为 `n-1` 轮后,所有**简单路径**已经算完。再能松弛说明存在**需要 n 条边**的"最短路",而任何合法的简单路径最多 `n-1` 条边——只能是绕了负环。

!!! warning
    **⚠️ 注意:** 判断"可达"是指**从 s 可达**。如果 `dist[u] == INF`(`u` 不可达),那条边不能用于检测负环,必须跳过。  
     如果要检测**全图任意**负环(包括不可达的),初始化时把所有点 `dist = 0`,再跑一轮检测。

##### 例子

```text
1 → 2 (1)
2 → 3 (2)
3 → 2 (-5)   ← 2 → 3 → 2 总和 -3,负环

n = 3,跑 n-1 = 2 轮:
第 1 轮: d[2]=1, d[3]=3
第 2 轮: 3→2 松弛, d[2] = 3 - 5 = -2
再检测一轮: 2→3 松弛, d[3] = -2 + 2 = 0  ← 还能更新 ⇒ 负环!
```

#### 8. 完整代码(竞赛模板)

用**边列表**存储(不依赖邻接表,因为 Bellman-Ford 就是枚举所有边):

```cpp
#include<bits/stdc++.h>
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

    for (int i = 1; i < n; i++) {          // n-1 轮
        bool upd = false;
        for (int j = 1; j <= m; j++) {
            int u = e[j].u, v = e[j].v;
            ll w = e[j].w;
            if (dist[u] != INF && dist[v] > dist[u] + w) {
                dist[v] = dist[u] + w;
                pre[v] = u;
                upd = true;
            }
        }
        if (!upd) break;                    // 提前结束
    }

    // 负环检测
    for (int j = 1; j <= m; j++) {
        int u = e[j].u, v = e[j].v;
        ll w = e[j].w;
        if (dist[u] != INF && dist[v] > dist[u] + w)
            return false;                   // 存在负环
    }
    return true;
}

int main() {
    ios::sync_with_stdio(0);
    cin.tie(0);
    cin >> n >> m >> s;

    for (int i = 1; i <= m; i++) {
        cin >> e[i].u >> e[i].v >> e[i].w;
        // 无向图:双向建边
        // e[++m] = {v, u, w};
    }

    if (!bellman_ford(s)) {
        cout << "存在负环" << endl;
        return 0;
    }

    for (int i = 1; i <= n; i++) {
        if (dist[i] == INF) cout << "不可达 ";
        else cout << dist[i] << " ";
    }
    cout << endl;

    // 若要输出 s 到某点 t 的路径,从 pre 回溯即可
    return 0;
}
```

!!! tip
    **为什么用边列表?** Bellman-Ford 每轮就是"遍历所有边做一次松弛",不管边的结构。用**边列表**最简单, 而且方便**打乱顺序**测最坏情况。

#### 9. 复杂度与优化

| 项 | 复杂度 |
| --- | --- |
| 时间复杂度 | `O(n · m)` |
| 空间复杂度 | `O(n + m)`(边列表 + dist) |
| 负环检测 | 额外一轮 `O(m)` |

!!! warning
    **性能警告:** `n = 1e5, m = 1e5` 时 `n·m = 1e10`,必然 TLE。 实际能用 Bellman-Ford 的场景是 **n·m ≤ 1e8 左右**(例如 n ≤ 1000, m ≤ 1e5)。 数据更大时改用 **SPFA**(Bellman-Ford 的队列优化,期望 `O(m)`)。

##### 优化 1:提前退出

某一轮完全没更新,说明已经收敛,直接 `break`。对于好图能大幅省时。

##### 优化 2:SPFA(Bellman-Ford 的队列优化)

观察:只有**被松弛成功的点**的邻居才可能被再松弛。于是用**队列**只存"刚被松弛过"的点:

```cpp
void spfa(int s) {
    fill(dist, dist + n + 1, INF);
    queue<int> q;
    int inq[N] = {0};        // 是否在队中
    int cntIn[N] = {0};      // 入队次数,判负环

    dist[s] = 0;
    q.push(s); inq[s] = 1;

    while (!q.empty()) {
        int u = q.front(); q.pop(); inq[u] = 0;
        for (每条边 u→v, 权 w) {
            if (dist[v] > dist[u] + w) {
                dist[v] = dist[u] + w;
                pre[v] = u;
                if (!inq[v]) {
                    q.push(v); inq[v] = 1;
                    if (++cntIn[v] >= n) { /* 负环 */ }
                }
            }
        }
    }
}
```

**期望 `O(m)`**,最坏 `O(n·m)`。竞赛中有"卡 SPFA"的构造数据,能用 Dijkstra 就别用 SPFA。

!!! note
    **判断用哪个:**

    - 边权非负 → **Dijkstra**(稳妥)
    - 边权含负、无环、图小 → **Bellman-Ford**(确定 `O(n·m)`,不被卡)
    - 边权含负、图大 → **SPFA**(赌数据不刁)
    - 要判负环 → **Bellman-Ford 或 SPFA**

#### 10. 与其他算法对比

| 算法 | 问题 | 负权边 | 负环 | 复杂度 | 适用 |
| --- | --- | --- | --- | --- | --- |
| **Dijkstra** | 单源最短路 | ❌ | ❌ | O((n+m)log n) | 非负权,大图 |
| **Bellman-Ford** | 单源最短路 | ✅ | ✅ | O(n·m) | 负权,小图 |
| **SPFA** | 单源最短路 | ✅ | ✅ | 期望 O(m),最坏 O(n·m) | 负权,慎用 |
| **Floyd** | 全源最短路 | ✅ | ✅ | O(n³) | 小图,全源 |
| **0-1 BFS** | 单源最短路 | ❌ | ❌ | O(n + m) | 边权 0/1 |

##### Bellman-Ford vs Dijkstra:一句话

!!! note
    **Dijkstra 是"挑最小的出队"**,只能用于**非负权**; **Bellman-Ford 是"反复扫所有边"**,**负权也行**,但慢一个量级。

#### 11. 常见陷阱

!!! warning
    **1. 忘记检查 `dist[u] != INF`**  
     如果 `dist[u]` 是 `INF`(不可达),加上一个负权边会变成"`INF - 某个数`",反而变成一个很小的正数,导致错误更新。 **必须**先判 `dist[u] != INF`。

!!! warning
    **2. `int` 溢出**  
     `dist`、`d + w` 全部用 `long long`, `INF` 用 `0x3f3f3f3f3f3f3f3fLL`。 原因同 Dijkstra:`n × |w| ≤ 1e5 × 1e6 = 1e11`,远超 `int`。

!!! warning
    **3. 边数 / 轮数搞混**  
     轮数 = **`n - 1`**,不是 `m`,不是 `n`。 负环检测 = 再跑**一轮**(第 `n` 轮)。

!!! warning
    **4. 无向图的边要加两次**  
     `u → v` 和 `v → u` 是**两条独立边**,权重相同。 如果漏了,单向跑出结果不对。

!!! warning
    **5. 判负环必须"从 s 可达"**  
     不可达的负环对 `s` 没影响,`dist[u] == INF` 的边检测时要跳过。 如果题目要判**全图负环**,初始化所有 `dist[i] = 0`,再跑一轮检测。

!!! warning
    **6. 负权边、负环的组合陷阱**  
     有负环时,`pre[]` 可能形成环。如果要**输出路径**,一定要先做负环检测,确认无负环后再回溯。

!!! warning
    **7. 多组数据要重置**  
     `dist` 用 `fill(dist, dist + n + 1, INF)`, `pre` 用 `fill(pre, pre + n + 1, -1)`。 别用 `memset(dist, 0x3f, ...)`——虽然能凑合 `int`,对 `long long` 的 `INF` 不一定对。

#### 12. 总结:一句话记住 Bellman-Ford

!!! tip
    **"反复松弛 n-1 轮,能处理负权;再扫一轮还能更新 = 有负环。"**

- **核心操作**:每轮遍历所有边,做一次松弛
- **轮数**:`n - 1`(简单路径最多 `n-1` 条边)
- **负环检测**:再做一轮,还能更新即存在
- **复杂度**:`O(n·m)`,比 Dijkstra 慢
- **优化**:无更新可提前退出;队列优化版叫 SPFA
- **记住**:`long long`、判 `dist[u] != INF`、无向图加两次边

### 3. SPFA 算法

*Bellman-Ford 的队列优化 · 负权最短路 · 负环检测 · 为什么会被卡*

#### 1. SPFA 是什么

**SPFA** = Shortest Path Faster Algorithm,中文"最短路径快速算法"。

它不是新算法,而是 **Bellman-Ford 的队列优化版本**:

- Bellman-Ford:每轮**无脑遍历所有边**,`n-1` 轮,`O(n·m)`
- SPFA:只把**真正被松弛成功过的点**放进队列,处理它们的邻居

**期望复杂度 `O(m)`**,和 Bellman-Ford 一样能处理负权边和负环检测。

!!! warning
    **⚠️ 竞赛警告:** SPFA 最坏情况仍可能退化到 `O(n·m)`,有专门的"卡 SPFA"构造数据(菊花图、网格图等)。 **能用 Dijkstra 就别用 SPFA**——除非边权含负、图小,或者题目就是考 SPFA。

#### 2. 核心思想:队列优化

Bellman-Ford 每一轮要扫**所有**边,但大部分边其实"不会再更新"了。

观察:

- 只有**刚被松弛成功的点** `u`,它的邻居才可能被更新
- 换句话说:**没变的点,扫它邻居是浪费**

SPFA 就是:

1. 把源点 `s` 放进**队列**
2. 每次取队头 `u`,尝试松弛所有出边 `u → v`
3. 如果 `v` 更新成功且 `v` 不在队中,把 `v` 入队
4. 重复直到队列空

!!! note
    **关键理解:** Bellman-Ford 是"**按轮扫所有边**",SPFA 是"**按需只扫必要的点**"。 两者本质相同,SPFA 只是少做了无用功。

#### 3. 算法流程

```text
1. 初始化:dist[s] = 0,其余 dist[v] = INF,pre[] = -1
2. 把 s 入队,inq[s] = 1(在队标记)
3. while 队列非空:
     a. 取队头 u,出队,inq[u] = 0
     b. for u 的每条出边 (u, v, w):
           if dist[v] > dist[u] + w:
               dist[v] = dist[u] + w
               pre[v] = u
               if !inq[v]:
                   v 入队,inq[v] = 1
                   cntIn[v]++       // 入队次数,用于判负环
                   if cntIn[v] >= n:
                       return "存在负环"
4. 队列空,dist[] 就是最短距离
```

关键变量:

- `inq[u]`:**是否在队中**(不是"是否访问过"!)
- `cntIn[v]`:**点 v 入队了几次**,用来判负环
- `pre[v]`:**最短路上的前驱**,用于回溯路径

!!! danger
    **⚠️ `vis / inq` 易混:** SPFA 里这个标记含义是"**是否还在队列里**",出队就要清 `0`。 它**不是**"访问过就不再用"的 DFS 型 `vis`——点可以被**多次**入队。

#### 4. 手动模拟

图(5 个顶点,6 条边,含负权):

```text
1 → 2  权 3
1 → 3  权 5
2 → 3  权 -2
3 → 4  权 4
2 → 4  权 7
3 → 5  权 1
```

**从 `s = 1` 出发**,初始 `dist = [0, ∞, ∞, ∞, ∞]`,队列 `[1]`:

| 步 | 队头 u | 操作 | dist | 队列 |
| --- | --- | --- | --- | --- |
| 0 | — | 初始化 | d[1]=0 | [1] |
| 1 | **1** | 松弛 1→2、1→3 | d[2]=3, d[3]=5 | [2, 3] |
| 2 | **2** | 松弛 2→3(3-2=1 < 5)、2→4(3+7=10) | d[3]=1, d[4]=10 | [3, 4, 3] |
| 3 | **3** | 松弛 3→4(1+4=5 < 10)、3→5(1+1=2) | d[4]=5, d[5]=2 | [4, 3, 4, 5] |
| 4 | **4** | 4 无出边 | 不变 | [3, 4, 5] |
| 5 | **3** | 3→4(1+4=5 已最)，3→5 已最 | 不变 | [4, 5] |
| 6 | **4** | 无出边 | 不变 | [5] |
| 7 | **5** | 无出边 | 不变 | [] 空,结束 |

**最终结果**:

```text
dist[1] = 0
dist[2] = 3   (1 → 2)
dist[3] = 1   (1 → 2 → 3)
dist[4] = 5   (1 → 2 → 3 → 4)
dist[5] = 2   (1 → 2 → 3 → 5)
```

!!! note
    **注意第 3 步:**队列里出现了 `[3, 4, 3]`——`3` 被 `2` 松弛后又进队一次。 这正是 SPFA 的特点:**点可多次入队**,每次入队都要重新扫邻居。 `inq[3]` 在队里是 1,但 `3` 出队后变成 0,所以下次能再进队。

#### 5. 正确性

SPFA 和 Bellman-Ford 本质相同,**只是实现了调度优化**。两者做的是同一件事:

> 反复"松弛"每一条可能更新的边,直到不存在任何可松弛的边。

**关键事实**:

1. 每次松弛 `dist[v] = dist[u] + w` 都对应**一条真实路径**,因此 `dist[v] ≥ δ[v]`(最短距离的下界)
2. 只要还存在"能松弛的边",队列就不会空(因为那条边的前驱 `u` 一定在队中或即将被处理)
3. 队列空意味着"所有边都不能松弛"→ 满足最短路的**最优性条件**(三角不等式)

**结论**:SPFA 正常结束时,`dist[v] = δ[v]` 对所有可达点成立。

!!! tip
    **一句话证明思路:** SPFA 结束时"没有边能再松弛",这恰好是"所有 dist 都等于最短距离"的等价条件。

#### 6. 负环检测

**负环**:边权和为负的环。存在时绕它一圈 `dist` 就越小,算法**永不结束**。

##### 检测方法:记录入队次数

一个点每次入队,就意味着它在某条最短路径上的"边数"又增加了一点。如果**入队超过 `n` 次**,那它的最短路必定经过 `≥ n` 条边——简单路径最多 `n-1` 条边,所以必然是负环。

```cpp
int cntIn[N] = {0};       // 初始化全 0

// 入队时
q.push(v); inq[v] = 1;
cntIn[v]++;
if (cntIn[v] >= n) {
    return "存在负环";
}
```

##### 另一种检测方法:记录最短路边数

用 `len[v]` 表示"`dist[v]` 对应路径的边数":

```cpp
if (dist[v] > dist[u] + w) {
    dist[v] = dist[u] + w;
    len[v] = len[u] + 1;
    if (len[v] >= n) return "存在负环";
}
```

只要 `len[v] ≥ n`,说明出现了环。理论上和入队次数法等价,但**实践上入队次数法更稳**。

!!! warning
    **⚠️ 注意可达性:** 只有从 `s` **可达**的负环才会导致 `dist` 无限变小。 如果题目要检测**全图负环**(包括不可达部分),初始化时把所有点 `dist = 0` 一起入队,再跑 SPFA。

#### 7. 完整代码(竞赛模板)

用**链式前向星**建图(和前面几页风格一致):

```cpp
#include<bits/stdc++.h>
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

    queue<int> q;
    dist[s] = 0;
    q.push(s);
    inq[s] = 1;
    cntIn[s] = 1;

    while (!q.empty()) {
        int u = q.front(); q.pop();
        inq[u] = 0;

        for (int i = h[u]; i != -1; i = nxt[i]) {
            int v = to[i], w = val[i];
            if (dist[v] > dist[u] + w) {
                dist[v] = dist[u] + w;
                pre[v] = u;
                if (!inq[v]) {
                    q.push(v);
                    inq[v] = 1;
                    if (++cntIn[v] >= n) return false;   // 负环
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
    cin >> n >> m >> s;

    for (int i = 0; i < m; i++) {
        int a, b, c;
        cin >> a >> b >> c;
        add(a, b, c);
        add(b, a, c);        // 无向图加两次,有向图删这行
    }

    if (!spfa(s)) {
        cout << "存在负环" << endl;
        return 0;
    }

    for (int i = 1; i <= n; i++) {
        if (dist[i] == INF) cout << "不可达 ";
        else cout << dist[i] << " ";
    }
    cout << endl;

    // 若要输出某条路径
    // int t = n;
    // vector<int> path;
    // for (int x = t; x != s; x = pre[x]) path.push_back(x);
    // path.push_back(s);
    // reverse(path.begin(), path.end());
    // for (int x : path) cout << x << " ";

    return 0;
}
```

!!! tip
    **细节:** 入队次数判负环时,`cntIn[s]` 初始化为 `1`,因为 `s` 一开始就在队里。 后续其它点每次入队都 `++`,达到 `n` 视为负环。

#### 8. 复杂度与"被卡"

| 指标 | 值 |
| --- | --- |
| 期望时间复杂度 | `O(k·m)`,通常 `k` 很小(2~3) |
| 最坏时间复杂度 | `O(n·m)`(和 Bellman-Ford 一样) |
| 空间复杂度 | `O(n + m)` |

##### 为什么会被卡

SPFA 的复杂度**不是严格的 `O(m)`**,而是取决于"每个点入队几次"。如果图的构造故意让大量点**反复入队**,复杂度就退化到 `O(n·m)`。

##### 经典的"卡 SPFA"图

###### 1. 菊花图(网格)型

```text
    s
   /|\
  / | \
 1  2  3 ... n-1
  \ | /
   \|
    t
```

构造这种图,让 `s` 先快速到 `t` 的近路径,但后续边反复"按半个环更新",点会被**重新入队 O(n) 次**。

###### 2. 网格图

在 `n × m` 网格上,SPFA 从左上角跑到右下角,常见 `O(nm)` 级别的入队次数,数据轻松卡到 TLE。

!!! danger
    **结论:** 竞赛中出现"SPFA 过不了"是常态。优先选择:

    - 非负权 → **Dijkstra**
    - 负权 + 大图 → 想尽办法**转非负**(加势能、Johnson 算法)
    - 负权 + 小图(`n·m ≤ 1e8`)→ Bellman-Ford(最坏也确定)
    - 负权 + 大图 + 无负环 + 能接受赌 → SPFA + 优化

#### 9. SLF / LLL 优化

一些小技巧能稍微提速,但**不能改变最坏复杂度**,只能抗一般的数据。

##### 9.1 SLF(Small Label First)

入队时比较 `dist[v]` 和队头 `dist[q.front()]`:如果 `v` 更小,插到**队头**,否则插队尾。

```cpp
void push_slf(int v) {
    if (!q.empty() && dist[v] < dist[q.front()])
        q.push_front(v);
    else
        q.push_back(v);
}
```

用 `deque` 替代 `queue` 才能 `push_front`。

##### 9.2 LLL(Large Label Last)

出队时,如果 `dist[u]` 大于当前队中所有点的**平均值**,把它**放回队尾**重新排队:

```cpp
while (!q.empty()) {
    int u = q.front();
    if (dist[u] * (int)q.size() > sumDist) {
        q.pop_front();
        q.push_back(u);
        continue;
    }
    q.pop_front();
    // ... 正常处理 u
}
```

要维护 `sumDist`(队中所有点的 `dist` 之和,入队加、出队减)。

##### 9.3 综合版模板

```cpp
deque<int> q;
ll sumDist = 0;

auto push = [&(void)(int v){
    inq[v] = 1;
    if (!q.empty() && dist[v] < dist[q.front()]) {
        q.push_front(v);
    } else {
        q.push_back(v);
    }
    sumDist += dist[v];
};

// 出队前检查 LLL
// 处理边时若更新 dist[v],注意更新 sumDist
```

!!! warning
    **⚠️ 优化只能"提速常数"**,不能把最坏 `O(n·m)` 变成 `O(m)`。 真正恶意数据(`n = 1e5, m = 1e5` 的菊花)照样卡死。 **能用 Dijkstra 就别用 SPFA** 这句话永远成立。

#### 10. 与其他算法对比

| 算法 | 问题 | 负权 | 负环 | 复杂度 | 推荐场景 |
| --- | --- | --- | --- | --- | --- |
| **Dijkstra** | 单源最短路 | ❌ | ❌ | O((n+m)log n) | 非负权,首选 |
| **Bellman-Ford** | 单源最短路 | ✅ | ✅ | O(n·m) | 负权,小图,确定复杂度 |
| **SPFA** | 单源最短路 | ✅ | ✅ | 期望 O(m) / 最坏 O(nm) | 负权,赌数据不强 |
| **Floyd** | 全源最短路 | ✅ | ✅ | O(n³) | n ≤ 500,全源 |
| **0-1 BFS** | 单源最短路 | ❌ | ❌ | O(n + m) | 边权 0/1 |

##### SPFA vs Bellman-Ford

!!! note
    SPFA 就是 Bellman-Ford 的"聪明版":**不重复扫没用过的边**。 二者**正确性完全等价**,只是 SPFA 少做无用功。 但在恶意数据下,SPFA 会退化回 Bellman-Ford 的最坏 `O(n·m)`,甚至更糟。

##### SPFA vs Dijkstra

!!! note
    Dijkstra:**每轮锁定一个点**,只适合非负权。  
     SPFA:**不锁定任何点**,能处理负权,但可能反复更新。 **非负权时,永远优先 Dijkstra**。

#### 11. 常见陷阱

!!! warning
    **1. `inq` 不能当"访问过"用**  
     SPFA 里 `inq[u]` 表示"**是否还在队里**",出队要清 `0`。 很多同学把它当成 DFS 的 `vis`,出队不清,导致点永远不再入队,算法直接出错。

!!! warning
    **2. `dist[u] == INF` 时不能加**  
     如果 `dist[u]` 是 `INF`(不可达),`dist[u] + w` 可能溢出成负数或小数,导致错误更新。 `SPFA 里 u 既然出队了,dist[u] 必然不是 INF——但保险起见加一个 if (dist[u] == INF) continue;。
        `

!!! warning
    **3. `long long` 和 `INF`**  
     `dist`、`dist[u] + w` 全用 `long long`, `INF` 用 `0x3f3f3f3f3f3f3f3fLL`。 `n × |w| ≤ 1e5 × 1e6 = 1e11`,`int` 必溢出。

!!! warning
    **4. 负环判断的阈值**  
     `cntIn[v] >= n`(不是 `n-1`,也不是 `n+1`)。 因为简单路径最多 `n-1` 条边,入队 `n` 次说明至少 `n` 条边,必然有环。

!!! warning
    **5. `cntIn[s]` 的初始化**  
     `s` 一开始就在队里,所以 `cntIn[s] = 1`(不是 0)。 否则 `n=1` 或 `n=2` 的小图容易出错。

!!! warning
    **6. 队列空 = 结束,但负环时永不空**  
     如果数据有负环,SPFA 的 `while` 会一直跑下去。必须在**入队时判 `cntIn[v] >= n`**,及时 `return`。

!!! warning
    **7. 多组数据要清空**  
     `dist`、`pre`、`inq`、`cntIn` 都要重新初始化。 `head` 用 `memset(h, -1, sizeof h)`,其他用 `fill`。

!!! warning
    **8. 无向图 / 有向图的边数**  
     无向图每条边加两次,`M = 2 * 边数 + 10`。 有向图只加一次,但别忘更新 `m` 计数。

#### 12. 总结:一句话记住 SPFA

!!! tip
    **"把刚被更新过的点放进队列,再去更新它的邻居,反复直到队列空。"**

- **本质**:Bellman-Ford 的队列优化版
- **期望** `O(m)`,**最坏** `O(n·m)`
- **能处理负权边**,能**检测负环**(入队次数 ≥ n)
- **inq 是"在队中"标记**,不是"访问过"
- **SLF / LLL 优化**只能常数提速,改不了最坏复杂度
- **非负权 → 用 Dijkstra**;负权 + 小图 → Bellman-Ford 最稳;负权 + 大图 → 赌 SPFA 或上 Johnson
- 记得:`long long`、`cntIn[s] = 1`、`cntIn[v] >= n`、多组清数组

### 4. Floyd 算法

*全源最短路 · 动态规划 · 三重循环 · 路径还原 · 与 Dijkstra / Bellman-Ford 对比*

#### 1. 问题定义:全源最短路

**输入**:一张带权图 `G = (V, E)`(**可有负权边**,顶点数 `n`)。

**输出**:对**任意两点** `i, j`,输出从 `i` 到 `j` 的最短距离 `dist[i][j]`。

Floyd 解决的是:**全源、可负权、最短路**,一次性算完所有点对。

!!! danger
    **⚠️ 与 Dijkstra 的关键区别:** Dijkstra 是"单源"(从 1 个源点到所有点),要全源就得跑 `n` 次。  
     Floyd 是"全源"一次算完,虽然复杂度 `O(n³)`,但常数极小、代码只有 3 行。

#### 2. 核心思想:DP 状态

Floyd 的本质是**动态规划**。

设 `d[i][j]` = "从 `i` 到 `j` 的最短距离"。

定义**子问题**:

> `d_k[i][j]` = 从 `i` 到 `j`,**中间点只允许经过 {1, 2, ..., k}** 时的最短路长度。

**目标**:求 `d_n[i][j]`——中间点允许经过所有顶点 `{1, 2, ..., n}`,也就是真正的最短路。

**初始**:`d_0[i][j]` = 只用 `i → j` 这一条边(即邻接矩阵)。

!!! note
    **关键理解:** "中间点只允许经过 1..k" 意味着:`i → ... → j` 上的所有**中间**顶点都在 {1, ..., k} 里。 起点 `i` 和终点 `j` 可以不在 {1..k} 里。

#### 3. 状态转移方程

考虑"`d_k[i][j]`"怎么从 `d_{k-1}[i][j]` 得来。对于点对 `(i, j)`,中间点允许经过 `{1..k}`,但**点 k 只有两种可能**:

- **不走点 k**:那么 `d_k[i][j] = d_{k-1}[i][j]`(和上一轮一样)
- **走点 k**:那么最短路就是 `i → ... → k → ... → j`,分成两段:

    - 前段:从 `i` 到 `k`,中间点只用 `{1..k-1}`,长度 `d_{k-1}[i][k]`
    - 后段:从 `k` 到 `j`,中间点只用 `{1..k-1}`,长度 `d_{k-1}[k][j]`

    总长 = `d_{k-1}[i][k] + d_{k-1}[k][j]`

两种取 min:

```text
d_k[i][j] = min( d_{k-1}[i][j],  d_{k-1}[i][k] + d_{k-1}[k][j] )
```

**滚动数组**:因为 `d_k` 只依赖 `d_{k-1}`,可以**原地更新**,用同一张 `d[][]` 数组:

```cpp
for (int k = 1; k <= n; k++)
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++)
            d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
```

!!! tip
    **就是这 3 行!** Floyd 的精髓全在这——用 `k` 作为"中转点",反复更新所有点对。

#### 4. 三重循环顺序:为什么 k 必须在外层?

这是**最容易被忽略的关键点**。写成 `i, j, k` 或者 `i, k, j` 都是**错的**!

**正确顺序**:

```text
for k:                    // 中转点,必须最外层
    for i:                // 起点
        for j:            // 终点
            d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
```

**为什么?**

状态定义强调:**"d_k 只考虑中间点为 {1..k} 的路径"**。  
 当处理 `k` 这一轮时,`d[i][k]` 和 `d[k][j]` 必须**已经是 d_{k-1} 的值**—— 即它们的中间点只用了 `{1..k-1}`,不含 `k`。

如果把 `k` 放内层:

```text
for i:
    for j:
        for k:  // ❌ 错误
            d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
```

这时 `d[i][k]` 可能已经被本轮 `k' < k` 更新过——不是纯粹的"`d_{k-1}`",破坏了 DP 的**阶段划分**,可能算出错误结果。

!!! warning
    **⚠️ 记住口诀:** `k` 在最外层,因为它代表"**DP 阶段**"; `i, j` 在内层可以交换顺序。 **写成 `i, j, k` 或 `i, k, j` 都会 WA**。

#### 5. 手动模拟

图(4 个顶点):

```text
1 → 2  权 3
1 → 3  权 8
2 → 3  权 2
2 → 4  权 1
3 → 4  权 1
```

邻接矩阵初始化(对角线 0,无边 INF):

|  | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| **1** | 0 | 3 | 8 | ∞ |
| **2** | ∞ | 0 | 2 | 1 |
| **3** | ∞ | ∞ | 0 | 1 |
| **4** | ∞ | ∞ | ∞ | 0 |

##### k = 1:尝试用 1 作为中转

以 1 为中转,`d[i][j] = min(d[i][j], d[i][1] + d[1][j])`:

本图中 `i=1` 或 `j=1` 的情况自己到自己是 0,无影响,不变:

|  | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| **1** | 0 | 3 | 8 | ∞ |
| **2** | ∞ | 0 | 2 | 1 |
| **3** | ∞ | ∞ | 0 | 1 |
| **4** | ∞ | ∞ | ∞ | 0 |

##### k = 2:尝试用 2 作为中转

看 `d[1][3] = min(8, d[1][2]+d[2][3]) = min(8, 3+2) = 5` ✅ 变小了

看 `d[1][4] = min(∞, d[1][2]+d[2][4]) = min(∞, 3+1) = 4` ✅ 变小了

|  | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| **1** | 0 | 3 | **5** | **4** |
| **2** | ∞ | 0 | 2 | 1 |
| **3** | ∞ | ∞ | 0 | 1 |
| **4** | ∞ | ∞ | ∞ | 0 |

##### k = 3:尝试用 3 作为中转

看 `d[1][4] = min(4, d[1][3]+d[3][4]) = min(4, 5+1) = 4`,不变

看 `d[2][4] = min(1, d[2][3]+d[3][4]) = min(1, 2+1) = 1`,不变

其他情况不变。

##### k = 4:尝试用 4 作为中转

所有 `d[i][4]` 和 `d[4][j]` 都是 ∞ 或 0,无更新。

**最终结果**:

|  | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| **1** | 0 | 3 | 5 | 4 |
| **2** | ∞ | 0 | 2 | 1 |
| **3** | ∞ | ∞ | 0 | 1 |
| **4** | ∞ | ∞ | ∞ | 0 |

例如:`d[1][4] = 4`,对应路径 `1 → 2 → 4`(3+1=4)。

!!! note
    **观察:** k=1 这轮什么都没更新(因为 1 没有前驱),说明**每轮不一定都有效**,但**必须跑 n 轮**才能保证覆盖所有可能的中转点。

#### 6. 正确性证明

**定理**:Floyd 算法结束时,`d[i][j]` 就是 `i` 到 `j` 的最短距离。

**证明(数学归纳法)**:

设 `d_k[i][j]` 表示第 `k` 轮结束后 `d[i][j]` 的值。

**命题**:`d_k[i][j]` = 从 `i` 到 `j`,中间点只允许用 `{1..k}` 时的最短路长度。

- **基础(k=0)**:初始 `d_0[i][j]` 是直接边,中间不经过任何点,命题成立。
- **归纳步骤**:假设 `d_{k-1}` 满足命题。对于第 `k` 轮,考虑 `d_k[i][j]`:

    - 若最短路不经过 `k`,则 `d_k[i][j] = d_{k-1}[i][j]`(取 min 的第一项)
    - 若最短路经过 `k`,则路径可拆成 `i → ... → k` 和 `k → ... → j`,两段中间点都不含 `k`,即 `d_{k-1}[i][k]` 和 `d_{k-1}[k][j]`。所以 `d_k[i][j] = d_{k-1}[i][k] + d_{k-1}[k][j]`(取 min 的第二项)

    两者取 min 即得 DP 方程,与算法一致。
- **终止**:`k = n` 时,中间点允许经过所有顶点,即真正的全源最短路。

∎

!!! note
    **关键:**证明里用到"若最短路经过 k,可以拆成两段"——这依赖最短路的**子结构最优性**: 最短路任意子段也一定是最短路。

#### 7. 完整代码(竞赛模板)

Floyd 用**邻接矩阵**最方便,不用链式前向星。

```cpp
#include<bits/stdc++.h>
using namespace std;
typedef long long ll;

const int N = 505;
const ll INF = 0x3f3f3f3f3f3f3f3fLL;

int n, m;
ll d[N][N];

void floyd() {
    for (int k = 1; k <= n; k++) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++) {
                // 防溢出:只有可达的才更新
                if (d[i][k] < INF && d[k][j] < INF) {
                    d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
                }
            }
        }
    }
}

int main() {
    ios::sync_with_stdio(0);
    cin.tie(0);

    cin >> n >> m;

    // 初始化:自己到 0,其余 INF
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            d[i][j] = (i == j ? 0 : INF);
        }
    }

    // 读边:重边取最小(邻接矩阵天然处理)
    for (int i = 0; i < m; i++) {
        int a, b, c;
        cin >> a >> b >> c;
        d[a][b] = min(d[a][b], (ll)c);      // 有向图
        // d[b][a] = min(d[b][a], (ll)c);   // 无向图加这一行
    }

    floyd();

    // 输出 d[i][j]
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            if (d[i][j] >= INF / 2) cout << "INF ";
            else cout << d[i][j] << " ";
        }
        cout << endl;
    }

    return 0;
}
```

!!! tip
    **细节:**

    - 邻接矩阵初始化:`d[i][i] = 0` 一定要有(自己到自己长度 0)
    - 重边取 `min`,自环也自动处理(自己到自己已有 0,更大的自环会被忽略)
    - 无向图要加 `d[b][a] = min(d[b][a], w)`

#### 8. 输出路径(记录中转点)

增加一个 `path[i][j]` 数组,记录 `i → j` 最短路上的**第一个中转点**:

```cpp
int path[N][N];

// 初始化
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= n; j++)
        path[i][j] = i;         // 初始:直接从 i 出发

// 更新
for (int k = 1; k <= n; k++) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            if (d[i][k] + d[k][j] < d[i][j]) {
                d[i][j] = d[i][k] + d[k][j];
                path[i][j] = path[i][k];    // i 到 j 的第一个中转 = i 到 k 的第一个中转
            }
        }
    }
}

// 回溯输出 i → j 路径
void printPath(int i, int j) {
    cout << i << " ";
    while (i != j) {
        i = path[i][j];
        cout << i << " ";
    }
}
```

!!! warning
    **⚠️ `path[i][j]` 的含义**: 是"`i` 到 `j` 最短路上,**紧跟在 i 后面的那个点**",不是中继点。 更新时 `path[i][j] = path[i][k]`,因为 `i → j` 先走 `i → k` 的路径。

#### 9. 负环检测

Floyd 跑完后,看对角线:

```cpp
for (int i = 1; i <= n; i++) {
    if (d[i][i] < 0) {
        cout << "存在负环" << endl;
        break;
    }
}
```

**原理**:

- 正常情况下,`d[i][i] = 0`(自己到自己最短是"不走")
- 如果存在**经过 i 的负环**,那么 `i` 绕一圈回到 `i` 长度 < 0,`d[i][i]` 会被更新成负数
- 所以 `d[i][i] < 0` 就意味着 i 可达一个负环

!!! tip
    **注意**:Floyd 检测的是"**经过 i 的负环**",不是"**全图负环**"。 如果图里有个负环 2↔3,那么 `d[2][2]` 和 `d[3][3]` 会变负,但 `d[1][1]` 可能仍为 0(即使 1 能走到负环又走不回来)。

#### 10. 复杂度与适用场景

| 指标 | 值 |
| --- | --- |
| 时间复杂度 | `O(n³)` |
| 空间复杂度 | `O(n²)`(邻接矩阵) |
| 常数 | 极小(内层就 3 个操作) |

##### 能跑多大的 n

| n | 大约耗时(参考) | 能不能过 |
| --- | --- | --- |
| 100 | 1e6 次 | 秒过 |
| 300 | 2.7e7 次 | 秒过 |
| 500 | 1.25e8 次 | 1 秒左右 |
| 800 | 5e8 次 | 接近 TLE |
| 1000 | 1e9 次 | 可能 TLE |

!!! warning
    **⚠️ 结论:** `n ≤ 500` → 可以放心用 Floyd。  
     `n > 500` 且需要全源 → 换成"跑 n 次 Dijkstra"(复杂度 `O(n · (n+m)log n)`)或者**Johnson 算法**(先 Bellman-Ford 处理负权,再 n 次 Dijkstra)。

#### 11. 与其他算法对比

| 算法 | 问题 | 负权 | 负环 | 复杂度 | 适用 |
| --- | --- | --- | --- | --- | --- |
| **Floyd** | 全源最短路 | ✅ | ✅ | O(n³) | n ≤ 500,全源 |
| **Dijkstra** | 单源最短路 | ❌ | ❌ | O((n+m)log n) | 非负权,大图 |
| **n 次 Dijkstra** | 全源最短路 | ❌ | ❌ | O(n(n+m)log n) | 非负权,大图,全源 |
| **Bellman-Ford** | 单源最短路 | ✅ | ✅ | O(n·m) | 负权,小图 |
| **SPFA** | 单源最短路 | ✅ | ✅ | 期望 O(m) | 负权,慎用 |
| **Johnson** | 全源最短路 | ✅ | ✅ | O(n·m + n·(n+m)log n) | 负权 + 大图 + 全源 |

##### Floyd 的优势场景

- **n ≤ 500 的全源最短路**:代码最短,最不易错
- **传递闭包**:把 `min` 换成 `|`,用 `bool d[][]`
- **统计"经过每条边几次"的变体**:Floyd 是少有的能"顺带做点别的"的算法
- **动态加边/删边**:Floyd 的 `d[i][j]` 值有"当前状态"含义,可以**在线更新**(比如加一条新边,就更新 `d[i][j] = min(d[i][j], d[i][u]+w+d[v][j])`)

##### Floyd 的劣势

- **n 大就 TLE**:`n = 1e5` 用 `O(n³)` 直接炸
- **稀疏图浪费**:即使只有 1e4 条边,也要 O(n³) 遍历 `n²` 个点对

#### 12. 常见陷阱

!!! warning
    **1. 三重循环顺序错**  
     必须 `k` 在最外层。`i, j, k` 或 `i, k, j` 都**会 WA**——不是速度问题,是**正确性**问题。 这是 Floyd 最经典的坑。

!!! warning
    **2. `d[i][i] = 0` 忘了初始化**  
     自己到自己必须为 0。不初始化的话,对 `i ≠ j` 的路径会受影响(比如 `d[i][k] + d[k][j]` 若 `i == k` 且 `d[i][i] = INF`,则 `INF + w` 溢出或变坏)。

!!! warning
    **3. 重边取最小**  
     输入可能有两条相同点对 `(u, v)` 的边。 **必须** `d[u][v] = min(d[u][v], w)`,不能直接赋值。  
     自环同理:自己到自己是 0,更大权值的自环自然被忽略。

!!! warning
    **4. 无向图要双向建**  
     `d[a][b] = d[b][a] = min(..., w)`。 只加一个方向会漏解。

!!! warning
    **5. `int` 溢出 / `INF` 相加溢出**  
     `n × |w|` 可能达到 `1e11`,`d` 数组用 `long long`。  
     但 `long long` 的 `INF` 是 `0x3f3f3f3f3f3f3f3fLL`(约 4.5e18),两个相加**仍可能溢出**。 所以更新前加一句:  
     `if (d[i][k] < INF && d[k][j] < INF) d[i][j] = min(...);`

!!! warning
    **6. 判断"不可达"不能用 `d[i][j] == INF`**  
     因为可能被多次加法干扰,实际值接近但不等于 `INF`。  
     正确写法:`if (d[i][j] >= INF / 2) 不可达`。

!!! warning
    **7. 负环检测要判对角线**  
     不是 `d[s][t] < 0`,而是 `d[i][i] < 0`。 因为负环意味着绕一圈回来更短,所以 `i → i` 变负。

!!! warning
    **8. `path[][]` 的更新时机**  
     只有在"`d[i][k] + d[k][j] < d[i][j]`"**严格小于**时才更新 `path`。 `≤` 会导致路径记录混乱(可能记录到已经更新的 `d[i][k]`)。

!!! warning
    **9. 多组数据 / 多次调用**  
     `d[][]` 每轮都要重新初始化,不能沿用上次的值。`n` 变小时别忘只清前 `n` 行。

#### 13. 总结:一句话记住 Floyd

!!! tip
    **"以 k 为中转,反复刷新所有点对的距离。"**

- **本质**:动态规划,状态是"中间点只用 1..k"
- **三行代码**:`k` 在最外层,`i, j` 在内层
- **复杂度**:`O(n³)` 时间,`O(n²)` 空间
- **支持负权**,能检测负环(对角 `< 0`)
- **适用**:`n ≤ 500` 的全源最短路;传递闭包;动态加点
- **不适用**:`n > 500`(换 n 次 Dijkstra 或 Johnson)
- 记住:对角线设 0、重边取 min、无向图双向、`long long`、判 `INF / 2`

## 最小生成树问题

### 1. Prim 算法

Prim 算法是一种贪心算法，用于求解最小生成树问题。

*最小生成树 · 割性质 · 堆优化 · 与 Kruskal / Dijkstra 的对比*

#### 1. 问题定义:最小生成树(MST)

**输入**:一张连通带权无向图 `G = (V, E)`,边权非负。

**输出**:一棵生成树 `T`(包含所有 `n` 个顶点、恰好 `n-1` 条边、连通),使得 `T` 上所有边权之和**最小**。

Prim 解决的问题:从任意起点出发,贪心地"长大"成一棵 MST。

#### 2. 核心思想:贪心 + 割性质

Prim 的本质是**维护两个集合**:

- `S`:**已经加入生成树**的顶点集合
- `V \ S`:还没加入的顶点

每一轮,从 `V \ S` 里挑一个顶点 `u`,要求 **"`u` 到 `S` 的所有边里,权值最小的那条"** 对应的 `u`,把 `u` 和这条边一起加入 `S`。

重复 `n - 1` 轮,`S` 就长成了 MST。

!!! note
    **为什么贪心是对的?** 靠**割性质(Cut Property)**: 设 `(S, V \ S)` 是图的一个割,跨越这个割的**权值最小的边**,一定属于某棵 MST。 Prim 每一步选的就是"当前割的最小跨边",所以每一步选的边都可以被某棵 MST 包含。

#### 3. 算法流程

```text
1. 任选起点 s,标记 s 已加入 S,dist[s] = 0
2. 重复 n-1 次:
   a. 在未加入 S 的顶点中,找 dist[u] 最小的 u
   b. 把 u 加入 S,把边 (pre[u], u) 加入 MST
   c. 对 u 的每个邻居 v(未加入 S):
        如果边权 w(u,v) < dist[v]:
            dist[v] = w(u,v)
            pre[v] = u
3. 结束,输出所有被加入的边
```

其中 `dist[v]` 的含义是:**`v` 到当前集合 `S` 的最小边权**(注意:不是路径长度!)。

#### 4. 手动模拟一个例子

图(6 个顶点):

```text
边:
(1,2,6)  (1,3,1)  (1,4,5)
(2,3,5)  (2,5,3)
(3,4,5)  (3,5,6)  (3,6,4)
(4,6,2)
(5,6,6)
```

**起点 `s = 1`**:

| 轮次 | S | dist(未加入) | 选中的 u | 加入的边 | 累计 |
| --- | --- | --- | --- | --- | --- |
| 初始 | {1} | d[2]=6, d[3]=1, d[4]=5, d[5]=∞, d[6]=∞ | — | — | 0 |
| 1 | {1} | — | **3**(d=1) | (1,3) | 1 |
| 2 | {1,3} | d[2]=5, d[4]=5, d[5]=6, d[6]=4 | **6**(d=4) | (3,6) | 5 |
| 3 | {1,3,6} | d[2]=5, d[4]=2, d[5]=6 | **4**(d=2) | (6,4) | 7 |
| 4 | {1,3,4,6} | d[2]=5, d[5]=6 | **2**(d=5) | (1,2) | 12 |
| 5 | {1,2,3,4,6} | d[5]=3 | **5**(d=3) | (2,5) | 15 |

**MST 结果**:边 `(1,3), (3,6), (6,4), (1,2), (2,5)`,总权值 **15**。

!!! note
    注意第 2 步:选 `6` 而不是 `2`,因为 `d[6]=4 < d[2]=5`。这就是"每次挑距 S 最近的"贪心。

#### 5. 正确性证明(割性质)

**定理**:Prim 算法返回的生成树是 MST。

**证明(反证)**:

设 Prim 选的边依次是 `e₁, e₂, ..., e_{n-1}`,构造 `T* = {e₁, ..., e_{n-1}}`。

假设存在另一棵 MST `T` 不等于 `T*`。设 `e_i` 是 `T*` 中**第一条不在 `T` 里**的边。在选 `e_i` 时:

- 当前 S 是已选顶点集合
- `e_i` 是跨越割 `(S, V\S)` 的**最小权边**

由于 `T` 是生成树,`T` 也一定有一条跨越 `(S, V\S)` 的边 `f`(`f ≠ e_i`)。把 `f` 从 `T` 中删掉,加入 `e_i`,得到新树 `T'`。

因为 `w(e_i) ≤ w(f)`,所以 `w(T') ≤ w(T)`;但 `T` 是最优,所以 `w(T') = w(T)`,`T'` 也是 MST。

`T'` 比 `T` 多包含一条 `T*` 的边(即 `e_i`),归纳下去,最终能找到一棵与 `T*` 完全相同的 MST。**所以 `T*` 就是 MST。** ∎

#### 6. 两种实现

##### 6.1 朴素版 O(n²)

每轮线性扫描 `dist` 找最小 → `n` 轮,每轮 `O(n)`。

```cpp
ll prim(int n, ll g[][N]) {
    vector<ll> dist(n+1, INF);
    vector<int> vis(n+1, 0);
    dist[1] = 0;
    ll ans = 0;

    for (int iter = 1; iter <= n; iter++) {
        int u = -1;
        for (int i = 1; i <= n; i++)
            if (!vis[i] && (u == -1 || dist[i] < dist[u]))
                u = i;
        if (dist[u] == INF) return -1;    // 不连通
        vis[u] = 1;
        ans += dist[u];
        for (int v = 1; v <= n; v++)
            if (!vis[v]) dist[v] = min(dist[v], g[u][v]);
    }
    return ans;
}
```

**适用**:稠密图 `n ≤ 5000`,`m ≈ n²`。

##### 6.2 堆优化版 O((n + m) log n)

用 `priority_queue` 维护"最小跨边",每次弹出最小的。

```cpp
ll prim(int n, int s, vector<vector<pair<int,int>>>& g) {
    vector<ll> dist(n+1, INF);
    vector<int> vis(n+1, 0);
    priority_queue<pair<ll,int>, vector<pair<ll,int>>, greater<>> pq;

    dist[s] = 0;
    pq.push({0, s});
    ll ans = 0;

    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (vis[u]) continue;
        vis[u] = 1;
        ans += d;
        for (auto [v, w] : g[u])
            if (!vis[v] && w < dist[v]) {
                dist[v] = w;
                pq.push({w, v});
            }
    }
    return ans;
}
```

**适用**:稀疏图 `m ≤ 1e5`。

#### 7. 复杂度分析

| 实现 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- |
| 朴素 O(n²) | O(n²) | O(n²)(邻接矩阵) |
| 堆优化 | O((n + m) log n) | O(n + m) |
| 堆优化(斐波那契堆) | O(m + n log n) | O(n + m) |

!!! tip
    **实际选择:** `n = 1e5, m = 1e5` → 堆优化; `n = 5000, m = 1e7`(稠密)→ 朴素; `n ≤ 500` → 随便,都可。

#### 8. Prim vs Kruskal vs Dijkstra

| 算法 | 解决的问题 | 贪心策略 | 复杂度 | 适用 |
| --- | --- | --- | --- | --- |
| **Prim** | MST | 每次选离 S 最近的点 | O(n²) / O((n+m)log n) | 稠密图 |
| **Kruskal** | MST | 每次选全局最小边,判环 | O(m log m) | 稀疏图 |
| **Dijkstra** | 单源最短路 | 每次选距源点最近的点 | O((n+m)log n) | 非负边权最短路 |

!!! warning
    **⚠️ Prim 和 Dijkstra 的关键区别**  
     代码骨架几乎一样,但**一句不一样**:

    ```text
    // Prim:松弛时用"边权 w"
    dist[v] = min(dist[v], w);

    // Dijkstra:松弛时用"路径长度 d + w"
    dist[v] = min(dist[v], d + w);
    ```

    - **Prim** 的 `dist[v]` = "v 到已选集合 S 的最小边权",反映的是**单条边**
    - **Dijkstra** 的 `dist[v]` = "源点到 v 的最短路径长度",反映的是**路径累加**

    **一句话记住:**Prim 看的是"到集合的距离",Dijkstra 看的是"到起点的距离"。

#### 9. 常见陷阱

!!! warning
    **1. dist 和 ans 用 long long**  
     `n × wi ≤ 1e5 × 1e6 = 1e11`,远超 `int`(2.1e9),会溢出。 `INF` 用 `0x3f3f3f3f3f3f3f3fLL`。

!!! warning
    **2. 判断图是否连通**  
     不连通时 Prim 会停在中间,返回的 `ans` 只是部分生成树的和。必须判:

    - 堆优化:`used != n`
    - 朴素:`dist[u] == INF` 时直接返回 -1

!!! warning
    **3. 自环**  
     `if (vis[v])` 检查会跳过,自然忽略;或 `w < dist[v]` 也不成立(因为 `u` 已加入,`v == u` 已在 S 里)。

!!! warning
    **4. 重边**  
     堆优化:`w < dist[v]` 时更新,取更小的边权。  
     朴素:`min(dist[v], g[u][v])`,邻接矩阵天然保留最小。

!!! warning
    **5. 起点无关性**  
     MST 结果与起点无关(权值一定),但具体选出的边可能不同(有多个 MST 时)。所以随便从 1 开始就行。

!!! warning
    **6. vis[u] 必须在出队时标记**  
     如果在松弛时标记,可能导致错误(一个点被多次加入)。正确是**出队后、加入 S 时**标记。

#### 10. 总结:一句话记住 Prim

!!! tip
    **"维护一个生成树,每次把树外离树最近的点拉进来,直到所有点进树。"**

- 靠**割性质**保证每一步都是最优的
- `O((n+m)log n)` 堆优化是竞赛标准版
- 和 Dijkstra 只差在松弛时用什么值:Prim 用 `w`,Dijkstra 用 `d + w`
- 记得 `long long`、判连通、清 `head`

#### Prim 算法代码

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

### 2. Kruskal 算法

Kruskal 算法

Kruskal算法是一种贪心算法，用于求解最小生成树问题。

## 最长路径问题

我们一般用DAG的拓扑排序来求解最长路径问题。

核心就是拓扑排序+动态规划求解最长路径问题。

### 问题 G：最长路（DAG 固定 1 → n）

!!! info
    **题目：**给定 `n` 个顶点、`m` 条边的带权有向无环图，求从顶点 1 到顶点 n 的最长路径长度。不可达输出 `-1`。

    **数据范围：**`1 ≤ n ≤ 1500`，`0 ≤ m ≤ 5×10⁴`，`-10⁵ ≤ w ≤ 10⁵`，且 **保证 u < v**。

    **内存/时间：**128 MB / 1.0 s

#### 关键观察

!!! warning
    题目明确给出 **u < v**：每条边都从小编号指向大编号。   
    这意味着 **1, 2, …, n 这个顺序天然就是拓扑序**， 不需要额外的拓扑排序、入度数组和队列。 按 `u = 1 → n` 顺序做 DP 即可，复杂度 `O(n + m)`。

#### 方法一：按编号直接 DP（推荐，最简）

```cpp
#include<bits/stdc++.h>
using namespace std;
#define endl '\n'
typedef long long ll;

const int N = 1505;
const int M = 50005;
const ll NEG = -(1LL << 60);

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
    cin >> n >> m;

    for (int i = 0; i < m; i++) {
        int a, b, c;
        cin >> a >> b >> c;
        add(a, b, c);            // 有向边，只加单向
    }

    // 初始化：NEG 表示不可达
    fill(dp, dp + n + 1, NEG);
    dp[1] = 0;

    // u < v 保证编号顺序即拓扑序
    for (int u = 1; u <= n; u++) {
        if (dp[u] == NEG) continue;              // 1 到 u 不可达，跳过
        for (int i = h[u]; i != -1; i = nxt[i]) {
            int v = to[i], w = val[i];
            dp[v] = max(dp[v], dp[u] + w);       // 求最长路用 max
        }
    }

    if (dp[n] == NEG) cout << -1 << endl;
    else cout << dp[n] << endl;

    return 0;
}
```

#### 方法二：拓扑排序 + DP（通用写法）

若题目不保证 `u < v`，则需要显式拓扑排序。下面保留你原本的链式前向星风格：

```cpp
#include<bits/stdc++.h>
using namespace std;
#define endl '\n'
typedef long long ll;

const int N = 1505;
const int M = 50005;
const ll NEG = -(1LL << 60);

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
    cin >> n >> m;

    for (int i = 0; i < m; i++) {
        int a, b, c;
        cin >> a >> b >> c;
        add(a, b, c);
        indeg[b]++;
    }

    queue<int> q;
    for (int i = 1; i <= n; i++)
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

    if (dp[n] == NEG) cout << -1 << endl;
    else cout << dp[n] << endl;

    return 0;
}
```

#### 你之前代码的错误对照

| 项 | 之前的写法 | 正确写法 |
| --- | --- | --- |
| dp 类型 | ❌ int dp[N] | ✅ ll dp[N]（NEG=-1e18 截断到 int 会溢出） |
| 不可达值 | ❌ const ll INF = -1e18; | ✅ const ll NEG = -(1LL<<60); |
| 转移方向 | ❌ min(dp[v], dp[u]+w) | ✅ max(dp[v], dp[u]+w) |
| 入队条件 | ❌ if (dist[v]-- == 0) | ✅ if (--indeg[v] == 0)（前置自减） |
| 多余判断 | ❌ if (dist[v] == dist[u] + 1) | ✅ 删掉（入度不等于层级） |
| 命名 | ❌ dist 实际是入度 | ✅ 改叫 indeg 更清晰 |

#### 小数据验证（自造用例）

样例太弱，建议测这几组：

- `1 0` → 输出 `0`（1 到 1 路径长度 0）
- `3 2 / 1 2 5 / 2 3 7` → 输出 `12`
- `3 2 / 1 2 -5 / 2 3 2` → 输出 `-3`（负权也要能处理）
- `4 3 / 1 2 10 / 2 4 1 / 1 3 1 / 3 4 1` → 输出 `11`（要选最大那条路）
- `4 2 / 1 2 1 / 3 4 1` → 输出 `-1`（1 到 4 不可达）

#### 提交注意

- 按题目要求把昵称改成「专业班级姓名」，账号 `haue_学号`。
- 本题 **无需 freopen**，直接 `cin` 读入。
- 复杂度 `O(n+m)`，数据量 `n≤1500, m≤5×10⁴`，1 s 绰绰有余。
- 由于 `u<v`，直接按编号 DP 的写法最短最稳，出错的概率最低。
