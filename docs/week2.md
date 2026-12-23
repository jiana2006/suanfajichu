# 第二周 · 图论

这一周主要是图论。

一般我们在稠密图里用邻接矩阵。

<div style="text-align:center;">
<img src="../assets/gif/图论1.png" style="width:280px; max-width:100%;" alt="图论1"></div>




<div style="text-align:center;">
<img src="../assets/gif/图论.jpg" style="width:280px; max-width:100%;" alt="图论"></div>


## 最短路

### Dijkstra

贪心，每次取当前距离最小的点去松弛邻居。要求边权非负，有负权边就用 Bellman-Ford。堆优化 O((n+m)log n) 适合稀疏图，朴素 O(n²) 适合稠密图。

```cpp title="Dijkstra.cpp"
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

### Bellman-Ford

把所有边松弛 n-1 轮。能处理负权边，还能顺便判负环（第 n 轮还能松弛就有负环）。O(nm)。

```cpp title="Bellman-Ford.cpp"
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

### SPFA

Bellman-Ford 的队列优化：只把被松弛过的点重新入队。平均 O(m)，最坏 O(nm)，会被卡。

```cpp title="SPFA.cpp"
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

### Floyd

全源最短路。dp[k][i][j] 表示中间点只允许经过 1..k 时 i 到 j 的最短路，三重循环 k 必须在最外层。滚动数组写成 d[i][j] = min(d[i][j], d[i][k] + d[k][j])。O(n³)，n 一般不超过 500。

```cpp title="Floyd.cpp"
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

## 最小生成树

### Prim

贪心，每次把离当前生成树最近的点加进来。和 Dijkstra 就差松弛时用的是边权 w 而不是路径长度 d+w。堆优化 O((n+m)log n)，适合稠密图。

```cpp title="Prim.cpp"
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

### Kruskal

按边权排序，用并查集判环，依次选不构成环的边。O(m log m)，适合稀疏图。

## 最长路

### DAG 上的最长路

如果题目保证 u < v，那编号顺序就是拓扑序，直接按顺序 DP：dp[v] = max(dp[v], dp[u] + w)。否则先拓扑排序再 DP。

```cpp title="最长路.cpp"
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

<div style="text-align:center;">
<img src="../assets/gif/图论2.jpg" style="width:280px; max-width:100%;" alt="图论2"></div>



我们先写一道dijkstra算法的题目：

Dijkstra 的核心不是“每次都找权值最小的边”，而是“每次从未确定最短路的顶点中，选当前到源点距离最小的顶点”，然后用它去松弛相邻边。

标准步骤大致是：

1.源点距离设为 0，其他点设为 ∞；

2.每次从未确定集合中选一个 当前距离最小 的顶点 u；

3.把 u 标记为已确定；

4.对 u 的每条邻边 (u,v) 做松弛：
如果 dist[u] + w(u,v) < dist[v]，就更新 dist[v]；

5.重复直到所有点确定


<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>849. Dijkstra求最短路 I</title>
</head>
<body>

    <h1>849. Dijkstra求最短路 I</h1>

    <p>给定一个n个点m条边的有向图，图中可能存在重边和自环，所有边权均为正值。</p>
    <p>请你求出1号点到n号点的最短距离，如果无法从1号点走到n号点，则输出-1。</p>

    <h2>输入格式</h2>
    <p>第一行包含整数n和m。</p>
    <p>接下来m行每行包含三个整数x，y，z，表示点x和点y之间存在一条有向边，边长为z。</p>

    <h2>输出格式</h2>
    <p>输出一个整数，表示1号点到n号点的最短距离。</p>
    <p>如果路径不存在，则输出-1。</p>

    <h2>数据范围</h2>
    <p>
        1 &le; n &le; 500,<br>
        1 &le; m &le; 10<sup>5</sup>,<br>
        图中涉及边长均不超过10000。
    </p>

    <h2>输入样例：</h2>
    <pre>
```
3 3
1 2 2
2 3 1
1 3 4
```
    </pre>

    <h2>输出样例：</h2>
    <pre>
```
3
```
    </pre>

</body>
</html>


