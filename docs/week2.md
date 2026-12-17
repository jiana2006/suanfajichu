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



<div class="admonition info">
<p class="admonition-title">🚧 内容整理中</p>
<p>本周练习：广度优先搜索（BFS）相关题目，整理中。</p>
<p>这一页还在整理，可以先去<a href="../">首页</a>看看其他板块～</p>
</div>

本周主要是图论相关题目，整理中。