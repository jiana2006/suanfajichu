<h1>并查集</h1>
<p>并查集是一种非常强大的数据结构，它可以快速地合并和查询两个元素是否所属同一个集合。</p>

<div style="text-align:center;">
<img src="../assets/gif/并查集3.jpg" style="width:280px; max-width:100%;" alt="并查集"></div>


<div style="text-align:center;">
<img src="../assets/gif/并查集2.jpg" style="width:280px; max-width:100%;" alt="并查集"></div>


<div style="text-align:center;">
<img src="../assets/gif/并查集1.jpg" style="width:280px; max-width:100%;" alt="并查集"></div>
```
public class Code01_UnionFindNowCoder {
    public static int MAXN = 1000001;
    public static int[] father = new int[MAXN];
    public static int[] size = new int[MAXN];
    public static int[] stack = new int[MAXN];
    public static int n;
   1. public static void build(){
        for(int i=0;i<=n;i++){
            father[i]=i;//初始时每个节点都是自己的父节点，大小为1的集合
            size[i]=1;
        }
    }
    //i号节点，往上一直查找，找到代表节点返回！
   2. public static int find(int i){
        //沿途收集了几个节点（size）
        int size=0;
        while(i!=father[i]){
            stack[size++]=i;
            i=father[i];
        }
        //沿途结点收集好了，i已经跳到代表节点了，需要将沿途结点的父节点都指向代表节点！
        while(size>0){
            father[stack[--size]] = i;
        }
        return i;
    }
    public static boolean isSameSet(int x,int y){
        return find(x)==find(y);
    }
//合并两个集合  
    public static void union(int x,int y){
        int fx=find(x);
        int fy=find(y);
        if(fx!=fy){
            if(size[fx] >= size[fy]){
                size[fx] += size[fy];
                father[fy] = fx;
            }else{
             size[fy]+=size[fx];
            father[fx]=fy;
              
            }
            
        }
    }
}       
```  
2.可以用下面的图片表示：

<div style="text-align:center;">
<img src="../assets/gif/并查集.jpg" style="width:280px; max-width:100%;" alt="并查集"></div>



<h2>群岛联通计划</h2>
题目描述:

某海域有 n 座岛屿，编号从 1 到 n。经过调查，目前已经建成了 m 座跨海大桥，每座桥直接连接了两座岛屿。

为了方便居民往来，政府希望最终任意两座岛屿之间都能通过已有或新建的桥梁互相到达。注意：不要求两座岛屿之间有一座直达的桥，只要经过若干座桥可以到达即可。

请你计算：最少还需要新建多少座跨海大桥？

注意：两座岛屿之间可能已经建有多座桥。

输入格式:
输入包含若干组测试数据。

每组测试数据的第一行给出两个用空格隔开的正整数 n 和 m，分别表示岛屿数量和已有桥梁数量。

接下来的 m 行，每行给出两个用空格隔开的正整数 u 和 v，表示岛屿 u 和岛屿 v 之间已经有一座桥直接相连。岛屿编号从 1 到 n。
输入数据的最后一行只有一个整数 0，表示测试数据结束。

输入：

```
4 2
1 3
4 3
3 3
1 2
1 3
2 3
5 2
1 2
3 5
999 0
0
```
输出：
```
1
0
2
998
```

代码实现：

```cpp linenums="1" title="群岛联通计划.cpp"
#include <bits/stdc++.h>
using namespace std;
const int N = 1005;
int fa[N];
void init(int n){
	for (int i = 1 ; i <= n ;i++){
		fa[i] = i;
	}
}
int find(int x){
	if (fa[x] == x)return x;
	return fa[x] = find(fa[x]);
}
void merge(int x , int  y){
	int fx = find(x);
	int fy = find(y);
	if (fx != fy){
		fa[fx] = fy;
	}
}
int main(){
	ios::sync_with_stdio(0);
	cin.tie(0);
	int n , m ;
	while (cin >> n && n != 0){
		cin >> m;
		init(n);
		for (int i = 0 ; i < m ; i++){
			int u , v;
			cin >> u >> v;
			merge(u,v);
		}
		int cnt = 0;
		for (int i = 1 ; i <= n ; i++){
			if (find(i) == i)cnt++;
		}
		cout << cnt - 1 << "\n";
	}	
	return 0;
}
```

