<h1>枚举</h1>
枚举又称穷举法

一般枚举就是枚举所有的可能情况，找到符合条件的情况。因此枚举一般容易超时。

如果枚举的可能情况很多，但是符合条件的情况很少，那么枚举就比较有效。

所以枚举就是暴力求解的一种方法。

问题：给你一个整数x，s(x)=sigma(x)/x;其中sigma(x)是x的所有因子的和。
给出两个整数n,m;（n < x < y ) ;求在[n,m]区间内，s(x)的最大值。

这道题如果我们枚举所有的可能情况，就会超时。

（因为我最开始写这道题就是暴力枚举，其实我写的时候知道会TE但是我不会优化，所以就超时了。因为我当只会一个二分但是二分不大行）

我最开始的代码如下：
```cpp linenums="1" title="枚举.cpp"

#include<bits/stdc++.h>
using namespace std;
double hanshu(int x){
    double res = 0.0;
    for(int i=1;i<=x;i++){
        if(x%i==0){
            res += i;
            if(i!=x/i){
                res += x/i;
            }
        }
    }
    return res/x;
}
int main(){
 int n,m;
 cin>>n>>m;
double maxn = 0.0;
    for(int i=n;i<=m;i++){
      double res = hanshu(i);
        maxn = max(maxn,res);    
    printf("%g\n",maxn);
    return 0;
}
```

很明显，枚举所有的可能情况，就会超时。

这时候我们就需要优化了。这道题我们用倍数枚举来优化。

倍数枚举就是枚举所有的倍数，而不是所有的可能情况。

因为倍数的因子数量较少，所以枚举倍数会更快。

举个例子：


        
<h2>补给</h2>
现在有n个补给站需要补给，每个补给站需要补给的钱数是p[i]，并且去到每个补给站需要s[i]的钱。

现在给你一个整数b，表示你最大的总钱数。但是你现在有一张优惠卷可以在里进行某一次补给时，可

以给你打5折。也就是该次总费用变成了p[i]/2+s[i]。补给其他补给站的费用不变。依旧为p[i]+s[i]。问你最多可以补给多少个补给站。

```cpp linenums="1" title="补给.cpp"
#include<bits/stdc++.h>
using namespace std;
typedef long long ll;
struct node{
	ll p,s,cost,half;	
};
	
int main(){
	int n;
	ll b;
	cin>>n>>b;
	vector<node>a(n);
	for(int i=0;i<n;i++){
		cin>>a[i].p>>a[i].s;
		a[i].cost=a[i].p+a[i].s;
		a[i].half=(a[i].p/2)+a[i].s;
	}
	sort(a.begin(),a.end(),[](node x,node y){
		return x.cost<y.cost;
	});
	vector<ll>pre(n+1,0);
	for(int i=0;i<n;i++){
		pre[i+1]=pre[i]+a[i].cost;
	}
	int ans=0;
	for(int i=0;i<n;i++){
		for(int k=n;k>=1;k--){
			ll total;
			if(k<=i)
			total=pre[k];
			else
			total=pre[k]-a[i].cost+a[i].half;
			if(total<=b){
			ans=max(ans,k);
			break;	
			}			
		}
	}
	cout<<ans<<endl;
	return 0;
}

```
这里我们解释一下sort对于结构体的排序。

sort(a.begin(),a.end(),比较函数);

因为我们是对整个结构体去排序，所以比较函数要写在sort函数后面。

我们定义了一个结构体node，用来存储每个补给站的信息。

struct node{
    ll p,s,cost,half;	
};
这里面这么多变量，我们需要给计算机说明一下我们是按照谁去进行的排序。

```
return x.cost<y.cost;，所以计算机就会按照cost的大小去排序这里面是按照从小到大排序的。
```
如果是从大到小排序，那么就写成：
```
return x.cost>y.cost;
```
这个写法只适用于c++11及以上版本。

之前的写法是：
```
bool cmp(node x,node y){
	return x.cost<y.cost;
}
sort(a.begin(),a.end(),cmp);
```



<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CF886A ACM ICPC</title>
</head>
<body>

  <h1>CF886A ACM ICPC</h1>

  <p>
    原题链接：
    <a href="https://codeforces.com/problemset/problem/886/A">Codeforces 886A</a>
  </p>
  <p>
    提交入口：
    <a href="https://codeforces.com/problemset/submit/886/A">前往 Codeforces 提交</a>
  </p>

  <h2>题目描述</h2>
  <p>
    在一所规模虽小但极具自豪感的高中里，学生们决定赢得 ACM ICPC。
    为了实现这个目标，需要尽可能多地组建三人队伍。
    但由于仅有 6 名学生希望参赛，因此决定恰好组建两支队伍。
  </p>
  <p>
    在一次模拟赛后，第 <var>i</var> 位参赛者获得了分数
    <var>a</var><sub>i</sub>。
    一支队伍的分数定义为该队成员分数之和。
    校方希望知道是否有可能将这六名学生分为两支分数相等的队伍。
    你的任务就是回答这个问题。
  </p>

  <h2>输入格式</h2>
  <p>
    一行包含六个整数
    <var>a</var><sub>1</sub>, <var>a</var><sub>2</sub>, <var>a</var><sub>3</sub>,
    <var>a</var><sub>4</sub>, <var>a</var><sub>5</sub>, <var>a</var><sub>6</sub>
    （0 ≤ <var>a</var><sub>i</sub> ≤ 1000），表示每位参赛者的得分。
  </p>

  <h2>输出格式</h2>
  <p>
    如果可以将参赛者分成两支总分相等的队伍，输出 <code>YES</code>；
    否则输出 <code>NO</code>。
    答案不区分大小写（如 <code>YeS</code> 和 <code>yes</code> 均为合法的表示
    <code>YES</code>）。
  </p>

  <h2>输入输出样例 1</h2>

  <h3>输入</h3>
  <pre><code>1 3 2 1 2 1</code></pre>

  <h3>输出</h3>
  <pre><code>YES</code></pre>

  <h2>输入输出样例 2</h2>

  <h3>输入</h3>
  <pre><code>1 1 1 1 1 99</code></pre>

  <h3>输出</h3>
  <pre><code>NO</code></pre>

  <h2>说明与提示</h2>
  <p>
    在第一个样例中，第一支队伍可以由第 1、第 2 和第 6 位参赛者组成，
    第二支队伍由第 3、第 4 和第 5 位参赛者组成：
    两队分数分别为 1 + 3 + 1 = 2 + 1 + 2 = 5。
  </p>
  <p>
    在第二个样例中，第 6 位参赛者的分数过高：
    他的队伍总分必然会更大，无法使两队分数相等。
  </p>

</body>
</html>

```cpp title="cf886A.cpp"
#include<bits/stdc++.h>
using namespace std;

int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);

    vector<int> a(6);
    int sum = 0;

    for(int i = 0; i < 6; i++){
        cin >> a[i];
        sum += a[i];
    }

    for(int i = 0; i < 6; i++){
        for(int j = i + 1; j < 6; j++){
            for(int k = j + 1; k < 6; k++){
                int s = a[i] + a[j] + a[k];
                if(2 * s == sum){
                    cout << "YES" << endl;
                    return 0;
                }
            }
        }
    }

    cout << "NO" << endl;
    return 0;
}

```