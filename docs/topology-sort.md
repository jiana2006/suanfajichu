
<div style="text-align:center;">
<img src="../assets/gif/拓扑排序.jpg" style="width:280px; max-width:100%;" alt="拓扑排序"></div>


```cpp title="拓扑排序"
#include <bits/stdc++.h>
using namespace std;

const int N = 1e5 + 10;
const int M = 2 * N;

int h[N], t[M], nxt[M], cnt = 0; // 链式前向星
int in_deg[N];                   // 记录每个点的入度

void add(int a, int b) {
    t[cnt] = b;
    nxt[cnt] = h[a];
    h[a] = cnt++;
}

int main() {
    ios::sync_with_stdio(0); cin.tie(0);
    memset(h, -1, sizeof h);
    
    int n, m;
    cin >> n >> m; // n个点，m条有向边
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        add(u, v);      // 加一条 u -> v 的有向边
        in_deg[v]++;    // v 的入度加 1
    }

    queue<int> q;
    // 1. 第一步：把所有入度为 0 的点放进队列
    for (int i = 1; i <= n; i++) {
        if (in_deg[i] == 0) {
            q.push(i);
        }
    }

    vector<int> topo_order; // 用来存最终的拓扑序列
    
    // 2. 第二步：不断取出队头，删掉它，并更新它指向的点的入度
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        
        topo_order.push_back(u); // 把 u 加入我们的排序结果
        
        // 遍历 u 的所有出边
        for (int e = h[u]; e != -1; e = nxt[e]) {
            int v = t[e];
            in_deg[v]--;         // ★ 核心：把 v 的入度减 1（相当于删掉了 u 指向 v 的这条边）
            
            // 如果 v 的入度变成 0 了，说明它也可以被拿出来了
            if (in_deg[v] == 0) {
                q.push(v);
            }
        }
    }

    // 3. 第三步：检查是否有环（这正是你笔记右下角写的那句）
    if (topo_order.size() == n) {
        // 成功排完了所有点，无环
        for (int x : topo_order) cout << x << " ";
        cout << "\n";
    } else {
        // 没能排完所有点，说明图里有点一直进不去队列（入度一直 > 0），即存在环
        cout << "图中存在环，无法进行拓扑排序！" << endl;
    }

    return 0;
}
```

```cpp title="拓扑排序"

#include <bits/stdc++.h>
using namespace std;

const int N = 1e5 + 10;
const int M = 2 * N;
int h[N], nxt[M], t[M], cnt = 0;
int state[N]; // 0:未访问, 1:正在访问(递归栈中), 2:已访问完成
vector<int> topo;
bool has_cycle = false;

void add(int a, int b) {
    t[cnt] = b;
    nxt[cnt] = h[a];
    h[a] = cnt++;
}

void dfs(int u) {
    state[u] = 1; 
    
    // ★ 结束条件变成 i != -1
    for (int i = h[u]; i != -1; i = nxt[i]) {
        int v = t[i];
        
        if (state[v] == 1) {
            has_cycle = true;
            return;
        } else if (state[v] == 0) {
            dfs(v);
        }
    }
    
    state[u] = 2; 
    topo.push_back(u); 
}

int main() {
    ios::sync_with_stdio(0); cin.tie(0);
    
    // ★ 重要：h 数组初始化为 -1
    memset(h, -1, sizeof h);
    
    int n, m;
    cin >> n >> m;
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        add(u, v); 
    }
    
    for (int i = 1; i <= n; i++) {
        if (state[i] == 0) dfs(i);
    }
    
    if (has_cycle) {
        cout << "有环\n";
    } else {
        reverse(topo.begin(), topo.end()); // 记得逆序
        for (int x : topo) cout << x << " ";
        cout << "\n";
    }
    return 0;
}
```