我来解释一下代码：

我们最开始时，每个岛屿都是自己的父节点，大小为1的集合。
也就是写的init函数。

后面find函数是查找节点x的代表节点，也就是x所属的集合的代表节点。
find就是从x出发，沿着fa[x]一直查找，直到找到代表节点。返回代表节点。
我们假设现在并查集长这样:
```
1 -> 2 -> 3 -> 4
               ↑
              4 是根，fa[4] = 4
```
现在调用find(1)，
```
find(1)
  1 不是根，fa[1] = 2
  去找 find(2)
    find(2)
      2 不是根，fa[2] = 3
      去找 find(3)
        find(3)
          3 不是根，fa[3] = 4
          去找 find(4)
            find(4)
              4 是根，fa[4] == 4
              返回 4
          返回 4，同时 fa[3] = 4
      返回 4，同时 fa[2] = 4
  返回 4，同时 fa[1] = 4
```
最终返回4，并且将路径上的所有节点都被直接挂到4下面。

merge函数是建图，合并已有道路，合并两个集合，将x所属的集合合并到y所属的集合中。
通过find函数，我们可以知道x和y是否所属同一个集合。



我们再来写一题：

<h2>星港联通</h2>

<h2>题目背景</h2>
<p>某星际联盟在边境星域建立了若干星港，用于飞船补给和物资运输。然而一场陨石风暴摧毁了所有星港之间的航路，联盟必须逐步修复这些航路。</p>

<h2>题目描述</h2>
<p>已知边境星域共有 <code>N</code> 个星港，编号从 <code>1</code> 到 <code>N</code>，以及 <code>M</code> 条被摧毁的航路。每条航路是双向的，连接两个星港。</p>
<p>联盟派出了若干支工程队同时施工，并告诉你每条航路预计在时间 <code>t</code> 修复完成。航路一旦修复完成，飞船即可立即通过该航路往返两个星港。</p>
<p>请你计算：<strong>最早在哪个时刻，任意两个星港之间都能互相到达？</strong></p>
<p>注意：两个星港之间不一定需要直飞航路，只要经过若干条已修复的航路可以互相到达即可。</p>

<h2>输入格式</h2>
<p>第 <code>1</code> 行两个正整数 <code>N, M</code>，分别表示星港数量和航路数量。</p>
<p>下面 <code>M</code> 行，每行三个正整数 <code>x, y, t</code>，表示星港 <code>x</code> 与星港 <code>y</code> 之间的航路将在时刻 <code>t</code> 修复完成。</p>

<h2>输出格式</h2>
<p>输出一个整数：</p>
<ul>
  <li>如果存在最早时刻，使任意两个星港都能互相到达，输出该时刻；</li>
  <li>如果所有航路都修复完成后，仍存在两个星港无法互相到达，输出 <code>-1</code>。</li>
</ul>

<h2>输入输出样例 #1</h2>

<h3>输入 #1</h3>
<pre><code>4 4
1 2 6
1 3 4
1 4 5
4 2 3</code></pre>

<h3>输出 #1</h3>
<pre><code>5</code></pre>

<h2>说明/提示</h2>

<h3>样例解释</h3>
<p>按修复时间排序：</p>
<table>
  <thead>
    <tr><th>时刻</th><th>修复的航路</th></tr>
  </thead>
  <tbody>
    <tr><td>3</td><td>4 — 2</td></tr>
    <tr><td>4</td><td>1 — 3</td></tr>
    <tr><td>5</td><td>1 — 4</td></tr>
    <tr><td>6</td><td>1 — 2</td></tr>
  </tbody>
</table>
<ul>
  <li>时刻 3 后，<code>{4, 2}</code>、<code>{1}</code>、<code>{3}</code> 三个连通块；</li>
  <li>时刻 4 后，<code>{4, 2}</code>、<code>{1, 3}</code> 两个连通块；</li>
  <li>时刻 5 后，航路 <code>1—4</code> 修复，四个星港通过 <code>3—1—4—2</code> 全部连通。</li>