```cpp linenums="1" title="Dijkstra.cpp"

#include<bits/stdc++.h>
using namespace std;

const int N = 510;

int n, m;
int g[N][N];
int dist[N];
bool st[N];

int dijkstra()
{
    memset(dist, 0x3f, sizeof dist);
    dist[1] = 0;

    for (int i = 0; i < n; i ++ )
    {
        int t = -1;
        for (int j = 1; j <= n; j ++ )
            if (!st[j] && (t == -1 || dist[t] > dist[j]))
                t = j;

        st[t] = true;

        for (int j = 1; j <= n; j ++ )
            dist[j] = min(dist[j], dist[t] + g[t][j]);
    }

    if (dist[n] == 0x3f3f3f3f) return -1;
    return dist[n];
}

int main()
{
    cin >> n >> m;

    memset(g, 0x3f, sizeof g);

    while (m -- )
    {
        int a, b, c;
        cin >> a >> b >> c;
        g[a][b] = min(g[a][b], c);
    }

    int t = dijkstra();

    cout << t << endl;

    return 0;
}
```
上面的是朴素版的dijkstra算法，时间复杂度为O(n^2)，空间复杂度为O(n)。

下面写一下堆优化版dijkstra算法：


源点距离设为 0 入堆；每次从堆顶取出当前距离最小的未确定顶点 u，标记已确定；用 u 松弛所有邻边，更新成功就把新距离压堆；重复直到堆空。


```cpp linenums="1" title="Dijkstra堆优化.cpp"

#include<bits/stdc++.h>
using namespace std;
const int N = 1e5 + 10;
const int M = 2 * N;

typedef pair<int, int> PII;
int n, m;
int h[N], nxt[M], val[M], to[M], cnt;

int dist[N];
bool vis[N];

void add(int a, int b, int c){
    to[cnt] = b;
    val[cnt] = c;
    nxt[cnt] = h[a];
    h[a] = cnt++;
}

int dj(){
    memset(dist, 0x3f, sizeof(dist));
    dist[1] = 0;
    
    priority_queue<PII, vector<PII>, greater<PII>> heap;
    heap.push({0, 1});
    
    while(heap.size()){
        auto t = heap.top();
        heap.pop();
        
        int ver = t.second, distance = t.first;
        if (vis[ver]) continue; 
        vis[ver] = true;        
        
        for (int i = h[ver]; i != -1; i = nxt[i]){
            int v = to[i];
            if(dist[v] > distance + val[i]){
                dist[v] = distance + val[i];
                heap.push({dist[v], v});
            }
        }
    }
    
    if(dist[n] == 0x3f3f3f3f) return -1;
    return dist[n];
}

int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    
    cin >> n >> m;
    
    memset(h, -1, sizeof(h));
    while (m --){
        int a, b, c;
        cin >> a >> b >> c;
        add(a, b, c);
    }
    
    cout << dj() << endl;
    
    return 0;
}

```

pair里面存储的是距离和顶点编号。


<div style="text-align:center;">
<img src="../assets/gif/图论3.jpg" style="width:280px; max-width:100%;" alt="图论3"></div>


下面我们写一下Bellman—Ford算法：

<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>853. 有边数限制的最短路</title>
</head>
<body>

    <h1>853. 有边数限制的最短路</h1>

    <p>给定一个n个点m条边的有向图，图中可能存在重边和自环，<strong>边权可能为负数</strong>。</p>
    <p>请你求出从1号点到n号点的最多经过k条边的最短距离，如果无法从1号点走到n号点，输出impossible。</p>
    <p>注意：图中可能<strong>存在负权回路</strong>。</p>

    <h2>输入格式</h2>
    <p>第一行包含三个整数n，m，k。</p>
    <p>接下来m行，每行包含三个整数x，y，z，表示点x和点y之间存在一条有向边，边长为z。</p>

    <h2>输出格式</h2>
    <p>输出一个整数，表示从1号点到n号点的最多经过k条边的最短距离。</p>
    <p>如果不存在满足条件的路径，则输出“impossible”。</p>

    <h2>数据范围</h2>
    <p>
        1 &le; n, k &le; 500,<br>
        1 &le; m &le; 10000,<br>
        任意边长的绝对值不超过10000。
    </p>

    <h2>输入样例：</h2>
    <pre>
3 3 1
1 2 1
2 3 1
1 3 3
    </pre>

    <h2>输出样例：</h2>
    <pre>
3
    </pre>

</body>
</html>

```cpp linenums="1" title="Bellman-Ford.cpp"

#include<bits/stdc++.h>
using namespace std;

const int N = 510, M = 10010;

struct Edge
{
    int a, b, c;
} edges[M];

int n, m, k;
int dist[N];
int last[N]; // 备份上一次迭代的距离，防止串联更新

void bellman_ford()
{
    memset(dist, 0x3f, sizeof dist);
    dist[1] = 0;

    for (int i = 0; i < k; i ++ )
    {
        memcpy(last, dist, sizeof dist);
        for (int j = 0; j < m; j ++ )
        {
            auto e = edges[j];
            dist[e.b] = min(dist[e.b], last[e.a] + e.c);
        }
    }
}

int main()
{
    ios::sync_with_stdio(false);
    cin.tie(0);

    cin >> n >> m >> k;

    for (int i = 0; i < m; i ++ )
    {
        int a, b, c;
        cin >> a >> b >> c;
        edges[i] = {a, b, c};
    }

    bellman_ford();

    // 因为有负权边，INF 可能被稍微减小，所以用 > 0x3f3f3f3f / 2 判断不可达
    if (dist[n] > 0x3f3f3f3f / 2) cout << "impossible" << endl;
    else cout << dist[n] << endl;

    return 0;
}

```


