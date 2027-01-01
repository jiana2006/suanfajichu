<h1>数学公式</h1>
<h2>位数</h2>
我们平时在写一个数，要获得他的位数时。
我们可以使用log10函数来获得一个数的位数。

```cpp
int digit=log10(a)+1;
```

<h2>三角形面积</h2>

这里给大家科普一下几个三角形面积的公式。

1. 用坐标公式：s = 1/2|x1*（y2-y3）+x2*（y3-y1）+x3*（y1-y2）|

2. 用海伦公式：记半周长为p，p=(a+b+c)/2，面积为s，则s = √|p（p-a）（p-b）（p-c）|

3. 用三角函数公式：s = 1/2*a*b*sin(∠ABC)


<h2>裴蜀定理</h2>

平面上的一条直线用方程Ax+By+C=0表示。你要找到这条直线上任意一点，其坐标是整数范围为（-5e18,5e18）。或者这些点不存在。

输入：

第一行包含三个整数A,B和C（-2e9<=A,B,C<=2e9）。题目保证A<sup>2</sup>+B<sup>2</sup>>0。

输出：

如果存在整数解，输出一个整数解(x,y)。没有整数解就输出"-1"。

样例：

```
2 5 3 
```

输出：

```
6 -3
```



```cpp linenums="1" title="裴蜀定理.cpp"

#include<bits/stdc++.h>

using namespace std;

typedef long long ll;

ll exgcd(ll a, ll b, ll &x, ll &y){
    if(b == 0){
        x = 1;
        y = 0;
        return a;
    }
    ll x1, y1;
    ll d = exgcd(b, a % b, x1, y1);
   
    x = y1;
    y = x1 - a / b * y1;
    return d;
}
int main(){

    ios::sync_with_stdio(false);
    cin.tie(0);

    int a, b, c;
    cin >> a >> b >> c;
    
    if(a == 0){
        if(c % b != 0){
            cout << -1;
        }else{
            cout << 0 << ' ' << -c / b;
        }
        return 0;
    }
    
    if(b == 0){
        if(c % a != 0){
            cout << -1;
        }else{
            cout << -c / a << ' ' << 0;
        }
        return 0;
    }

    ll x, y;
    ll g = exgcd(llabs(a), llabs(b), x, y);
    if(a < 0) x = -x;
    if(b < 0) y = -y;

    if (c % g != 0) {
        cout << -1;
        return 0;
    }

    ll k = -c / g;
    ll X = k * x;
    ll Y = k * y;

    cout << X << ' ' << Y;

    return 0;
}

```


给定一条直线Ax+By+C=0，其中A,B,C为整数。然后给你A，B，C。让你输出一个整数解(x,y)。没有整数解就输出"-1"。

介绍一下裴蜀定理：

对于任意整数a,b，存在整数x,y，使得ax+by=gcd(a,b)。(gcd为最大公约数)
也就是说c必须是a和b的最大公约数的倍数。才会有整数解。否则没有整数解。

在理解裴蜀定理之前我们需要先了解辗转相除法(欧几里得算法)。

原理：gcd(a, b) = gcd(b, a % b);

不断用除数代替被除数、余数代替除数，直到余数为0。最后的除数就是最大公约数。

例如：

gcd(48, 18) :

48 = 18 * 2 + 12;

18 = 12 * 1 + 6;

12 = 6 * 2 + 0;

所以gcd(48, 18) = 6。

代码实现：

```cpp linenums="1" title="辗转相除法.cpp"

#include <iostream>
#include <cstdlib>  // abs
using namespace std;

int gcd(int a, int b) {
    a = abs(a);
    b = abs(b);
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int main() {
    cout << gcd(48, 18) << endl;  
    return 0;
}

```

c++17 以后可以使用gcd函数来求最大公约数。


```cpp linenums="1" title="gcd.cpp"
#include <iostream>
#include <numeric>  // gcd
using namespace std;

int main() {
    cout << gcd(48, 18) << endl;  
    return 0;
}
```

然后我们就可以使用裴蜀定理来求解了。


然后我们学习其他的定理