</ul>
<p>因此最早时刻为 <code>5</code>。</p>

<h3>数据规模与约定</h3>
<ul>
  <li><code>1 ≤ x, y ≤ N ≤ 10^3</code></li>
  <li><code>1 ≤ M, t ≤ 10^5</code></li>
</ul>

</body>


```cpp linenums="1" title="星港联通.cpp"
#include <bits/stdc++.h>
using namespace std;

const int N = 1010;
int fa[N];

void init(int n){
    for(int i = 1; i <= n; i++){
        fa[i] = i;
    }
}

int find(int x){
    if(fa[x] == x) return x;
    return fa[x] = find(fa[x]);   // 路径压缩
}

// 返回 true 表示成功合并了两个不同连通块
bool merge(int x, int y){
    int fx = find(x);
    int fy = find(y);
    if(fx == fy) return false;
    fa[fx] = fy;
    return true;
}

struct Edge{
    int u, v, t;
};

int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);

    int n, m;
    cin >> n >> m;

    vector<Edge> edges(m);
    for(int i = 0; i < m; i++){
        cin >> edges[i].u >> edges[i].v >> edges[i].t;
    }

    // 按修复时间从小到大排序
    sort(edges.begin(), edges.end(), [](const Edge &a, const Edge &b){
        return a.t < b.t;
    });

    init(n);

    if(n == 1){
        cout << 0 << "\n";
        return 0;
    }

    int cnt = n;  // 连通块数量

    for(int i = 0; i < m; i++){
        if(merge(edges[i].u, edges[i].v)){
            cnt--;
            if(cnt == 1){
                cout << edges[i].t << "\n";
                return 0;
            }
        }
    }

    cout << -1 << "\n";
    return 0;
}

```
通过这几题我们可以发现，一些代码是通用的，我们可以将其提取出来，形成一个模板。

这里我们写一下并查集的模板：

```cpp linenums="1" title="并查集模板.cpp"
#include<bits/stdc++.h>
using namespace std;

int p[200010];
int n, m; 

int find(int x) {
	if(x != p[x]) p[x] = find(p[x]);
	return p[x];
}

int main(){
	ios::sync_with_stdio(0);
	cin.tie(0);
	
	cin >> n >> m;
	for(int i = 1; i <= n; i ++) p[i] = i;
	
	for(int i = 0; i < m; i ++) {
		int a, b;
		cin >> a >> b;
		p[find(a)] = find(b);
	}
	vector<int> v;
	for(int i = 1; i <= n; i ++) {
		if(find(i) == i) {
			v.push_back(i);
		}
	}
	cout << v.size() - 1 << '\n'; 
	for(int i = 0; i < v.size() - 1; i ++) {
		cout << v[i] << ' ' << v[i + 1];
		cout << '\n';
	}
	
	return 0;
}
```

find 函数：找根 + 路径压缩

```
if (x != p[x]) {          // 如果 x 不是根
    p[x] = find(p[x]);    // 递归找到根，把 x 直接挂到根下（路径压缩）
}
return p[x];              // 返回根


作用：

1.找根：一路沿着 p[x] 往上，直到 p[x] == x，那个就是集合代表。

2.路径压缩：在递归返回的路上，把路径上每个节点的父亲直接改成根，让树变"扁"，以后查得更快。

例子：若结构是 1 → 2 → 3 → 4(根)，调 find(1) 后变成 1 → 4、2 → 4、3 → 4，下次查一步到位。

⚠️ 常见坑：如果只写 return find(p[x]); 而不写 p[x] = ...，就没压缩效果，可能退化成 O(n)。

```

初始化：
```
for(int i = 1; i <= n; i ++) p[i] = i;

```

合并：

```
for(int i = 0; i < m; i ++) {
    int a, b;
    cin >> a >> b;
    p[find(a)] = find(b);
}

find(a) 找到 a 所在集合的根 ra；

find(b) 找到 b 所在集合的根 rb；

p[ra] = rb：把 ra 挂到 rb 下面，两个集合就合成了一个。

```

其实p[find(a)] = find(b) 就等于

