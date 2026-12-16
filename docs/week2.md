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

const int maxn = 5010;
const int INF = 1e6;

ll g[maxn][maxn];
ll dist[maxn];
bool vis[maxn];

void dijkstra(int s, int n){
	fill(dist, dist + n + 1, INF);
	fill(vis, vis + n + 1, false);
	
	dist[s] = 0;
	
	for (int it = 0; it < n; it++){
		int u = -1;
		for (int i = -1; i <= n; i++){
			if(!vis[i] && (u == -1 || dist[i] < dist[u]))
			u = i;
		}
		if(u == -1 || dist[u] >= INF / 2) break;
		vis[u] = true;
		
		for (int v = 1; v <= n; v++){
			if(!vis[v] && g[u][v] < INF / 2){
				if(dist[v] > dist[u] + g[u][v])
				dist[v] = dist[u] + g[u][v];
			}
		}
		
	}	
}

int main(){
	ios::sync_with_stdio(0);
	cin.tie(0);
	
	int n, m, s, t;
	cin >> n >> m >> s >> t;
	
	for (int i = 1; i <= n; i++){
		for (int j = 1; j <= n; j++){
			g[i][j] = (i == j ? 0 : INF);
		}
	}
	
	for (int i = 0; i < m; i++){
		int u, v;
		ll w;
		cin >> u >> v >> w;
		g[u][v] = min(g[u][v], w);
		g[v][u] = min(g[v][u], w);
	}
	
	dijkstra(s, n);
		
	cout << (dist[t] >= INF / 2 ? -1 : dist[t]) << endl;
	
	return 0;
}
```


dijkstra堆优化版：O(mlogn)

```cpp title = "dijkstra堆优化版 代码"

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