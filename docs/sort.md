排序
这个有很多方法但是我目前用的最多的是sort排序。

sort排序最大的优势就是他是C++内置的函数可以直接使用，别人还在写排序的框架我们用sort就已经排好序了。

sort排序必须依赖于容器这里不同的容器有不同的写法；

先来一个问题：给定n个整数，求它们的排序。

在此之前我忘了一些事情那就是头文件bits/stdc++.h这个头文件包含了大部分的头文件，是竞赛中常用的一个头文件。

在main函数里面可能会看到这样的代码：

ios::sync_with_stdio(0);这个是关闭同步流，使输入输出更快。

cin.tie(0);这个是关闭cin的同步流，使输入更快更快。

cout.tie(0);这个是关闭cout的同步流，使输出更快更快。

其实`cin.tie(0)`和`cout.tie(0)`作用一样，写一个即可。

```cpp linenums="1" title="IO加速示例.cpp"
#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main()
{
    ios::sync_with_stdio(0);
     cin.tie(0);
    int n;
    cin >> n;
    vector<int> a(n);
    for(int i = 0; i < n; i++)
    {
        cin >> a[i];
    }
    sort(a.begin(), a.end());
    for(int i = 0; i < n; i++)
    {
        cout << a[i] << '\n';
    }
    return 0;
}
```
这里sort默认是升序排序的。即从小到大排序。

如果要降序排序，需要在sort函数里面添加一个参数，即greater<int>()。  

也就是sort(a.begin(),a.end(),greater<int>());

这行代码的含义是：对a的元素进行降序排序。即从大到小排序。

<h2>unique</h2>
unique函数的作用是删除容器中重复的元素。
unique函数的返回值是一个迭代器，指向第一个重复元素的位置。
一般这样使用：
```cpp
	sort(nums1.begin(),nums1.end());
	auto it = unique(nums1.begin(),nums1.end());
	nums1.erase(it,nums1.end());
	int shu = nums1.size();
```


如果你学过c语言，那么你一定知道冒泡排序和选择排序以及插入排序。

但是这些排序的复杂度都是O(n^2)，。这些排序不常用。

而sort排序的复杂度是O(nlogn)，。

下面我介绍一下快速排序和桶排序。

快速排序正如他的名字效率比较快。所以他被广泛应用于竞赛中。

快速排序：

快速排序是一种分治算法。

快速排序的基本思想是：

将一个数组分成两个子数组，一个子数组的所有元素都小于等于另一个子数组的所有元素。

然后递归地对这两个子数组进行排序。

举个例子；
```
[5][7][2][8][1][9][6][4][0][3]
```
现在我们要将这个数组排序。

首先我们随便取出一个元素，比如5。记作m

然后将比m小的元素放到一个子数组里，大于等于m的元素放到另一个子数组里。

```
[2][1][0][3]
[7][8][9][6]
```
然后递归地对这两个子数组进行排序。

也就是快速排序就三步走。
1. 选择一个元素m。

2. 将比m小的元素放到一个子数组里，大于等于m的元素放到另一个子数组里。

3. 递归地对这两个子数组进行排序。

我们先来一个简单的快速排序的代码实现。

代码实现如下：

```cpp title="快速排序.cpp"
#include <iostream>
#include <vector>
using namespace std;

vector<int> quick_sort(vector<int> nums)
{
    if (nums.size() <= 1)
        return nums;
    int mid = nums[0];

    vector<int> left, right;
    for (int i = 1; i < nums.size(); i++)
    {
        if (nums[i] < mid)
            left.push_back(nums[i]);
        else
            right.push_back(nums[i]);
    }
    vector<int> res = quick_sort(left);
    res.push_back(mid);
    vector<int> right_res = quick_sort(right);
    res.insert(res.end(), right_res.begin(), right_res.end());

    return res;
}

int main()
{
    vector<int> a = {3,1,4,1,5,9,2,6};
    vector<int> ans = quick_sort(a);

    for (int x : ans)
        cout << x << " ";
    return 0;
}
```
这个是Haskell的快速排序的代码实现。这个不带指针的版本。