```
void merge(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return;
    p[ra] = rb;              // 和 p[find(a)] = find(b) 完全等价
    // 还可以顺便加 sz 更新
}

// 主函数里：
cin >> a >> b;
merge(a, b);

```


<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<title>P1551 亲戚</title>
</head>
<body>

<h1>P1551 亲戚</h1>

<h2>题目描述</h2>
<p>
若某个家族人员过于庞大，要判断两个是否是亲戚，确实还很不容易，现在给出某个亲戚关系图，求任意给出的两个人是否具有亲戚关系。
</p>
<p>
规定：<code>x</code> 和 <code>y</code> 是亲戚，<code>y</code> 和 <code>z</code> 是亲戚，那么 <code>x</code> 和 <code>z</code> 也是亲戚。如果 <code>x</code>，<code>y</code> 是亲戚，那么 <code>x</code> 的亲戚都是 <code>y</code> 的亲戚，<code>y</code> 的亲戚也都是 <code>x</code> 的亲戚。
</p>

<h2>输入格式</h2>
<p>
第一行：三个整数 <code>n, m, p</code>（<code>n, m, p ≤ 5000</code>），分别表示有 <code>n</code> 个人，<code>m</code> 个亲戚关系，询问 <code>p</code> 对亲戚关系。
</p>
<p>
以下 <code>m</code> 行：每行两个数 <code>M_i</code>，<code>M_j</code>，<code>1 ≤ M_i, M_j ≤ n</code>，表示 <code>M_i</code> 和 <code>M_j</code> 具有亲戚关系。
</p>
<p>
接下来 <code>p</code> 行：每行两个数 <code>P_i, P_j</code>，询问 <code>P_i, P_j</code> 是否具有亲戚关系。
</p>

<h2>输出格式</h2>
<p>
<code>p</code> 行，每行一个 <code>Yes</code> 或 <code>No</code>。表示第 <code>i</code> 个询问的答案为"具有"或"不具有"亲戚关系。
</p>

<h2>输入输出样例 #1</h2>

<h3>输入 #1</h3>
<pre><code>6 5 3
1 2
1 5
3 4
5 2
1 3
1 4
2 3
5 6
</code></pre>

<h3>输出 #1</h3>
<pre><code>Yes
Yes
No
</code></pre>

</body>
</html>

```cpp linenums="1" title="亲戚.cpp"
#include<bits/stdc++.h>
using namespace std;
typedef long long ll;
#define endl "\n"

const int N = 5e3 + 10;
int p[N];

int find(int x){
	if(x != p[x]) p[x] = find(p[x]);
	return p[x];
}

int main(){
	ios::sync_with_stdio(0);
	cin.tie(0);
	int n, m, q;
	cin >> n >> m >> q;
	for (int i = 1; i <= n; i++) p[i] = i;
	
	for (int i = 0; i < m; i++){
		int a, b;
		cin >> a >> b;
		p[find(a)] = find(b);
	}	
	
	for (int i = 0; i < q; i++){
		int x, y;
		cin >> x >> y;
		if (find(x) == find(y)) cout << "Yes" << endl;
		else cout << "No" << endl;
	}
	
	return 0;
}
```


<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>P3367 【模板】并查集</title>
</head>
<body>

  <h1>P3367 【模板】并查集</h1>

  <h2>题目背景</h2>
  <p>
    <strong>本题数据范围已经更新到 1 ≤ N ≤ 2×10<sup>5</sup>，1 ≤ M ≤ 10<sup>6</sup>。</strong>
  </p>

  <h2>题目描述</h2>
  <p>
    如题，现在有一个并查集，你需要完成合并和查询操作。
  </p>

  <h2>输入格式</h2>
  <p>
    第一行包含两个整数 <em>N</em>, <em>M</em>，表示共有 <em>N</em> 个元素和 <em>M</em> 个操作。
  </p>
  <p>
    接下来 <em>M</em> 行，每行包含三个整数 <em>Z<sub>i</sub></em>, <em>X<sub>i</sub></em>, <em>Y<sub>i</sub></em>。
  </p>
  <ul>
    <li>当 <em>Z<sub>i</sub></em> = 1 时，将 <em>X<sub>i</sub></em> 与 <em>Y<sub>i</sub></em> 所在的集合合并。</li>
    <li>当 <em>Z<sub>i</sub></em> = 2 时，输出 <em>X<sub>i</sub></em> 与 <em>Y<sub>i</sub></em> 是否在同一集合内，是的输出 <code>Y</code>；否则输出 <code>N</code>。</li>
  </ul>

  <h2>输出格式</h2>
  <p>
    对于每一个 <em>Z<sub>i</sub></em> = 2 的操作，都有一行输出，每行包含一个大写字母，为 <code>Y</code> 或者 <code>N</code>。
  </p>

  <h2>输入输出样例 #1</h2>

  <h3>输入 #1</h3>
  <pre><code>4 7
