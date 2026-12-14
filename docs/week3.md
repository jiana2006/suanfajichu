<h1>第三周</h1>

<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>构造三位数乘积末三位 - 题目与解析</title>
  <style>
    :root {
      --bg: #f5f7fa;
      --card: #ffffff;
      --text: #24292f;
      --muted: #57606a;
      --border: #d0d7de;
      --accent: #0969da;
      --code-bg: #f6f8fa;
      --tag-bg: #ddf4ff;
      --tag-text: #0969da;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px 16px;
      background: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif;
      line-height: 1.7;
    }
    .container {
      max-width: 860px;
      margin: 0 auto;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 28px 32px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
    }
    h1 {
      font-size: 22px;
      margin: 0 0 12px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 12px;
    }
    h2 {
      font-size: 17px;
      margin: 24px 0 10px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    h3 {
      font-size: 15px;
      margin: 18px 0 8px;
      color: var(--muted);
    }
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 18px;
      font-size: 13px;
    }
    .tag {
      background: var(--tag-bg);
      color: var(--tag-text);
      padding: 2px 10px;
      border-radius: 999px;
      font-weight: 500;
    }
    .box {
      background: var(--code-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 14px 16px;
      margin: 10px 0;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 14px;
      overflow-x: auto;
    }
    pre {
      margin: 0;
      white-space: pre-wrap;
      word-break: break-word;
    }
    p { margin: 8px 0; }
    ul, ol { margin: 8px 0; padding-left: 22px; }
    code {
      background: var(--code-bg);
      padding: 2px 6px;
      border-radius: 4px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 0.92em;
    }
    .math {
      font-family: "Times New Roman", Times, serif;
      font-style: italic;
      padding: 0 2px;
    }
    details {
      margin-top: 28px;
      border-top: 1px dashed var(--border);
      padding-top: 16px;
    }
    summary {
      cursor: pointer;
      font-weight: 600;
      color: var(--accent);
      font-size: 16px;
    }
    .sample-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin: 10px 0;
    }
    @media (max-width: 640px) {
      .container { padding: 18px; }
      .sample-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>构造三位数乘积末三位</h1>

    <div class="meta">
      <span class="tag">时间限制：C/C++/Rust/Pascal 1秒，其他语言2秒</span>
      <span class="tag">空间限制：C/C++/Rust/Pascal 256 M，其他语言512 M</span>
      <span class="tag">Special Judge</span>
      <span class="tag">64bit IO Format: %lld</span>
    </div>

    <h2>题目描述</h2>
    <p>给定一个三位数 <span class="math">x</span>，请构造三个两两不同的四位正整数 <span class="math">a, b, c</span>，使得它们的乘积的末三位恰好组成 <span class="math">x</span>，即 <span class="math">a &times; b &times; c mod 1000 = x</span>。</p>

    <h2>输入描述</h2>
    <p>输入一个整数 <span class="math">x (100 &le; x &le; 999)</span>。</p>

    <h2>输出描述</h2>
    <p>输出三个两两不同的整数 <span class="math">a, b, c (1000 &le; a, b, c &le; 9999)</span>，满足题目要求。</p>
    <p>如果存在多个解决方案，您可以输出任意一个，系统会自动判定是否正确。注意，自测运行功能可能因此返回错误结果，请自行检查答案正确性。</p>

    <h2>示例 1</h2>
    <div class="sample-grid">
      <div>
        <h3>输入</h3>
        <div class="box"><pre>123</pre></div>
      </div>
      <div>
        <h3>输出</h3>
        <div class="box"><pre>3379 8593 3209</pre></div>
      </div>
    </div>

    <h2>示例 2</h2>
    <div class="sample-grid">
      <div>
        <h3>输入</h3>
        <div class="box"><pre>900</pre></div>
      </div>
      <div>
        <h3>输出</h3>
        <div class="box"><pre>2003 2667 1900</pre></div>
      </div>
    </div>

    <details open>
      <summary>展开查看：完整推导过程与 AC 代码</summary>

      <h2>推导过程</h2>
      <ol>
        <li>
          <strong>拆分目标：</strong>
          要求 <span class="math">a &times; b &times; c &equiv; x (mod 1000)</span>。
          利用模运算性质，若令一个数负责提供尾数 <span class="math">x</span>，另外两个数乘积模 1000 余 <code>1</code>（尾数 <code>001</code>），则：
          <span class="math">a &times; b &times; c &equiv; 1 &times; x &equiv; x (mod 1000)</span>。
        </li>
        <li>
          <strong>构造 c = x + 1000：</strong>
          <span class="math">x</span> 是三位数（100~999），但题目要求输出四位数。
          加上 1000 的倍数不改变模 1000 的余数：<code>(x + 1000) mod 1000 = x</code>。
          取 <span class="math">c = x + 1000</span>，范围落在 <code>[1100, 1999]</code>，天然是四位数且千位为 1。
        </li>
        <li>
          <strong>构造 a, b 满足 a &times; b &equiv; 1 (mod 1000)：</strong>
          选取与 1000 互质的简单数 3：
          <code>3 &times; 667 = 2001 &equiv; 1 (mod 1000)</code>。
        </li>
        <li>
          <strong>升级为四位数并防止重复：</strong>
          为了避开 <span class="math">c</span> 所在的 <code>1100~1999</code> 区间，给 3 和 667 都加上 2000：
          <code>a = 2003</code>，<code>b = 2667</code>。
          三个数分别是一千多、两千多且 2003 &ne; 2667，保证两两不同。
        </li>
      </ol>

      <h2>验证</h2>
      <p><code>2003 &times; 2667 &times; (1000 + x) &equiv; 3 &times; 667 &times; x = 2001x &equiv; x (mod 1000)</code>。</p>

      <h2>C++ 参考代码</h2>
      <div class="box"><pre>#include &lt;bits/stdc++.h&gt;
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int x;
    cin &gt;&gt; x;
    cout &lt;&lt; 2003 &lt;&lt; " " &lt;&lt; 2667 &lt;&lt; " " &lt;&lt; 1000 + x &lt;&lt; '\n';
    return 0;
}</pre></div>
    </details>
  </div>
</body>
</html>


<div style="text-align:center;">
<img src="../assets/gif/week3.1.jpg" style="width:280px; max-width:100%;" alt="week3.1表情包"></div>


解题思路就是这样的

```cpp title="AC 代码"
#include<bits/stdc++.h>
using namespace std;
#define endl '\n'
typedef long long ll;

int main(){
	ios::sync_with_stdio(0);
	cin.tie(0);
	
	int x;
	cin >> x;
	cout << 1013 << " " << 1077 << " " << 3000 + x << endl;
	
	return 0;
}

```

只要两个数相乘为1，我们就可以构造为四位数将他们加上1000就行，同理c加上的k是几都可以。


<div class="admonition info">
<p class="admonition-title">🚧 内容整理中</p>
<p>本周练习：二分查找与基础递归，整理中。</p>
<p>这一页还在整理，可以先去<a href="../">首页</a>看看其他板块～</p>
</div>