<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>家谱树（拓扑排序）</title>
</head>
<body>

  <h1>家谱树（拓扑排序）</h1>

  <h2>题目背景</h2>
  <p>
    一个家族人数很多，成员之间的辈分关系十分复杂。现在已知每个人有哪些后代，
    请你整理出一个合理的辈分顺序。
  </p>

  <h2>题目描述</h2>
  <p>
    给定 <var>N</var> 个人之间的后代关系。对于第 <var>i</var> 个人，会给出他的所有后代编号。
  </p>
  <p>
    请你输出一个人员排列，使得对于任意一对有直接或间接前后辈关系的人，
    <strong>后辈一定排在前辈的后面</strong>。
  </p>
  <p>
    换句话说，若 <var>u</var> 是 <var>v</var> 的前辈，则输出序列中 <var>u</var> 必须出现在
    <var>v</var> 之前。
  </p>
  <p>
    如果存在多种合法排列，输出其中任意一种即可。
  </p>

  <h2>输入格式</h2>
  <p>
    第一行包含一个整数 <var>N</var>，表示家族中的人数，满足
    <code>1 &le; N &le; 100</code>。
  </p>
  <p>
    接下来有 <var>N</var> 行。第 <var>i</var> 行描述第 <var>i</var> 个人的后代信息，
    包含若干个整数，表示这些编号的人是第 <var>i</var> 个人的后代。
  </p>
  <p>
    每行以整数 <code>0</code> 结束，表示该人的后代信息描述完毕。
  </p>

  <h2>输出格式</h2>
  <p>
    输出一行，包含 <var>N</var> 个整数，表示一个满足辈分先后关系的排列。
  </p>
  <p>
    如果存在多种答案，输出任意一种即可。
  </p>

  <h2>输入输出样例</h2>

  <h3>输入</h3>
  <pre><code>5
0
4 5 1 0
1 0
5 3 0
3 0</code></pre>

  <h3>输出</h3>
  <pre><code>2 4 5 3 1</code></pre>

  <h2>说明</h2>
  <p>对于样例，可以理解为：</p>
  <ul>
    <li>第 <code>2</code> 个人的后辈包括 <code>4, 5, 1</code>；</li>
    <li>第 <code>3</code> 个人的后辈包括 <code>1</code>；</li>
    <li>第 <code>4</code> 个人的后辈包括 <code>5, 3</code>；</li>
    <li>第 <code>5</code> 个人的后辈包括 <code>3</code>。</li>
  </ul>
  <p>
    输出序列 <code>2 4 5 3 1</code> 中，每个人的后辈都排在该人的后面，
    因此是一个合法答案。其他合法答案也可以被接受。
  </p>

</body>
</html>

```cpp title="家谱树.cpp"
#include<bits/stdc++.h>
using namespace std;
#define endl "\n"
const int N = 105;
const int M = N * N;
int h[N], nxt[M], t[M], cnt;
int d[N];
void add(int a, int b){
	t[cnt] = b;
	nxt[cnt] = h[a];
	h[a] = cnt++; 
}

int main(){
	ios::sync_with_stdio(0);
	cin.tie(0);
	int n;
	cin >> n;

	cnt = 0;
	memset(h, -1, sizeof(h));
	memset(d, 0, sizeof(d));
	for (int i = 1; i <= n; i++){
		int v;
		while(cin >> v && v != 0){
			add(i, v);
			d[v] ++;
		} 
	}
	queue<int> q;
	for (int i = 1; i <= n; i++){
		if(d[i] == 0)
		q.push(i);
	}
	vector<int>o;
	while (!q.empty()){
		int u = q.front();
		q.pop();
		o.push_back(u);
		for (int i = h[u]; i != -1; i = nxt[i]){
			int v = t[i];
			d[v]--;
			if (d[v] == 0){
				q.push(v);
			}
		}
	}
	if (o.size() == n){
		for (int x : o){
			cout << x << " ";
		}
		cout << endl;
	}else{
		cout << "0\n";
	}
	return 0;
}

```