2 1 2
1 1 2
2 1 2
1 3 4
2 1 4
1 2 3
2 1 4</code></pre>

  <h3>输出 #1</h3>
  <pre><code>N
Y
N
Y</code></pre>

  <h2>说明/提示</h2>
  <p>对于 15% 的数据，<em>N</em> ≤ 10，<em>M</em> ≤ 20。</p>
  <p>对于 35% 的数据，<em>N</em> ≤ 100，<em>M</em> ≤ 10<sup>3</sup>。</p>
  <p>对于 50% 的数据，1 ≤ <em>N</em> ≤ 10<sup>4</sup>，1 ≤ <em>M</em> ≤ 2×10<sup>5</sup>。</p>
  <p>
    对于 100% 的数据，1 ≤ <em>N</em> ≤ 2×10<sup>5</sup>，1 ≤ <em>M</em> ≤ 10<sup>6</sup>，
    1 ≤ <em>X<sub>i</sub></em>, <em>Y<sub>i</sub></em> ≤ <em>N</em>，<em>Z<sub>i</sub></em> ∈ {1, 2}。
  </p>

</body>
</html>

```cpp title="并查集.cpp"

#include<bits/stdc++.h>
using namespace std;
#define endl "\n"
typedef long long ll;

int n, m;
const int N = 2e5 + 10;
int p[N];

int find(int x){
	if(x != p[x]) p[x] = find(p[x]);
	return p[x];	
}
int main(){
	ios::sync_with_stdio(0);
	cin.tie(0);
	
	cin >> n >> m;
	for (int i = 1; i <= n; i++) p[i] = i;
	
	for (int i = 0; i < m; i++){
		
		int a, b, c;
		cin >> a >> b >> c;
		
		if (a == 1)
		p[find(b)] = find(c);
		
		if (a == 2)
		{
			if (find(b) == find(c)){
				cout << "Y" << endl;
			}else{
				cout << "N" << endl;
			}
		}
	} 
		
	return 0;
}

```

<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<title>连通块统计</title>
</head>
<body>

<h1>连通块统计</h1>

<h2>题目描述</h2>
<p>
有 <code>n</code> 座城市，编号为 <code>1, 2, …, n</code>。初始时，城市之间没有道路。
</p>
<p>
接下来的 <code>m</code> 天中，每天会修建一条连接两座城市的双向道路。
</p>
<p>
如果一组城市中的任意两座城市都可以通过已有道路互相到达，并且这组城市无法通过已有道路到达组外的城市，那么这组城市构成一个<strong>连通块</strong>。单独的一座城市也可以构成一个连通块。
</p>
<p>
请你在每天修建完道路后，输出：
</p>
<ul>
<li>当前的连通块数量。</li>
<li>当前最大的连通块包含的城市数量。</li>
</ul>

<h2>输入</h2>
<p>
第一行包含两个整数 <code>n, m</code>，分别表示城市数量和修建道路的天数。
</p>
<p>
接下来 <code>m</code> 行，每行包含两个整数 <code>a, b</code>，表示当天修建一条连接城市 <code>a</code> 和城市 <code>b</code> 的双向道路。
</p>

<h2>输出</h2>
<p>
输出 <code>m</code> 行。
</p>
<p>
第 <code>i</code> 行包含两个整数，分别表示修建完第 <code>i</code> 条道路后的连通块数量，以及最大连通块包含的城市数量。
</p>

<h2>样例输入</h2>
<pre><code>5 4
1 2
3 4
2 3
1 4</code></pre>