<div style="text-align:center;">
<img src="../assets/gif/图论4.jpg" style="width:280px; max-width:100%;" alt="图论4"></div>




下面我们学习一下spfa算法：

<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>851. spfa求最短路</title>
</head>
<body>

    <h1>851. spfa求最短路</h1>

    <p>给定一个n个点m条边的有向图，图中可能存在重边和自环，<strong>边权可能为负数</strong>。</p>
    <p>请你求出1号点到n号点的最短距离，如果无法从1号点走到n号点，则输出impossible。</p>
    <p>数据保证不存在负权回路。</p>

    <h2>输入格式</h2>
    <p>第一行包含整数n和m。</p>
    <p>接下来m行每行包含三个整数x，y，z，表示点x和点y之间存在一条有向边，边长为z。</p>

    <h2>输出格式</h2>
    <p>输出一个整数，表示1号点到n号点的最短距离。</p>
    <p>如果路径不存在，则输出“impossible”。</p>

    <h2>数据范围</h2>
    <p>
        1 &le; n, m &le; 10<sup>5</sup>,<br>
        图中涉及边长绝对值均不超过10000。
    </p>

    <h2>输入样例：</h2>
    <pre>
3 3
1 2 5
2 3 -3
1 3 4
    </pre>

    <h2>输出样例：</h2>
    <pre>
2
    </pre>

</body>
</html>

```cpp linenums="1" title="spfa.cpp"

#include<bits/stdc++.h>
using namespace std;
#define endl '\n'
typedef long long ll;

const int N = 1e5 + 10;
const int M = 2 * N;

int n, m;
int h[N], nxt[M], to[M], val[M], cnt;
int dist[N];
bool vis[N];

void add(int a, int b, int c){
    to[cnt] = b;
    val[cnt] = c;
    nxt[cnt] = h[a];
    h[a] = cnt++;
}

int spfa(){
    memset(dist, 0x3f, sizeof dist);
    dist[1] = 0;
    
    queue<int> q;
    q.push(1);
    vis[1] = true; 
    
    while(q.size()){
        int t = q.front();
        q.pop();
        vis[t] = false;
        
        for (int i = h[t]; i != -1; i = nxt[i]){
            int v = to[i];
            if (dist[v] > dist[t] + val[i]){
                dist[v] = dist[t] + val[i];
                if(!vis[v]){
                    q.push(v);
                    vis[v] = true;
                }
            }
        }
    }
    
    if(dist[n] == 0x3f3f3f3f) return -1;
    return dist[n];
}

int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    
    cin >> n >> m;
    memset(h, -1, sizeof h);
    
    while(m --){
        int a, b, c;
        cin >> a >> b >> c;
        add(a, b, c);
    }
    
    int t = spfa();
    
    if(t == -1) cout << "impossible" << endl;
    else cout << t << endl;
    
    return 0;
}

```

最后我们学习一下Floyd算法：

<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>854. Floyd求最短路</title>
</head>
<body>

    <h1>854. Floyd求最短路</h1>

    <p>给定一个n个点m条边的有向图，图中可能存在重边和自环，边权可能为负数。</p>
    <p>再给定k个询问，每个询问包含两个整数x和y，表示查询从点x到点y的最短距离，如果路径不存在，则输出“impossible”。</p>
    <p>数据保证图中不存在负权回路。</p>

    <h2>输入格式</h2>
    <p>第一行包含三个整数n，m，k</p>
    <p>接下来m行，每行包含三个整数x，y，z，表示点x和点y之间存在一条有向边，边长为z。</p>
    <p>接下来k行，每行包含两个整数x，y，表示询问点x到点y的最短距离。</p>

    <h2>输出格式</h2>
    <p>共k行，每行输出一个整数，表示询问的结果，若询问两点间不存在路径，则输出“impossible”。</p>

    <h2>数据范围</h2>
    <p>
        1 &le; n &le; 200,<br>
        1 &le; k &le; n<sup>2</sup><br>
        1 &le; m &le; 20000,<br>
        图中涉及边长绝对值均不超过10000。
    </p>

    <h2>输入样例：</h2>
    <pre>