虽然没有快速排序那么高效，但是他的代码实现简单。

好，我们来看一下真正的快速排序的代码实现。

```cpp title="快速排序.cpp"
#include<bits/stdc++.h>
using namespace std;
void quick_sort(int *a, int *b)
{
    if (b - a <= 1) return; 
    int *pivot = a;       
    int *left = a;
    int *right = b - 1;
    int val = *pivot;

    while(left < right)
    {
        while(left < right && *right >= val) right--;
        *left = *right;
        while(left < right && *left < val) left++;
        *right = *left;
    }
    *left = val; 
    quick_sort(a, left);
    quick_sort(left + 1, b);
}

int main()
{
    int arr[] = {3,1,4,1,5,9,2,6};
    int n = sizeof(arr)/sizeof(arr[0]);

    quick_sort(arr, arr + n);

    for(int i = 0; i < n; i++)
    {
        cout << arr[i] << " ";
    }
    return 0;
}
```

这里我们写一下结构体的排序。<br>
<h2>结构体排序</h2>

现在我们给定一些数据开始时间和结束时间要求按照持续时长去排序。<br>

```cpp title="结构体排序.cpp"
#include <bits/stdc++.h>
using namespace std;

int main(){

    struct times{
        int begin,end;
        int cha;
    }t[1005];
    int n;
    cin >> n;
    for (int i = 0; i < n; i++)
    {
        cin >> t[i].begin >> t[i].end;
        t[i].cha = t[i].end - t[i].begin;
    }
    sort(t,t+n,[](times a,times b){
        return a.cha > b.cha;
    });
    for (int i = 0; i < n; i++)
    {
        cout << t[i].begin << " " << t[i].end << " " << t[i].cha << '\n';
    }
    return 0;
}

```

这个sort()后面如果是return a.ch > b.ch，那么就是按照持续时长从大到小排序。<br>
如果如果是return a.ch < b.ch，那么就是按照持续时长从小到大排序。<br>

<b>我们练习一下用结构体或者pair去排序。</b><br>
<h2>肥鱼聪明度</h2>
现在在你面前有n个肥鱼每个肥鱼有他的编号和内存体积。<br>
我们规定肥鱼使用的先后顺序是：<br>
1.内存体积大于等于60的肥鱼先使用。超过60的体积越大，优先级越高。<br>
2.体积小于60的肥鱼按照编号先后顺序使用。<br>
现在你需要输出肥鱼使用的先后顺序。只需要输出编号即可。<br>

<div style="text-align:center;">
<img src="../assets/gif/大肥鱼.jpg" style="width:280px; max-width:100%;" alt="大肥鱼表情包"></div>
下面我将写两种写法，一种是用结构体，一种是用pair。<br>

```cpp title="肥鱼聪明度.cpp"
#include<bits/stdc++.h>
using namespace std;

int main(){
	int n;
	cin >> n;
	vector<pair<string,int>>nums(n);
	vector<string>nums2(n);
	int shu = 0;	
	for (int i = 0 ; i< n ;i++){
		string s1;
		int a;
		cin >> s1 >>a;
		if(a>=60){
		nums[i].first=s1; 
		nums[i].second=a;
		shu++;	
		}else {
		 nums2[i] = s1;
		}		
	}
	stable_sort(nums.begin(),nums.end(),[](const pair<string,int>& a,
	const pair<string,int>& b){
		return a.second > b.second;
	});
	for (int i = 0 ; i <shu;i++){
		cout <<nums[i].first<<endl;
	}
	for (int j = 0; j < n ;j++)
	{
		if (!nums2[j].empty()){
			cout << nums2[j]<<endl;
		}
		
	}
	return 0;
}
```


