<h1>博弈论</h1>
<p>单独出一期博弈论</p>
这个博弈论是关于游戏的理论，它研究了在游戏过程中，两个或多个玩家之间的互动和决策。

<h2>巴什博弈</h2>
<div style="text-align:center;">
<img src="../assets/gif/巴巴博一.jpg" style="width:280px; max-width:100%;" alt="巴巴博一    表情包"></div>


题干是这样的：

小喵和大狗在玩一个游戏，游戏规则如下：

现在有n个石头，小喵和大狗轮流从石头中取走1-m个石头，谁取走最后一个石头的人就是赢家。

小喵先取。

如果小喵赢了小喵会高兴输出：“老鼠洗完头”；

如果大狗赢了小喵会难过输出：“泥肘”；

这是一道博弈论问题。很经典的巴什博弈

如果n%(1+m)=0，那么后手赢。

如果n%(1+m)!=0，那么先手赢。

<div style="text-align:center;">
<img src="../assets/gif/老鼠洗完头.jpg" style="width:280px; max-width:100%;" alt="老鼠洗完头表情包"></div>


```cpp title="巴什博弈代码"
#include<bits/stdc++.h>
using namespace std;

int main()
{
    int n,m;
    cin>>n>>m;
    if(n%(1+m)==0)
    {
        cout<<"泥肘"<<endl;
    }
    else
    {
        cout<<"老鼠洗完头"<<endl;
    }
    return 0;
}
```
作者温馨提示：

题需慢慢写，心急则泥肘。

<div style="text-align:center;">
<img src="../assets/gif/泥肘.jpg" style="width:280px; max-width:100%;" alt="泥肘表情包"></div>

<h2>对称博弈</h2>

<p>这个是巴士博弈的进阶版，其实也比较好想
</p>

<p>有一个 1×n 的棋盘（一排 n 个格子，初始全为空）。两名玩家轮流在空位上放棋子，每个格子最多放一枚。轮到谁无法再放棋子，谁就输（另一方获胜）。双方都采取最优策略。输入一个正整数 n，判断先手是否必胜：先手必胜输出 First，否则输出 Second。</p>
<p>输入格式：一行一个正整数 n。</p>
<p>输出格式：一行一个字符串，First 或 Second。</p>
<p>样例输入：3</p>
<p>样例输出：First</p>
<p>样例输入：4</p>
<p>样例输出：Second</p>
<p>核心思路：这是典型的对称（镜像）策略博弈。当 n 为奇数时，先手先占正中间一格，之后每一步都镜像对手的落子，必胜；当 n 为偶数时，棋盘无中心格，后手镜像先手，先手必败。</p>

代码实现：
```cpp title="对称博弈代码"
#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n;
    cin >> n;
    cout << (n % 2 == 1 ? "First" : "Second") << endl;
    return 0;
}
```

<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>U689195 K. 取石子</title>
</head>
<body>

  <h1>U689195 K. 取石子</h1>

  <p>
    原题链接：
    <a href="https://www.luogu.com.cn/problem/U689195">洛谷 U689195</a>
  </p>
  <p>
    提交入口：
    <a href="https://www.luogu.com.cn/problem/U689195">前往洛谷提交</a>
  </p>

  <h2>题目背景</h2>
  <p>
    <img src="https://cdn.luogu.com.cn/upload/image_hosting/w9rlzf6h.png"
         alt="题目配图">
  </p>

  <h2>题目描述</h2>
  <p>
    桌子上有 <var>n</var> 堆石头，第 <var>i</var> 堆石头里有
    <var>a</var><sub>i</sub> 个石头。
    Alice 和 Bob 轮流操作，Alice 先手。
    每次操作时，当前操作的玩家需要选择<strong>至少一个</strong>石子数为偶数的堆，
    将选中的每一堆均分为两堆。
  </p>
  <p>
    若所有堆的石子数均为奇数，即当前玩家无法进行任何操作，则当前玩家判负。
  </p>
  <p>
    两个人都足够聪明，采取最优策略，请判断谁会获胜。
  </p>

  <h2>输入格式</h2>
  <p>输入一共两行。</p>
  <p>
    第一行一个整数 <var>n</var> 表示石头有几堆，保证 1 ≤ <var>n</var> ≤ 10<sup>3</sup>。
  </p>
  <p>
    第二行 <var>n</var> 个空格隔开的整数
    <var>a</var><sub>i</sub> 表示每堆石头的数量，保证
    1 ≤ <var>a</var><sub>i</sub> ≤ 10<sup>5</sup>。
  </p>

  <h2>输出格式</h2>
  <p>
    如果 Alice 会赢，请输出 <code>Alice</code>，否则输出 <code>Bob</code>。
  </p>

  <h2>输入输出样例 1</h2>

  <h3>输入</h3>
  <pre><code>1
3</code></pre>

  <h3>输出</h3>
  <pre><code>Bob</code></pre>

  <h2>输入输出样例 2</h2>

  <h3>输入</h3>
  <pre><code>2
2 4</code></pre>

  <h3>输出</h3>
  <pre><code>Alice</code></pre>

  <h2>说明与提示</h2>
  <p>
    对于第一个样例，由于 Alice 先手无法操作，所以 Bob 获胜。
  </p>
  <p>
    对于第二个样例，Alice 可以将石子变为 <code>1 1 4</code>，
    此时 Bob 只能变为 <code>1 1 2 2</code>，
    Alice 再操作为 <code>1 1 1 1 1 1</code> 即可获胜。
  </p>

</body>
</html>

```cpp title="取石子代码.cpp"

#include<bits/stdc++.h>
using namespace std;
typedef long long ll;
#define endl "\n"

int main(){
	ios::sync_with_stdio(0);
	cin.tie(0);
	int n;
	cin >> n;
	bool f = false;
	vector<int> a(n, 0);
	for (int i = 0; i < n; i++){
		int a;
		cin >> a;
		int re = 0;
		while (a % 2 == 0){
			re++; 
			a /= 2;
		}
		if (re % 2 == 0){
			f = true;
		}
	}
	if (f) cout << "Bob" << endl;
	else cout << "Alice" << endl;
	
	
	return 0;
}
```

这道题的核心思路是：我们在这堆石头里面，只要找到有一堆石头除以2的次数是奇数，那么先手必胜。