3 3 2
1 2 1
2 3 2
1 3 1
1 3
2 1
    </pre>

    <h2>输出样例：</h2>
    <pre>
1
impossible
    </pre>

</body>
</html>


```cpp linenums="1" title="floyd.cpp"
#include<bits/stdc++.h>
using namespace std;

typedef long long ll;
#define endl '\n'

const int N = 210;
const int INF = 1e9;

int n, m, q;
int d[N][N];

void floyd(){
    for (int k = 1; k <= n; k++){
        for (int i = 1; i <= n; i++){
            for (int j = 1; j <= n; j++){
                d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
            }
        }
    }
}

int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    
    cin >> n >> m >> q;
    for (int i = 1; i <= n; i++){
        for (int j = 1; j <= n; j++){
            if(i == j) d[i][j] = 0;
            else d[i][j] = INF;
        }
    }
        
    while (m --){
        int a, b, w;
        cin >> a >> b >> w;
        d[a][b] = min(d[a][b], w); 
    } 

    floyd(); 

    while(q--){
        int a, b;
        cin >> a >> b;
        if(d[a][b] > INF / 2) cout << "impossible" << endl;
        else cout << d[a][b] << endl;
    }

    return 0;
}

```


<h2>最小生成树</h2>

接下来我们学习最小生成树


<div style="text-align:center;">
<img src="../assets/gif/图论5.png" style="width:280px; max-width:100%;" alt="图论5"></div>




我们先学习Prim算法：




<div style="text-align:center;">
<img src="../assets/gif/图论6.jpg"  style="width:280px; max-width:100%;" alt="图论6"></div>


<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>858. Prim算法求最小生成树</title>
</head>
<body>

    <h1>858. Prim算法求最小生成树</h1>

    <p>给定一个n个点m条边的无向图，图中可能存在重边和自环，边权可能为负数。</p>
    <p>求最小生成树的树边权重之和，如果最小生成树不存在则输出impossible。</p>
    <p>给定一张边带权的无向图G=(V, E)，其中V表示图中点的集合，E表示图中边的集合，n=|V|，m=|E|。</p>
    <p>由V中的全部n个顶点和E中n-1条边构成的无向连通子图被称为G的一棵生成树，其中边的权值之和最小的生成树被称为无向图G的最小生成树。</p>

    <h2>输入格式</h2>
    <p>第一行包含两个整数n和m。</p>
    <p>接下来m行，每行包含三个整数u，v，w，表示点u和点v之间存在一条权值为w的边。</p>

    <h2>输出格式</h2>
    <p>共一行，若存在最小生成树，则输出一个整数，表示最小生成树的树边权重之和，如果最小生成树不存在则输出impossible。</p>

    <h2>数据范围</h2>
    <p>
        1 &le; n &le; 500,<br>
        1 &le; m &le; 10<sup>5</sup>,<br>
        图中涉及边的边权的绝对值均不超过10000。
    </p>

    <h2>输入样例：</h2>
    <pre>
4 5
1 2 1
1 3 2
1 4 3
2 3 2
3 4 4
    </pre>

    <h2>输出样例：</h2>
    <pre>
6
    </pre>

</body>
</html>

```cpp linenums="1" title="prim.cpp"

#include<bits/stdc++.h>
using namespace std;

typedef long long ll;
#define endl '\n'

const int INF = 0x3f3f3f3f;
const int N = 510;

int n, m;
int dist[N];
bool vis[N];
int g[N][N];

int prim(){
    memset(dist, 0x3f, sizeof dist);
    
    int res = 0;
    
    for (int i = 0; i < n; i++){
        int t = -1;
        for (int j = 1; j <= n; j++){
            if (!vis[j] && (t == -1 || dist[t] > dist[j]))
                t = j;
        } 
        
        if (i && dist[t] == INF) return INF; 
        
        if (i) res += dist[t]; 
        vis[t] = true;         
        
        for (int j = 1; j <= n; j++) 
            dist[j] = min(dist[j], g[t][j]);
    }
    
    return res; 
}

int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    
    memset(g, 0x3f, sizeof g);
    
    cin >> n >> m;
    
    while (m --){
        int a, b, c;
        cin >> a >> b >> c;
        g[a][b] = g[b][a] = min(g[a][b], c);
    }
    
    int t = prim(); 
    
    if (t == INF) cout << "impossible" << endl;
    else cout << t << endl;
    
    return 0;
}

```

这是朴素版的Prim算法，时间复杂度为O(n^2)。