```cpp title="肥鱼聪明度2.cpp"
#include<bits/stdc++.h>
using namespace std;
const int maxn = 105;
struct paidui{
	string s;
	int a;
}v[maxn];
int main(){
	ios::sync_with_stdio(0);
	cin.tie(0);
	int n ;
	cin >>n;
	vector<string>nums(n);
	int shu1 = 0;
	for (int i = 0 ;i < n;i++){
		string s1;
		int shu;
		cin >> s1 >> shu;
		if (shu >= 60){
			v[i].s=s1;
			v[i].a=shu;
			shu1++;
		}else{
			nums[i] = s1;
		}
	}
	stable_sort(v,v+n,[](paidui x,paidui y){
		return x.a > y.a;
	});
	for (int i = 0 ;i < shu1 ; i++){
		cout << v[i].s<<endl;
	}
	for (int i = 0 ; i <n;i++){
		if(!nums[i].empty()){
			cout << nums[i]<<endl;
		}
	}
	
	return 0;
}
```


接下来我们学习一下堆排序：

```cpp title = "堆排序.cpp"

// 对 a[0..n-1] 升序排序：先建大根堆，再逐个把堆顶换到末尾
void siftDown(int a[], int i, int n) {
    while (true) {
        int l = 2 * i + 1, r = 2 * i + 2, mx = i;
        if (l < n && a[l] > a[mx]) mx = l;
        if (r < n && a[r] > a[mx]) mx = r;
        if (mx == i) break;              // 已满足堆性质
        swap(a[i], a[mx]);
        i = mx;                          // 继续向下调整
    }
}

void heapSort(int a[], int n) {
    // 1) 建堆：从最后一个非叶结点开始下沉，O(n)
    for (int i = n / 2 - 1; i >= 0; --i) siftDown(a, i, n);
    // 2) 依次取堆顶放到末尾，堆大小 -1，O(n log n)
    for (int i = n - 1; i > 0; --i) {
        swap(a[0], a[i]);
        siftDown(a, 0, i);
    }
}



```
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<title>合并果子 - 题目</title>
</head>
<body>

<h1>合并果子</h1>

<p><strong>题目描述</strong></p>

<p>在一个果园里，多多已经将所有的果子打了下来，而且按果子的不同种类分成了不同的堆。多多决定把所有的果子合成一堆。</p>

<p>每一次合并，多多可以把两堆果子合并到一起，消耗的体力等于两堆果子的重量之和。可以看出，所有的果子经过 <code>n-1</code> 次合并之后，就只剩下一堆了。多多在合并果子时总共消耗的体力等于每次合并所耗体力之和。</p>

<p>因为还要花大力气把这些果子搬回家，所以多多在合并果子时要尽可能地节省体力。假定每个果子重量都为 <code>1</code>，并且已知果子的种类数和每种果子的数目，你的任务是设计出合并的次序方案，使多多耗费的体力最少，并输出这个最小的体力耗费值。</p>

<p>例如有 <code>3</code> 种果子，数目依次为 <code>1, 2, 9</code>。可以先将 <code>1</code>、<code>2</code> 堆合并，新堆数目为 <code>3</code>，耗费体力为 <code>3</code>。接着，将新堆与原先的第三堆合并，又得到新的堆，数目为 <code>12</code>，耗费体力为 <code>12</code>。所以多多总共耗费体力 <code>= 3 + 12 = 15</code>。可以证明 <code>15</code> 为最小的体力耗费值。</p>

<h2>输入格式</h2>

<p>共两行。</p>

<p>第一行是一个整数 <code>n</code>（<code>1 ≤ n ≤ 10<sup>4</sup></code>），表示果子的种类数。</p>

<p>第二行包含 <code>n</code> 个整数，用空格分隔，第 <code>i</code> 个整数 <code>a<sub>i</sub></code>（<code>1 ≤ a<sub>i</sub> ≤ 2 × 10<sup>4</sup></code>）是第 <code>i</code> 种果子的数目。</p>

<h2>输出格式</h2>

<p>一个整数，也就是最小的体力耗费值。输入数据保证这个值小于 <code>2<sup>31</sup></code>。</p>

<h2>样例</h2>

<h3>输入</h3>
<pre><code>3
1 2 9</code></pre>

<h3>输出</h3>
<pre><code>15</code></pre>

<h2>提示</h2>

<ul>
<li>每次应取出当前重量最小的两堆进行合并，可用小根堆维护。</li>
<li>时间复杂度为 <code>O(n log n)</code>。</li>
<li>答案可能超过 <code>int</code> 范围，建议使用 <code>long long</code>。</li>
</ul>