<h2>样例输出</h2>
<pre><code>4 2
3 2
2 4
2 4</code></pre>

<h2>提示</h2>
<ul>
<li>第一天后，连通块为 <code>{1,2}</code>、<code>{3}</code>、<code>{4}</code>、<code>{5}</code>，共 4 个，最大大小为 2。</li>
<li>第二天后，连通块为 <code>{1,2}</code>、<code>{3,4}</code>、<code>{5}</code>，共 3 个，最大大小为 2。</li>
<li>第三天后，连通块为 <code>{1,2,3,4}</code>、<code>{5}</code>，共 2 个，最大大小为 4。</li>
<li>第四天修建的道路连接了已经能够互相到达的两座城市，因此连通块数量和最大连通块大小均不变。</li>
</ul>

<h2>数据范围</h2>
<ul>
<li><code>1 ≤ n ≤ 10<sup>5</sup></code></li>
<li><code>1 ≤ m ≤ 2 × 10<sup>5</sup></code></li>
<li><code>1 ≤ a, b ≤ n</code></li>
</ul>

</body>
</html>

```cpp title="连通块统计.cpp"
#include<bits/stdc++.h>
using namespace std;
typedef long long ll;
#define endl '\n'
const int N = 2e5 + 10;
int p[N], q[N];
int n, m;

int find(int x){
    if(x != p[x]){
        p[x] = find(p[x]);
    }
    return p[x];
}


int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);

    cin >> n >> m;

    for (int i = 1; i <= n; i++) p[i] = i;
    for (int i = 1; i <= n; i++) q[i] = 1;

	int re = n;
	int res = 1;
    for (int i = 1; i <= m; i++){
        int a, b;
        cin >> a >> b;
       
       	int na = find(a);
       	int nb = find(b);
       	
       	if(na != nb){
       		
       		if(q[na] < q[nb]) swap(na, nb);
       			p[nb] = na;
			  	q[na] += q[nb];
			  	
			  	re--;
			  	res = max(res, q[na]);
       		
		   }
			cout << re << " " << res << endl;
	}
    return 0;
}


```

这里解释一下最后的一点：

第 1 行：p[nb] = na;
并查集里，每个集合是一棵树，p[x] 指向 x 的父节点，根节点 p[根] = 根。

两个集合要合并，就是把一棵树的根挂到另一棵树的根下面。

p[nb] = na 的意思是：让 nb 这个根不再是根，它的父节点改成 na。这样 nb 整个集合就接到了 na 下面，两个集合变成一棵树，na 成为新根。

相当于：小公司的老板 nb 现在向大公司的老板 na 汇报，两家合成一家，na 当老大。

第 2 行：q[na] += q[nb];
q[根] 存的是这个集合里有多少个城市。

合并后，新集合的大小 = 原来 na 集合的大小 + 原来 nb 集合的大小。

因为新根是 na，所以只更新 q[na] 就行。q[nb] 不用管了——nb 已经不是根了，以后也没人会去查 q[nb]。

相当于：大公司 3 人 + 小公司 2 人 = 新公司 5 人，记在老板 na 名下。

第 3 行：re--;
re 是当前连通块数量。

两个原本独立的连通块，现在合成一个，所以连通块数量减少 1。

初始有 n 个城市各自独立，re = n。每成功合并一次就 re--，合并 n-1 次后 re 变成 1，就是全部连通。

注意：这行在 if(na != nb) 里面。如果 na == nb（a、b 本来就连通），说明这条边是多余的环边，连通块数不变，所以不执行 re--。

第 4 行：res = max(res, q[na]);
res 是目前为止出现过的最大连通块大小。

合并后新集合大小是 q[na]，它可能比之前的最大值 res 更大，也可能更小。

如果更大：res 更新成 q[na]；

如果更小：res 保持不变。

所以取 max。

注意：因为连通块只会合并、不会拆分，q[na] 这个值本身是单调不减的，但其实中途合并出来的某个块可能不是全局最大（比如先合出一个 3，后来又合出一个 2，3 还是最大）。所以必须用 max 记录历史最大值，不能直接用当前的 q[na]。