下面我们写一下堆优化版的Prim算法。


```cpp linenums="1" title="prim_heap.cpp"

#include<bits/stdc++.h>
using namespace std;

typedef long long ll;
#define endl '\n'

typedef pair<int, int> PII;

const int INF = 0x3f3f3f3f;
const int N = 510;
const int M = 2e5 + 10; // 无向图边数要开 2 * m

int n, m;
int h[N], nxt[M], to[M], val[M], idx;
int dist[N];
bool vis[N];

void add(int a, int b, int c){
    to[idx] = b;
    val[idx] = c;
    nxt[idx] = h[a];
    h[a] = idx++;
}

ll prim(){
    memset(dist, 0x3f, sizeof dist);
    dist[1] = 0; // 从1号点开始

    priority_queue<PII, vector<PII>, greater<PII>> heap;
    heap.push({0, 1});

    ll res = 0;
    int cnt = 0; // 记录加入生成树的点数

    while (heap.size()){
        auto t = heap.top();
        heap.pop();

        int d = t.first, u = t.second;
        if (vis[u]) continue; // 已加入生成树则跳过

        vis[u] = true;
        res += d;
        cnt++;

        // 用 u 更新相邻未入树的点
        for (int i = h[u]; i != -1; i = nxt[i]){
            int v = to[i], w = val[i];
            if (!vis[v] && w < dist[v]){
                dist[v] = w;
                heap.push({w, v});
            }
        }
    }

    if (cnt < n) return -1; // 图不连通
    return res;
}

int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);

    cin >> n >> m;
    memset(h, -1, sizeof h);

    while (m --){
        int a, b, c;
        cin >> a >> b >> c;
        // 无向图建双向边
        add(a, b, c);
        add(b, a, c);
    }

    ll t = prim();

    if (t == -1) cout << "impossible" << endl;
    else cout << t << endl;

    return 0;
}

```

这是堆优化版的Prim算法，时间复杂度为O(nlogn)。


下面我们写一下Kruskal算法。



<div style="text-align:center;">
<img src="../assets/gif/图论7.jpg"  style="width:280px; max-width:100%;" alt="图论7"></div>



<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>859. Kruskal算法求最小生成树</title>
</head>
<body>

    <h1>859. Kruskal算法求最小生成树</h1>

    <p>给定一个n个点m条边的无向图，图中可能存在重边和自环，边权可能为负数。</p>
    <p>求最小生成树的树边权重之和，如果最小生成树不存在则输出impossible。</p>
    <p>给定一张边带权的无向图G=(V, E)，其中V表示图中点的集合，E表示图中边的集合，n=|V|，m=|E|。</p>
    <p>由V中的全部n个顶点和E中n-1条边构成的无向连通子图被称为G的一棵生成树，其中边的权值之和最小的生成树被称为无向图G的最小生成树。</p>

    <h2>输入格式</h2>
    <p>第一行包含两个整数n和m。</p>
    <p>接下来m行，每行包含三个整数u，v，w，表示点u和点v之间存在一条权值为w的边。</p>

    <h2>输出格式</h2>
    <p>共一行，若存在最小生成树，则输出一个整数，表示最小生成树的树边权重之和，如果最小生成树不存在则输出impossible。</p>

    <h2>数据范围</h2>
    <p>
        1 &le; n &le; 10<sup>5</sup>,<br>
        1 &le; m &le; 2 * 10<sup>5</sup>,<br>
        图中涉及边的边权的绝对值均不超过1000。
    </p>

    <h2>输入样例：</h2>
    <pre>
4 5
1 2 1
1 3 2
1 4 3
2 3 2
3 4 4
    </pre>

    <h2>输出样例：</h2>
    <pre>
6
    </pre>

</body>
</html>

```cpp linenums="1" title="kruskal.cpp"

#include<bits/stdc++.h>
using namespace std;
#define endl '\n'
typedef long long ll;

const int N = 1e5 + 10;
const int M = 2e5 + 10; // 修正：边数最大 2*10^5

int n, m;
int p[N];

struct Edge{
    int a, b, w;
    // 修正：operator< 放进结构体内部
    bool operator< (const Edge &W) const
    {
        return w < W.w;
    }
} edges[M]; // 修正：边数组开 M 大小

// 修正：补上 int x，find[p[x]] 改为 find(p[x])
int find(int x) {
    if (p[x] != x) p[x] = find(p[x]);
    return p[x];
}
    
int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);
    
    cin >> n >> m;
    for (int i = 0; i < m; i++){
        int a, b, w;
        cin >> a >> b >> w;
        edges[i] = {a, b, w};
    }
    
    sort(edges, edges + m);
    
    for (int i = 1; i <= n; i++){
        p[i] = i;
    }
    
    int res = 0, cnt = 0;
    
    for (int i = 0; i < m; i++){
        int a = edges[i].a, b = edges[i].b, w = edges[i].w;
        
        a = find(a), b = find(b);
        if (a != b) 
        {
            p[a] = b;
            res += w;
            cnt ++;
        }
    }
    
    if (cnt < n - 1) cout << "impossible" << endl;
    else cout << res << endl;
    return 0;
}

```