</body>
</html>


```cpp title = "合并果子.cpp"

#include<bits/stdc++.h>
using namespace std;
typedef long long ll;
#define endl '\n'

int main(){
	ios::sync_with_stdio(0);
	cin.tie(0);
	
	int n;
	cin >> n;
	
	priority_queue<int, vector<int>, greater<int>> pq;
	
	for (int i = 0; i < n; i++){
		int x;
		cin >> x;
		
		pq.push(x);
	}
	
	ll ans = 0;
	
	while (pq.size() > 1){
		int a = pq.top();
		pq.pop();
		int b = pq.top();
		pq.pop();
		
		ans += a + b;
		pq.push(a + b);
	}
	
	cout << ans << endl;
	
	return 0;
}

```

这里解释一下为啥还要将合并后的堆重新入队，而不是直接输出答案。

因为合并产生的新的堆，本身还是一堆果子，后面还要继续参与合并。

<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<title>中位数 - 题目</title>
</head>
<body>

<h1>中位数</h1>

<p><strong>题目描述</strong></p>

<p>给出一个长度为 <code>N</code> 的非负整数序列 <code>A<sub>i</sub></code>，对于所有 <code>1 ≤ k ≤ (N+1)/2</code>，输出 <code>A<sub>1</sub>, A<sub>3</sub>, …, A<sub>2k-1</sub></code> 的中位数。即前 <code>1, 3, 5, …</code> 个数的中位数。</p>

<h2>输入格式</h2>

<p>第 <code>1</code> 行为一个正整数 <code>N</code>，表示了序列长度。</p>

<p>第 <code>2</code> 行包含 <code>N</code> 个非负整数 <code>A<sub>i</sub></code>（<code>A<sub>i</sub> ≤ 10<sup>9</sup></code>）。</p>

<h2>输出格式</h2>

<p>共 <code>(N+1)/2</code> 行，第 <code>i</code> 行为 <code>A<sub>1</sub>, A<sub>3</sub>, …, A<sub>2k-1</sub></code> 的中位数。</p>

<h2>样例</h2>

<h3>输入</h3>
<pre><code>7
1 3 5 7 9 11 6</code></pre>

<h3>输出</h3>
<pre><code>1
3
5
6</code></pre>

<h2>提示</h2>

<ul>
<li>中位数定义为：将序列按升序排列后位于中间位置的数。当序列长度为奇数时，中位数是唯一确定的；当长度为偶数时，通常取中间两个数的平均值。本题只在奇数时刻输出，因此中位数唯一。</li>
<li><code>N ≤ 100000</code>，<code>A<sub>i</sub> ≤ 10<sup>9</sup></code>。</li>
<li>可用<strong>对顶堆</strong>维护：大根堆存较小的一半，小根堆存较大的一半，保证两堆大小差不超过 1，奇数时刻输出大根堆堆顶。</li>
<li>时间复杂度为 <code>O(N log N)</code>。</li>
</ul>

</body>
</html>

```cpp title = "中位数.cpp"

#include<bits/stdc++.h>
using namespace std;
typedef long long ll;
#define endl '\n'

int main(){
    ios::sync_with_stdio(0);
    cin.tie(0);

    priority_queue<int> bpq;                                // 大根堆：存小半边
    priority_queue<int, vector<int>, greater<int>> spq;     // 小根堆：存大半边

    int n;
    cin >> n;

    for (int i = 0; i < n; i++){
        int x;
        cin >> x;

        if(bpq.empty() || x <= bpq.top()) bpq.push(x);
        else                              spq.push(x);

        // ✅ bpq 太多 → 搬去 spq
        if(bpq.size() > spq.size() + 1){
            spq.push(bpq.top());
            bpq.pop();
        }
        // ✅ spq 太多 → 搬去 bpq
        if(spq.size() > bpq.size()){
            bpq.push(spq.top());
            spq.pop();
        }

        if(!(i & 1)) cout << bpq.top() << endl;
    }

    return 0;
}

```