这里解释一下operator<的含义。


operator<：重载小于号，表示当前边 < 参数里的另一条边 W



下面我们学习二分图
























<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>最短路径</title>
</head>
<body>

  <h1>最短路径</h1>

  <p>给定一张带权无向图，顶点编号为 1 到 n。请找出一条从顶点 1 到顶点 n 的最短路径。</p>

  <p>图中可能存在自环和重边。</p>

  <h2>输入</h2>
  <p>第一行包含两个整数 n,m（2≤n≤10<sup>5</sup>，0≤m≤10<sup>5</sup>），分别表示顶点数和边数。</p>
  <p>接下来 m 行，每行包含三个整数 a<sub>i</sub>,b<sub>i</sub>,w<sub>i</sub>（1≤a<sub>i</sub>,b<sub>i</sub>≤n，1≤w<sub>i</sub>≤10<sup>6</sup>），表示顶点 a<sub>i</sub> 和 b<sub>i</sub> 之间有一条长度为 w<sub>i</sub> 的无向边。</p>

  <h2>输出</h2>
  <p>如果不存在从 1 到 n 的路径，输出 -1。</p>
  <p>否则，按经过的顺序输出一条最短路径上的顶点编号，以空格分隔。如果有多条最短路径，输出任意一条即可。</p>

  <h2>样例输入</h2>

```
5 6
1 2 2
2 5 5
2 3 4
1 4 1
4 3 3
3 5 1
```

  <h2>样例输出</h2>
```
1 4 3 5
```

</body>
</html>

```cpp linenums="1" title="最短路径.cpp"

#include<bits/stdc++.h>
using namespace std;
typedef long long ll;
#define endl '\n'

typedef pair<ll, int> PII;

int n, m;
const int N = 2e5 + 10;
const int M = 2 * N;
ll dist[N];
bool vis[N];
int pre[N];

const ll INF = LLONG_MAX;

int h[N], nxt[M], to[M], val[M], cnt;

void add(int a, int b, int c){
	to[cnt] = b;
	val[cnt] = c;
	nxt[cnt] = h[a];
	h[a] = cnt++;
}


ll dj(){	
	fill(dist, dist + n + 1, INF);
	fill(pre, pre + n + 1, -1);
	fill(vis, vis + n + 1, false);
	
	dist[1] = 0;
	
	priority_queue<PII, vector<PII>, greater<PII>> heap;
	heap.push({0, 1});
	
	while(heap.size()){
		auto t = heap.top();
		heap.pop();
		
		int ver = t.second;
		ll distance = t.first;
		if(vis[ver]) continue;
		vis[ver] = true;
		
		for (int i = h[ver]; i != -1; i = nxt[i]){
			int v = to[i];
			if(dist[v] > distance + val[i]){
				dist[v] = distance + val[i];
				pre[v] = ver;
				heap.push({dist[v], v});
			}
		}
	}
	
	if(dist[n] == INF) return -1;
	return dist[n];
}


int main(){
	ios::sync_with_stdio(0);
	cin.tie(0);
	
	memset(h, -1, sizeof h);
	cin >> n >> m;
	
	for (int i = 0; i < m; i++){
		int a, b, c;
		cin >> a >> b >> c;
		add(a, b, c);
		add(b, a, c);
	}
	
	if(dj() == -1){
		cout << -1 << endl;
		return 0;
	}
	
	vector<int> path;
	int cur = n;
	
	while(cur != -1){
		path.push_back(cur);
		if(cur == 1) break;
		cur = pre[cur];
	}
	
	reverse(path.begin(), path.end());
	
	for (int i = 0; i < (int)path.size(); i++){
		if(i) cout << ' ';
		cout << path[i];
	}
	cout << endl;
	
	return 0;
}

```

这里解释一下fill函数的含义。
fill函数：将数组或容器的所有元素都赋值为指定的值。
```cpp
fill(dist, dist + n + 1, INF);
```
将dist数组的所有元素都赋值为INF，表示初始距离为无穷大。

```
fill(起始迭代器, 结束迭代器, 值);

```

解释一下heap.push({0, 1});

```
dist[1] = 0;          // 1 到自己是 0
heap.push({0, 1});    // 把 (距离0, 顶点1) 入堆
```
源点到自己的距离一定是 0，所以第一个元素是 0；源点编号是 1，所以第二个元素是 1。


如果题目改成从顶点 s 出发，就写：
```
dist[s] = 0;
heap.push({0, s});
```

pre 是 前驱数组，用来记录“最短路径上，每个顶点是从哪个顶点走过来的”。因为题目要求输出路径，不是只输出最短距离，所以必须记录它。

pre[v] = u 表示：在最终的最短路径上，到达顶点 v 的前一个顶点是 u。












<h2>A*算法</h2>

介绍一下A*算法：


A*算法，指定源点，指定目标点，求源点到达目标点的最短距离

增加了当前点到终点的预估函数

在堆中根据 从源点出发到达当前点的距离+当前点到终点的预估距离 来进行排序

剩下的所有细节和Dijskra算法完全一致

预估函数要求：当前点到终点的预估距离 <= 当前点到终点的真实最短距离

预估函数是一种吸引力

1）合适的吸引力可以提升算法的速度

2）吸引力过强会出现错误

预估终点距离经常选择：

曼哈顿距离

欧式距离

对角线距离

<div style="text-align:center;">
<img src="../assets/gif/A星.jpg" style="width:280px; max-width:100%;" alt="A*算法"></div>


写一下A*算法的代码


```cpp linenums="1" title="A星算法.cpp"

#include <bits/stdc++.h>
using namespace std;

const int N = 1005;
const int INF = 0x3f3f3f3f;

struct Node {
    int x, y, g, f;
    bool operator<(const Node& o) const { return f > o.f; }
};

int n, m;
char grid[N][N];
int dist[N][N];
int sx, sy, tx, ty;

// 四方向：曼哈顿；八方向：切比雪夫
int h(int x, int y) {
    return abs(x - tx) + abs(y - ty);
}

int astar() {
    memset(dist, 0x3f, sizeof dist);
    priority_queue<Node> pq;
    dist[sx][sy] = 0;
    pq.push({sx, sy, 0, h(sx, sy)});

    static const int dx[4] = {-1, 1, 0, 0};
    static const int dy[4] = {0, 0, -1, 1};

    while (!pq.empty()) {
        Node cur = pq.top(); pq.pop();
        int x = cur.x, y = cur.y;

        if (cur.g != dist[x][y]) continue;
        if (x == tx && y == ty) return cur.g;

        for (int d = 0; d < 4; d++) {
            int nx = x + dx[d], ny = y + dy[d];
            if (nx < 0 || nx >= n || ny < 0 || ny >= m) continue;
            if (grid[nx][ny] == '#') continue;

            int ng = cur.g + 1;
            if (ng < dist[nx][ny]) {
                dist[nx][ny] = ng;
                pq.push({nx, ny, ng, ng + h(nx, ny)});
            }
        }
    }
    return -1;
}

```

这个和Dijskra算法完全一致，只是增加了当前点到终点的预估距离。



```cpp linenums="1" title="A星算法.cpp"

#include <bits/stdc++.h>
using namespace std;

const int MAXN = 1e5 + 5;
const int INF = 0x3f3f3f3f;

struct Edge { int to, w; };
vector<Edge> g[MAXN], rg[MAXN];

int n, m, K;
int S, T;
int hval[MAXN];   // hval[u] = 到 T 的最短路

void dijkstra() {
    fill(hval, hval + n + 1, INF);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    hval[T] = 0;
    pq.push({0, T});

    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d != hval[u]) continue;
        for (auto& e : rg[u]) {
            int v = e.to;
            if (d + e.w < hval[v]) {
                hval[v] = d + e.w;
                pq.push({hval[v], v});
            }
        }
    }
}

int kthShortest() {
    dijkstra();
    if (hval[S] == INF) return -1;   // 不可达

    // cnt[u] = u 被弹出的次数
    vector<int> cnt(n + 1, 0);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;

    pq.push({hval[S], S});           // (f, u)

    while (!pq.empty()) {
        auto [f, u] = pq.top(); pq.pop();
        cnt[u]++;
        if (cnt[T] == K) return f;   // T 第 K 次弹出，f 即第 K 短路

        for (auto& e : g[u]) {
            int v = e.to;
            if (cnt[v] < K) {        // 剪枝：每个点最多弹 K 次
                pq.push({f - hval[u] + e.w + hval[v], v});
            }
        }
    }
    return -1;
}

```

来写几题试试

<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>第K短路</title>
</head>
<body>

    <h1>第K短路</h1>

    <h2>题目描述</h2>
    <p>给定一张 N 个点（编号 1,2…N），M 条边的有向图，求从起点 S 到终点 T 的第 K 短路的长度，路径允许重复经过点或边。</p>
    <p><strong>注意：</strong>每条最短路中至少要包含一条边。</p>

    <h2>输入格式</h2>
    <p>第一行包含两个整数 N 和 M。</p>
    <p>接下来 M 行，每行包含三个整数 A, B 和 L，表示点 A 与点 B 之间存在有向边，且边长为 L。</p>
    <p>最后一行包含三个整数 S, T 和 K，分别表示起点 S，终点 T 和第 K 短路。</p>

    <h2>输出格式</h2>
    <p>输出占一行，包含一个整数，表示第 K 短路的长度，如果第 K 短路不存在，则输出 “-1”。</p>

    <h2>输入输出样例</h2>

    <h3>输入 #1</h3>
    <pre><code>2 2
1 2 5
2 1 4
1 2 2</code></pre>

    <h3>输出 #1</h3>
    <pre><code>14</code></pre>

    <h3>输入 #2</h3>
    <pre><code>2 10
1 2 42
1 2 1
1 1 79
2 2 65
2 2 82
1 2 92
2 1 28
2 1 5
2 1 93
2 1 17
1 2 1000</code></pre>

    <h3>输出 #2</h3>
    <pre><code>89</code></pre>

    <h2>说明/提示</h2>
    <p>1 ≤ S, T ≤ N ≤ 1000，0 ≤ M ≤ 10<sup>5</sup>，1 ≤ K ≤ 1000，1 ≤ L ≤ 100。</p>
    <p>模板</p>

</body>
</html>



```cpp linenums="1" title="第K短路.cpp"

#include <bits/stdc++.h>
using namespace std;

using ll = long long;
const ll INF = (1LL << 62);

struct Edge {
    int to, w;
};

int N, M, S, T, K;
vector<vector<Edge>> g, rg;
vector<ll> h;   // h[u] = u 到 T 的最短距离

// 反向图跑 Dijkstra，预处理启发函数 h[]
void dijkstra() {
    h.assign(N + 1, INF);
    priority_queue<pair<ll, int>, vector<pair<ll, int>>, greater<pair<ll, int>>> pq;

    h[T] = 0;
    pq.push({0, T});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();

        if (d != h[u]) continue;

        for (auto &e : rg[u]) {
            int v = e.to;
            ll nd = d + e.w;
            if (nd < h[v]) {
                h[v] = nd;
                pq.push({nd, v});
            }
        }
    }
}

struct Node {
    ll f, g;
    int u;

    // 小根堆：按 f 从小到大
    bool operator<(const Node &o) const {
        if (f != o.f) return f > o.f;
        return g > o.g;
    }
};

ll astar() {
    dijkstra();

    if (h[S] == INF) return -1;   // S 到不了 T

    vector<int> cnt(N + 1, 0);    // cnt[u]：u 被弹出的次数
    priority_queue<Node> pq;

    // 初始状态：从 S 出发，实际代价 0
    pq.push({h[S], 0, S});

    while (!pq.empty()) {
        Node cur = pq.top();
        pq.pop();

        int u = cur.u;
        ll g = cur.g;

        // 题目要求路径至少包含一条边：
        // 若 S == T，初始空路径不能算作答案，但需要继续扩展出边
        bool emptyPath = (S == T && u == T && g == 0);

        if (!emptyPath) {
            cnt[u]++;

            // T 第 K 次被弹出，当前 g 就是第 K 短路
            if (u == T && cnt[T] == K) return g;

            // 每个点最多弹出 K 次，剪枝
            if (cnt[u] > K) continue;
        }

        for (auto &e : g[u]) {
            int v = e.to;

            if (h[v] == INF) continue;     // v 到不了 T
            if (cnt[v] >= K) continue;     // v 已经弹出 K 次，不再压入

            ll ng = g + e.w;
            ll nf = ng + h[v];
            pq.push({nf, ng, v});
        }
    }

    return -1;   // 第 K 短路不存在
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    cin >> N >> M;

    g.assign(N + 1, {});
    rg.assign(N + 1, {});

    for (int i = 0; i < M; i++) {
        int a, b, l;
        cin >> a >> b >> l;
        g[a].push_back({b, l});    // 正向边
        rg[b].push_back({a, l});   // 反向边
    }

    cin >> S >> T >> K;

    cout << astar() << '\n';
    return 0;
}

```