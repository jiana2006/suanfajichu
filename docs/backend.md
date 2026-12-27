提醒：以下内容由AI生成，仅供参考。

# 🖥️ 后端开发指南

!!! abstract "前端是面子，后端是里子"
    如果把网站比作一家高档餐厅，前端就是菜单、装修和服务员；而**后端**就是后厨、仓库和厨师长。
    它负责处理核心业务逻辑、管理庞大的数据库、维护服务器稳定。用户看不见它，但它决定了网站能扛住多少人同时访问、数据会不会泄露。

---
##


你之前说前端是“死”，后端是“卷”，这话其实只说对了一半。

后端确实是大部分计算机类学生的主要出路，导致竞争极其激烈（卷）。但同时，**后端的岗位需求和天花板也是远高于前端的**。
为什么？因为一家公司可以没有好看的前端，但绝对不能没有能处理核心数据和安全的后端。



后端语言有很多（Go、C++、Python等），但国内**Java**绝对是霸主地位。对于新手，这是最稳的路线：

graph LR
    A[Java SE 基础] --> B[Java Web]
    B --> C[Spring 框架]
    C --> D[SSM / Spring Boot]
    D --> E[微服务架构]

#
---
## 🗝️ 面向对象编程

##我们学一下基础的面向对象编程，这里我们以C++为例。

类这些基础的我就不过多介绍了，他和结构体比较类似，只是类可以有方法，而结构体只能有属性。

<h2>内联函数</h2>
内联函数是一种特殊的函数，它的定义在函数调用的附近，编译器会自动将函数的代码插入到调用点，而不是调用函数。

我们使用inline关键字来定义内联函数。也称为内嵌函数。
引入内联函数是为了消除函数调用时的系统开销，提高程序的执行效率。

格式如下：
```
inline 返回值类型 函数名(参数列表){
    函数体;
}
```
比如下面的例子：

```cpp title="内联函数"
#include <iostream>
using namespace std;
inline int max(int a, int b){
    return a>b?a:b;
}
int main(){
    cout << max(1,2) << endl;
    return 0;
}
```

<h2>重载函数</h2>
重载函数是指在同一个作用域中，函数名相同，但参数列表不同的多个函数。编译器会根据函数调用时传入的参数类型和数量来决定调用哪个函数。

重载函数据有：
1.相同的函数名
2.不同的参数列表或者数据类型对应的顺序。

如：
```
int sum(int a, int b)//2个参数
int sum(int a, int b, int c)//3个参数
```
如：
```
float cube(float i)
int cube(int i)
```
如：
```
double sum(int a, double b)
double sum(double a, int b)
```
<b>注意：</b>

（1）若两个函数除了返回类型不同，其他都相同，那么非法。

如：
```
float cube(float i)
double cube(float i)//非法
```

(2)重载与带缺值的函数一起使用时，有可能会导致二义性。
如：
```
int sum(int a)
int sum(int a = 0, int b = 0, int c = 0)
```


下面我们学习：异常处理机制。

(1)检查异常（使用try语句块）

(2)抛出异常（使用throw语句）

(3)捕捉异常（使用catch语句）

一般格式如下：
```
throw 表达式;

try{
    可能会抛出异常的代码;
}catch(异常类型 异常对象){
    处理异常的代码;
}
```

下面我们学习：具有默认参数的构造函数。

如果构造函数的参数值通常是不变的，只有在特殊情况下才需要改变，那么就可以使用默认参数。

<h2>类的继承机制</h2>

继承就是在已有的类的或称为基类的基础上创建新类，这个类就是派生类。

c++中有单继承、多继承、多态性等机制。

<h3>单继承</h3>
单继承：由一个基类派生出一个派生类。
```
        基类
        |  |
        |  |
        派 派
        生 生
        类 类
        1  2
```

```
父类：基类（person）
子类：派生类（student）
```
人类里面包含学生类。


<h3>多继承</h3>

多继承：由两个或者多个基类派生出一个派生类。

```
        基类1  基类2  基类~
            派生类
```

如：
```
学生类    员工类
    在职学生类
```
在职学生类：既是在校学生，又是单位员工，所以它同时继承学生类和员工类。

类的单继承声明格式：

```
class 派生类名：继承方式 基类名{
    派生类成员声明
};
```

下面我们实战一下：


<h3>实战题：在职学生信息管理</h3>
<p>
题目要求：<br>
定义基类 Person：<br>

保护成员：name（姓名）、age（年龄）<br>

构造函数带默认参数：姓名默认 "未知"，年龄默认 18<br>

成员函数 showPerson() 输出姓名和年龄<br>

定义 Student 类，单继承 Person：<br>

私有成员：stuNo（学号）、major（专业）<br>

构造函数带默认参数

成员函数 showStudent() 输出个人信息、学号、专业<br>

定义 Employee 类：<br>

保护成员：empNo（工号）、dept（部门）<br>

构造函数带默认参数

成员函数 showEmployee() 输出工号和部门<br>

定义 WorkingStudent 类，多继承 Student 和 Employee：<br>

私有成员：company（工作单位）<br>

构造函数带默认参数

成员函数 showAll() 输出全部信息<br>

在 main() 中：<br>

创建一个全部使用默认参数的对象，输出信息<br>

创建一个使用实际参数的对象，输出信息</p>

```cpp title="在职学生信息管理"
#include<bits/stdc++.h>
using namespace std;
class person{
	protected:
		string name;
		int age;
	public:
		person (string n = "未知" , int a = 18) : name(n) ,
		 age (a){ } 
		 void showperson() const{
		 cout << "姓名:" << name << "年龄:" << age << endl; 
		 }
};
class student : public person{
	private:
		string stuno;
		string major;
	public :
		student(string n = "未知",int a = 18, string s = "000" , 
		string m = "未定")
		:person(n,a),stuno(s),major(m){}
	void showstudent() const{
		showperson();
		cout << "学号:"  << stuno << ",专业:" << major << endl;
	}
};
class employee{
	protected:
		string empno;
		string dept;
	public:
		employee(string e = "E000" , string d = ""):empno(e),dept(d){
		}
		void showemployee() const{
			cout << "工号:" << empno << "部门:" << dept << endl;
		}
};
class workingstudent : public student , public employee{
	private:
		string company;
	public:
		workingstudent(string n = "未定" , int a = 18,
		string s = "000" , string m = "未定",
		string e = "E000", string d = "未定",
		string c = "未定"):student(n,a,s,m),employee(e,d),
		company(c){
		}
		void showall() const 
		{
			cout << "====== 在职学生信息 ======" << endl;
			showstudent();
			showemployee();
			cout << "工作单位" << company << endl; 
		}
};
int main(){
	workingstudent ws1;
	ws1.showall();
	cout << endl;
	workingstudent ws2("钾钠", 19 , "2025" , "计算机科学与技术",
	"E1001" , "研发部", "某公司"); 
	ws2.showall();
	return 0;
}
```
写了很久也是敲出来了。













<h2>JAVAWEB</h2>

<h3>MYSQL</h3>

连接MySQL：

MySQL -u（用户名） -p（密码） -h（要连接的MySQL服务器的IP地址（默认127.0.0.1））-p（端口号（默认3306））


sql（结构化查询语言）

sql 语句可以单行或多行书写，以分号结尾。
MySQL数据库的SQL语句不区分大小写，关键字建议使用大写。
注释： 单行注释 --+空格  或者#

多行注释/*    */


SQL分类：

DDL（Data Definition Language）：数据定义语言,用于定义数据库对象；数据库，表 ，列等。

DML（Data Manipulation Language）：数据操作语言,用于对数据库中的数据进行增删改操作。

DQL（Data Query Language）：数据查询语言,用于查询数据库中的数据。

DCL（Data Control Language）：数据控制语言,用于控制数据库的访问权限和安全。以及创建用户。

<h3>DDL数据库</h3>

1.查询

```
SHOW DATABASES;
```

2.创建数据库

```
CREATE DATABASE IF NOT EXISTS 数据库名;
```

3.删除数据库

```
DROP DATABASE 数据库名;
```
4.使用数据库

查看当前数据库：

```
SELECT DATABASE();
```

```
USE 数据库名;
```


<h3>DDL数据表</h3>

完整建表过程：

1.创建一个自己的数据库：
```
CREATE DATABASE 数据库名;
```
2.选择/进入数据库：
```
USE 数据库名;
```
然后就可以建表了。



1.创建表（CREATE TABLE）
```
CREATE TABLE IF NOT EXISTS 表名(
    列名 数据类型,
    列名 数据类型,
    ...
);
```
注意：最后一个列后面不能有逗号。




<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>DDL 数据库与表操作</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; }
        h1 { border-bottom: 2px solid #eee; padding-bottom: 10px; }
        h2 { margin-top: 30px; color: #2c3e50; }
        h3 { color: #34495e; }
        pre { background-color: #f6f8fa; padding: 15px; border-radius: 5px; overflow-x: auto; border: 1px solid #e1e4e8; }
        code { font-family: Consolas, monospace; color: #d14; }
        pre code { color: #333; }
        p { margin: 5px 0; }
        .comment { color: #6a737d; }
    </style>
</head>
<body>

    <h1>DDL - 数据库与表操作</h1>

    <h2>一、 数据库操作 (Database)</h2>

    <h3>1. 查询所有数据库</h3>
    <pre><code>SHOW DATABASES;</code></pre>

    <h3>2. 创建数据库</h3>
    <pre><code><span class="comment">-- 基础创建（如果不存在则创建，避免报错）</span>
CREATE DATABASE IF NOT EXISTS 数据库名;

<span class="comment">-- 进阶创建（推荐：指定字符集 utf8mb4 和排序规则，防止中文乱码并支持 Emoji）</span>
CREATE DATABASE IF NOT EXISTS 数据库名 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;</code></pre>

    <h3>3. 查看指定数据库的创建语句</h3>
    <pre><code><span class="comment">-- 用于查看该库使用的字符集和排序规则</span>
SHOW CREATE DATABASE 数据库名;</code></pre>

    <h3>4. 修改数据库</h3>
    <pre><code><span class="comment">-- 修改数据库默认字符集</span>
ALTER DATABASE 数据库名 CHARACTER SET utf8mb4;
<span class="comment">-- 修改数据库排序规则</span>
ALTER DATABASE 数据库名 COLLATE utf8mb4_unicode_ci;</code></pre>

    <h3>5. 使用/切换数据库</h3>
    <pre><code>USE 数据库名;</code></pre>

    <h3>6. 查看当前正在使用的数据库</h3>
    <pre><code>SELECT DATABASE();</code></pre>

    <h3>7. 删除数据库</h3>
    <pre><code><span class="comment">-- 基础删除</span>
DROP DATABASE 数据库名;

<span class="comment">-- 严谨删除（推荐：加上 IF EXISTS，如果库不存在也不会报错）</span>
DROP DATABASE IF EXISTS 数据库名;</code></pre>

    <hr>

    <h2>二、 表操作 (Table) 补充</h2>

    <h3>1. 查询当前库的所有表</h3>
    <pre><code>SHOW TABLES;</code></pre>

    <h3>2. 查看表结构</h3>
    <pre><code><span class="comment">-- 查看表的字段、类型、是否为空等基本信息</span>
DESC 表名;
<span class="comment">-- 或者使用完整写法</span>
DESCRIBE 表名;</code></pre>

    <h3>3. 查看表的建表语句</h3>
    <pre><code><span class="comment">-- 能看到完整的字段、主键、字符集设置等信息</span>
SHOW CREATE TABLE 表名;</code></pre>

    <h3>4. 修改表名</h3>
    <pre><code>ALTER TABLE 旧表名 RENAME TO 新表名;</code></pre>

    <h3>5. 删除表</h3>
    <pre><code><span class="comment">-- 严谨删除</span>
DROP TABLE IF EXISTS 表名;</code></pre>

</body>
</html>





<h3>DDL --操作表</h3>

<table>
  <thead>
    <tr>
      <th>分类</th>
      <th>数据类型</th>
      <th>大小</th>
      <th>描述</th>
      <th></th>
    </tr>
  </thead>
  <tbody>
    <!-- 数值类型 -->
    <tr>
      <td rowspan="8">数值类型</td>
      <td>TINYINT</td>
      <td>1 byte</td>
      <td>小整数值</td>
      <td></td>
    </tr>
    <tr>
      <td>SMALLINT</td>
      <td>2 bytes</td>
      <td>大整数值</td>
      <td></td>
    </tr>
    <tr>
      <td>MEDIUMINT</td>
      <td>3 bytes</td>
      <td>大整数值</td>
      <td></td>
    </tr>
    <tr>
      <td>INT或INTEGER</td>
      <td>4 bytes</td>
      <td>大整数值</td>
      <td>age int</td>
    </tr>
    <tr>
      <td>BIGINT</td>
      <td>8 bytes</td>
      <td>极大整数值</td>
      <td></td>
    </tr>
    <tr>
      <td>FLOAT</td>
      <td>4 bytes</td>
      <td>单精度浮点数值</td>
      <td></td>
    </tr>
    <tr>
      <td>DOUBLE</td>
      <td>8 bytes</td>
      <td>双精度浮点数值</td>
      <td>score double(总长度,小数点后保留的位数) 0~100 2</td>
    </tr>
    <tr>
      <td>DECIMAL</td>
      <td></td>
      <td>小数值</td>
      <td></td>
    </tr>

    <!-- 日期和时间类型 -->
    <tr>
      <td rowspan="5">日期和时间类型</td>
      <td>DATE</td>
      <td>3</td>
      <td>日期值</td>
      <td>birthday date</td>
    </tr>
    <tr>
      <td>TIME</td>
      <td>3</td>
      <td>时间值或持续时间</td>
      <td></td>
    </tr>
    <tr>
      <td>YEAR</td>
      <td>1</td>
      <td>年份值</td>
      <td></td>
    </tr>
    <tr>
      <td>DATETIME</td>
      <td>8</td>
      <td>混合日期和时间值</td>
      <td></td>
    </tr>
    <tr>
      <td>TIMESTAMP</td>
      <td>4</td>
      <td>混合日期和时间值，时间戳</td>
      <td></td>
    </tr>

    <!-- 字符串类型 -->
    <tr>
      <td rowspan="10">字符串类型</td>
      <td>CHAR</td>
      <td>0-255 bytes</td>
      <td>定长字符串</td>
      <td>name char(10) 10个字符空间 存储的性能高 浪费空间</td>
    </tr>
    <tr>
      <td>VARCHAR</td>
      <td>0-65535 bytes</td>
      <td>变长字符串</td>
      <td>name varchar(10) 2个字符空间 存储性能低 节约空间</td>
    </tr>
    <tr>
      <td>TINYBLOB</td>
      <td>0-255 bytes</td>
      <td>不超过 255 个字符的二进制字符串</td>
      <td></td>
    </tr>
    <tr>
      <td>TINYTEXT</td>
      <td>0-255 bytes</td>
      <td>短文本字符串</td>
      <td></td>
    </tr>
    <tr>
      <td>BLOB</td>
      <td>0-65 535 bytes</td>
      <td>二进制形式的长文本数据</td>
      <td></td>
    </tr>
    <tr>
      <td>TEXT</td>
      <td>0-65 535 bytes</td>
      <td>长文本数据</td>
      <td></td>
    </tr>
    <tr>
      <td>MEDIUMBLOB</td>
      <td>0-16 777 215 bytes</td>
      <td>二进制形式的中等长度文本数据</td>
      <td></td>
    </tr>
    <tr>
      <td>MEDIUMTEXT</td>
      <td>0-16 777 215 bytes</td>
      <td>中等长度文本数据</td>
      <td></td>
    </tr>
    <tr>
      <td>LONGBLOB</td>
      <td>0-4 294 967 295 bytes</td>
      <td>二进制形式的极大文本数据</td>
      <td></td>
    </tr>
    <tr>
      <td>LONGTEXT</td>
      <td>0-4 294 967 295 bytes</td>
      <td>极大文本数据</td>
      <td></td>
    </tr>
  </tbody>
</table>


删除表：
```
DROP TABLE 表名;
```

删除表时判断表是否存在：


```
DROP TABLE IF EXISTS 表名;
```

修改表：

1.修改表名：
```
ALTER TABLE 旧表名 RENAME TO 新表名;
```

2.添加一列：
```
ALTER TABLE 表名 ADD COLUMN 列名 数据类型;
```
3.修改数据类型：
```
ALTER TABLE 表名 MODIFY COLUMN 列名 新数据类型;
```

4.修改列名和数据类型：
```
ALTER TABLE 表名 CHANGE COLUMN 旧列名 新列名 新数据类型;
```
5.删除列：
```
ALTER TABLE 表名 DROP COLUMN 列名;
```

<h2>DML</h2>

添加数据：

1.给指定列添加数据：
```
INSERT INTO 表名 (列名1, 列名2, ...) VALUES (值1, 值2, ...);
```

2.给所有列添加数据：
```
INSERT INTO 表名 VALUES (值1, 值2, ...);
```

3.批量添加数据：
```
INSERT INTO 表名 (列名1, 列名2, ...) VALUES
    (值1, 值2, ...),
    (值1, 值2, ...),
    ...
```

修改数据：

1.修改数据表：

```
UPDATE 表名 SET 列名1 = 值1, 列名2 = 值2, ... WHERE 条件;
```
注意：修改语句中必须有WHERE子句，否则会修改所有数据。

删除数据：

1.删除数据：

```
DELETE FROM 表名 WHERE 条件;
```
注意：删除语句中必须有WHERE子句，否则会删除所有数据。

<h2>DQL</h2>

查询语法：

SELECT

字段列表

FROM

表名列表

WHERE

条件列表

GROUP BY

分组列表

ORDER BY

排序列表

LIMIT

分页限定

<h2>DQL</h2>

<h3>条件查询</h3>

1.条件查询：
```
SELECT * FROM 表名 WHERE 条件;
```

2.条件

<table>
  <thead>
    <tr>
      <th>符号</th>
      <th>功能</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>&gt;</td>
      <td>大于</td>
    </tr>
    <tr>
      <td>&lt;</td>
      <td>小于</td>
    </tr>
    <tr>
      <td>&gt;=</td>
      <td>大于等于</td>
    </tr>
    <tr>
      <td>&lt;=</td>
      <td>小于等于</td>
    </tr>
    <tr>
      <td>=</td>
      <td>等于</td>
    </tr>
    <tr>
      <td>&lt;&gt; 或 !=</td>
      <td>不等于</td>
    </tr>
    <tr>
      <td>BETWEEN ... AND ...</td>
      <td>在某个范围之内(都包含)</td>
    </tr>
    <tr>
      <td>IN(...)</td>
      <td>多选一</td>
    </tr>
    <tr>
      <td>LIKE 占位符</td>
      <td>模糊查询 _单个任意字符 %多个任意字符</td>
    </tr>
    <tr>
      <td>IS NULL</td>
      <td>是NULL</td>
    </tr>
    <tr>
      <td>IS NOT NULL</td>
      <td>不是NULL</td>
    </tr>
    <tr>
      <td>AND 或 &&</td>
      <td>并且</td>
    </tr>
    <tr>
      <td>OR 或 ||</td>
      <td>或者</td>
    </tr>
    <tr>
      <td>NOT 或 !</td>
      <td>非，不是</td>
    </tr>
  </tbody>
</table>

排序查询：



<h3>排序查询</h3>

ASC：升序

DESC：降序

注意：如果有多个排序条件，当前边的条件值一样时，才会根据第二个条件排序。

<h3>分组查询</h3>

在此之前我们先来了解一下聚合函数。

1.概念：

将一列数据作为一个整体，进行纵向计算。

2.聚合函数分类：

<table>
  <thead>
    <tr>
      <th>函数名</th>
      <th>功能</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>count(列名)</td>
      <td>统计数量(一般选用不为null的列)</td>
    </tr>
    <tr>
      <td>max(列名)</td>
      <td>最大值</td>
    </tr>
    <tr>
      <td>min(列名)</td>
      <td>最小值</td>
    </tr>
    <tr>
      <td>sum(列名)</td>
      <td>求和</td>
    </tr>
    <tr>
      <td>avg(列名)</td>
      <td>平均值</td>
    </tr>
  </tbody>
</table>

```
SELECT * FROM 表名 ORDER BY 排列字段名1 [排序方式1]， 排列字段名2 [排序方式2]， ...

```

注意：分组之后，查询的字段为聚合函数和分组字段，查询其他字段无任何意义。

where 和 having 区别：

执行时机不一样：
where 子句在分组之前执行，having 子句在分组之后执行。

可判断的条件不一样：
where不能对聚合函数进行判断，having可以对聚合函数进行判断。

执行顺序：where > 聚合函数 > having

<h3>分页查询</h3>

1.分页查询语法：

```
SELECT 字段列表 FROM 表名 LIMIT 起始索引, 查询条目数;

```

起始索引：从0开始，查询第n条数据时，起始索引为n-1。

计算公式：

起始索引 = (当前页 - 1) * 每页显示的条数

tips：

分页查询Limit是MySQL数据库的方言

Oracle分页查询使用rownumber

SQL Server分页查询使用top

<h2>约束</h2>

1.概念：

约束是作用于表中列上的规则，用于限制加入表中的数据。

约束的存在是保证了数据库中数据的正确性、有效性、完整性。


2.分类：

<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>数据库约束表</title>
<style>
    table {
        width: 100%;
        max-width: 900px;
        border-collapse: collapse;
        margin: 20px auto;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        border-radius: 4px;
        overflow: hidden;
    }

    th, td {
        padding: 12px 16px;
        text-align: left;
        border-bottom: 1px solid #e0e0e0;
        font-size: 14px;
        color: #333;
    }

    th {
        background-color: #f8f9fa;
        font-weight: bold;
        border-bottom: 2px solid #ddd;
    }

    /* 关键字列使用等宽字体，更符合代码习惯 */
    td:last-child {
        font-family: Consolas, Monaco, "Courier New", monospace;
        color: #555;
    }

    /* 鼠标悬浮行高亮 */
    tbody tr:hover {
        background-color: #f5f5f5;
    }
</style>
</head>
<body>

<table>
    <thead>
        <tr>
            <th>约束名称</th>
            <th>描述</th>
            <th>关键字</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>非空约束</td>
            <td>保证列中所有数据不能有null值</td>
            <td>NOT NULL</td>
        </tr>
        <tr>
            <td>唯一约束</td>
            <td>保证列中所有数据各不相同</td>
            <td>UNIQUE</td>
        </tr>
        <tr>
            <td>主键约束</td>
            <td>主键是一行数据的唯一标识，要求非空且唯一</td>
            <td>PRIMARY KEY</td>
        </tr>
        <tr>
            <td>检查约束</td>
            <td>保证列中的值满足某一条件</td>
            <td>CHECK</td>
        </tr>
        <tr>
            <td>默认约束</td>
            <td>保存数据时，未指定值则采用默认值</td>
            <td>DEFAULT</td>
        </tr>
        <tr>
            <td>外键约束</td>
            <td>外键用来让两个表的数据之间建立链接，保证数据的一致性和完整性</td>
            <td>FOREIGN KEY</td>
        </tr>
    </tbody>
</table>

</body>
</html>

<h2>数据库设计</h2>

1.软件的研发步骤：

需求分析 - > 设计 - > 编码 - > 测试 - > 安装部署

2.数据库设计概念：

数据库设计就是根据需求分析的结果，设计出符合需求的数据库表结构。

有哪些表？ 表里有哪些字段？ 表和表之间的关系？

3.数据库设计的步骤：

1.需求分析

2.逻辑分析

3.物理设计

4.维护设计


表关系：

一对一 、 一对多 、 多对多

内连接：

1.内连接查询语法：

```
隐式内连接

SELECT 字段列表 FROM 表名1, 表名2 WHERE 关系条件;


显示内连接：

SELECT 字段列表 FROM 表名1 [INNER] JOIN 表名2 ON 关系条件;
```
内连接相当于查询A B交集数据


2.内连接查询示例：













<h2>JDBC</h2>

概念：JDBC就是Java Database Connectivity，是Java提供的数据库连接规范。
是使用Java语言操作关系数据库的一套API。


<h2>JDBC API</h2>

<b>1.DriverManager(驱动管理类)作用：</b>

(1).注册驱动

(2).获取数据库连接

1.url:连接路径
语法：jdbc:mysql://ip地址(域名)：端口号/数据库名?用户名&密码&数据库编码&时间格式
示例：jdbc:mysql://127.0.0.1:3306/mydb

细节：

如果连接的是本机mysql服务器，并且mysql服务器的端口号是3306，则url可以简写为：jdbc:mysql:///数据库名称？参数键值对

配置use SSL=false参数，禁用安全连接方式，解决警告提示


<b>2.Connection(连接类)作用：</b>

1.获取执行SQL语句的对象

  普通执行SQL对象

  statement createStatement()

2.管理事务

MySQL 事务管理

开启事务：BEGIN；/START TRANSACTION；

提交事务：COMMIT；

回滚事务：ROLLBACK；

JDBC 事务管理：Connection接口中定义了3个对应的方法

开启事务：setAutoCommit(boolean autoCommmit) : true为自动提交事务；false为手动提交事务

提交事务：commit() : 提交当前事务

回滚事务：rollback() : 回滚当前事务

<b>3.Statement</b>

Statement作用：

1.执行SQL语句

执行SQL语句：

int executeUpdate(sql) : 执行DML\DDL语句

返回值：（1）DML语句影响的行数

（2）DDL语句执行后，执行成功也可能返回0

ResultSet executeQuery(sql) : 执行查询语句

返回值：查询语句执行结果的ResultSet对象

4.处理查询结果

5.关闭资源

<b>4.ResultSet</b>

ResultSet(结果集对象)作用：

1.封装了DQL查询语句的结果

ResultSet stmt.executeQuery(sql):执行DQL语句，返回查询结果的ResultSet对象

获取查询结果

boolean next() : (1)将光标从当前位置向前移动一行，返回true；(2)如果没有下一行，返回false

getXXX(参数) ： 获取数据

xxx：数据类型；如：int getInt(参数)；String getString(参数)

参数：列索引；从1开始

<b>5.PreparedStatement</b>

PreparedStatement(预编译语句对象)作用：

1.预编译SQL语句并执行：预防SQL注入问题

SQL注入

SQL注入是通过操作输入来修改事先定义好的SQL语句，用以达到执行代码对服务器进行攻击的方法。

<h2>数据库连接池</h2>

简介：数据库连接池是个容器，负责分配、管理数据库连接。

它允许应用程序重复使用一个现有的数据库连接，而不是每次都需要创建一个新的连接。

释放空闲时间超过最大空闲时间的数据库连接来避免因为没有数据库连接而引起的数据库的遗漏。

好处：

资源重启

提升系统响应速度

避免数据库连接遗漏

数据库连接池实现

标准接口：DataSource

官方提供的数据库连接池标准接口，由第三方组织实现此接口。

功能：获取连接

Connection getConnection()

常见的数据库连接池：

1. HikariCP

2. C3P0

3. DBCP

4. Tomcat JDBC Pool

5. Druid

Druid（德鲁伊）：

Druid是一个基于Java的数据库连接池，由阿里巴巴开发。
是一个功能强大、性能优异的数据库连接池。

<h2>Maven</h2>

Maven是一个基于Java的项目构建工具，用于管理Java项目的构建、依赖管理和项目文档。

提供了一套标准化的项目结构

提供了一套标准化的构建流程

提供了一套依赖管理机制


<div style="text-align:center;">
<img src="../assets/gif/Maven.png" style="width:280px; max-width:100%;" alt="Maven项目结构"></div>

<h3>Maven基本使用</h3>

常用命令：

compile: 编译项目

clean: 清理项目

test: 测试项目

package: 打包项目

install: 安装项目

<h3>Maven生命周期</h3>

Maven对项目构建的生命周期划分为3套：

1. clean生命周期  ： 清理工作

2. default生命周期  ： 核心工作，例如编译，测试，打包，安装等

3. site生命周期  ： 产生报告，发布站点等


<h2>MyBatis</h2>

MyBatis是一款优秀的持久层框架，用于简化JDBC开发

MyBatis本是Apache的一个开源项目，由Apache Software Foundation维护。

持久层：

负责将数据到保存数据库的那一层代码

JavaEE三层架构：表现层、业务层、持久层

框架：

框架就是一个半成品软件，是一套可重用的、通用的、软件基础代码模型。

在框架的基础之上构建软件编写更加高效、规范、通用、可扩展。

<h2>Mapper代理开发</h2>

目的：

解决原生方式中的硬编码问题

简化后期执行SQL语句的代码量

<h2>Web</h2>

静态资源： HTML、CSS、JavaScript、图片、字体等负责展示网页内容。

动态资源： Servlet、JSP、EL表达式等负责处理用户请求，生成响应。

数据库：MySQL、Oracle、PostgreSQL等负责存储数据

<h2>HTTP</h2>

HyperText Transfer Protocol（HTTP）超文本传输协议，规定了浏览器和服务器之间数据传输的格式和规则。

HTTP协议特点：

1.基于TCP/IP协议：面向连接，安全

2.基于请求-响应模型：一次请求对应一次响应

3.HTTP协议是无状态的：每次请求都是独立的，服务器不会记住之前的请求。

缺点：多次请求不能共享数据

优点：速度快

<h2>HTTP-请求数据格式</h2>

<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>常见 HTTP 请求格式详解</title>
    <style>
        :root {
            --bg: #f6f8fa;
            --card: #ffffff;
            --text: #24292f;
            --muted: #57606a;
            --border: #d0d7de;
            --code-bg: #0d1117;
            --code-text: #c9d1d9;
            --accent: #0969da;
        }
        * { box-sizing: border-box; }
        body {
            margin: 0;
            padding: 24px;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            background: var(--bg);
            color: var(--text);
            line-height: 1.6;
        }
        .container {
            max-width: 1000px;
            margin: 0 auto;
        }
        h1, h2, h3 { margin-top: 0; }
        h1 {
            font-size: 2rem;
            border-bottom: 2px solid var(--border);
            padding-bottom: 12px;
            margin-bottom: 24px;
        }
        h2 {
            font-size: 1.4rem;
            margin-top: 32px;
            padding-left: 10px;
            border-left: 4px solid var(--accent);
        }
        .card {
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 20px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.04);
        }
        pre {
            background: var(--code-bg);
            color: var(--code-text);
            padding: 16px;
            border-radius: 6px;
            overflow-x: auto;
            font-family: Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace;
            font-size: 14px;
            line-height: 1.5;
        }
        code {
            font-family: Consolas, Monaco, monospace;
            background: rgba(175,184,193,0.2);
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 0.9em;
        }
        pre code {
            background: none;
            padding: 0;
            font-size: inherit;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 16px 0;
        }
        th, td {
            border: 1px solid var(--border);
            padding: 10px 12px;
            text-align: left;
        }
        th {
            background: #f0f3f6;
            font-weight: 600;
        }
        .method {
            display: inline-block;
            padding: 2px 8px;
            border-radius: 4px;
            font-weight: bold;
            font-size: 13px;
            color: #fff;
            text-align: center;
            min-width: 60px;
        }
        .get { background: #1f883d; }
        .post { background: #0969da; }
        .put { background: #9a6700; }
        .patch { background: #8250df; }
        .delete { background: #cf222e; }
        .note {
            background: #fff8c5;
            border-left: 4px solid #d4a72c;
            padding: 12px 16px;
            border-radius: 4px;
            margin: 12px 0;
        }
        .form-demo {
            border: 1px dashed var(--border);
            padding: 16px;
            border-radius: 6px;
            background: #fafbfc;
        }
        input, button {
            padding: 8px 12px;
            margin: 4px 0;
            border: 1px solid var(--border);
            border-radius: 4px;
        }
        button {
            background: var(--accent);
            color: #fff;
            border: none;
            cursor: pointer;
        }
    </style>
</head>
<body>
<div class="container">
    <h1>常见 HTTP 请求格式详解</h1>

    <!-- 1. 请求基本结构 -->
    <h2>1. HTTP 请求基本结构</h2>
    <div class="card">
        <p>一个标准的 HTTP 请求报文由以下四部分组成：</p>
        <pre><code>请求行 (Request Line)
请求头 (Request Headers)
空行 (Empty Line)
请求体 (Request Body，可选)</code></pre>

        <h3>示例结构说明</h3>
        <pre><code>GET /api/users?id=1001 HTTP/1.1      <span style="color:#7ee787;">← 请求行：方法 + 路径?参数 + 协议版本</span>
Host: example.com                     <span style="color:#7ee787;">← 请求头开始</span>
User-Agent: Mozilla/5.0
Accept: application/json
Authorization: Bearer token123
                                      <span style="color:#7ee787;">← 空行（必须有）</span>
{ "name": "张三" }                    <span style="color:#7ee787;">← 请求体（可选）</span></code></pre>
    </div>

    <!-- 2. 常见请求方法 -->
    <h2>2. 常见 HTTP 请求方法</h2>
    <div class="card">
        <table>
            <thead>
                <tr>
                    <th>方法</th>
                    <th>用途</th>
                    <th>是否含请求体</th>
                    <th>幂等性</th>
                    <th>典型路径示例</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><span class="method get">GET</span></td>
                    <td>获取资源</td>
                    <td>通常无</td>
                    <td>是</td>
                    <td><code>GET /users?page=1</code></td>
                </tr>
                <tr>
                    <td><span class="method post">POST</span></td>
                    <td>创建资源 / 提交数据</td>
                    <td>有</td>
                    <td>否</td>
                    <td><code>POST /users</code></td>
                </tr>
                <tr>
                    <td><span class="method put">PUT</span></td>
                    <td>全量更新资源</td>
                    <td>有</td>
                    <td>是</td>
                    <td><code>PUT /users/1001</code></td>
                </tr>
                <tr>
                    <td><span class="method patch">PATCH</span></td>
                    <td>局部更新资源</td>
                    <td>有</td>
                    <td>通常否</td>
                    <td><code>PATCH /users/1001</code></td>
                </tr>
                <tr>
                    <td><span class="method delete">DELETE</span></td>
                    <td>删除资源</td>
                    <td>通常无</td>
                    <td>是</td>
                    <td><code>DELETE /users/1001</code></td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- 3. 常见原始请求报文示例 -->
    <h2>3. 常见原始请求报文示例</h2>

    <h3>3.1 GET 请求（查询参数）</h3>
    <div class="card">
<pre><code>GET /search?keyword=maven&amp;page=2 HTTP/1.1
Host: www.example.com
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
Accept: text/html,application/xhtml+xml
Accept-Language: zh-CN,zh;q=0.9
Connection: keep-alive</code></pre>
        <div class="note">
            GET 请求的参数直接拼接在 URL 的 <code>?</code> 后面，多个参数用 <code>&amp;</code> 连接。
        </div>
    </div>

    <h3>3.2 POST 请求（JSON 请求体）</h3>
    <div class="card">
<pre><code>POST /api/users HTTP/1.1
Host: api.example.com
Content-Type: application/json; charset=utf-8
Content-Length: 54
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "username": "alice",
  "password": "123456",
  "email": "alice@example.com"
}</code></pre>
    </div>

    <h3>3.3 POST 请求（表单提交）</h3>
    <div class="card">
<pre><code>POST /login HTTP/1.1
Host: www.example.com
Content-Type: application/x-www-form-urlencoded
Content-Length: 31

username=alice&amp;password=123456</code></pre>
    </div>

    <h3>3.4 PUT 请求（全量更新）</h3>
    <div class="card">
<pre><code>PUT /api/users/1001 HTTP/1.1
Host: api.example.com
Content-Type: application/json
Content-Length: 45

{
  "username": "alice_new",
  "age": 26
}</code></pre>
    </div>

    <h3>3.5 DELETE 请求</h3>
    <div class="card">
<pre><code>DELETE /api/users/1001 HTTP/1.1
Host: api.example.com
Authorization: Bearer token123</code></pre>
    </div>

    <!-- 4. HTML 表单触发的 HTTP 请求 -->
    <h2>4. HTML 表单如何触发 HTTP 请求</h2>
    <div class="card">
        <p>浏览器中的 <code>&lt;form&gt;</code> 默认会以 <code>application/x-www-form-urlencoded</code> 格式发送 GET 或 POST 请求：</p>

<pre><code>&lt;!-- GET 请求：参数会拼接到 URL 后 --&gt;
&lt;form action="/search" method="get"&gt;
    &lt;input type="text" name="keyword" placeholder="输入关键词"&gt;
    &lt;button type="submit"&gt;搜索&lt;/button&gt;
&lt;/form&gt;

&lt;!-- POST 请求：参数放在请求体中 --&gt;
&lt;form action="/login" method="post"&gt;
    &lt;input type="text" name="username" placeholder="用户名"&gt;
    &lt;input type="password" name="password" placeholder="密码"&gt;
    &lt;button type="submit"&gt;登录&lt;/button&gt;
&lt;/form&gt;</code></pre>

        <div class="form-demo">
            <p><strong>表单演示（点击提交会改变当前页面 URL 参数）：</strong></p>
            <form action="" method="get">
                <input type="text" name="keyword" placeholder="输入关键词">
                <button type="submit">GET 提交</button>
            </form>
        </div>
    </div>

    <!-- 5. 常见请求头 -->
    <h2>5. 常见请求头字段</h2>
    <div class="card">
        <table>
            <thead>
                <tr>
                    <th>请求头</th>
                    <th>说明</th>
                    <th>示例值</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><code>Host</code></td>
                    <td>目标服务器域名（HTTP/1.1 必填）</td>
                    <td><code>www.example.com</code></td>
                </tr>
                <tr>
                    <td><code>User-Agent</code></td>
                    <td>客户端浏览器/工具标识</td>
                    <td><code>Mozilla/5.0 ...</code></td>
                </tr>
                <tr>
                    <td><code>Accept</code></td>
                    <td>客户端可接收的响应类型</td>
                    <td><code>application/json</code></td>
                </tr>
                <tr>
                    <td><code>Content-Type</code></td>
                    <td>请求体的数据格式</td>
                    <td><code>application/json</code></td>
                </tr>
                <tr>
                    <td><code>Content-Length</code></td>
                    <td>请求体的字节长度</td>
                    <td><code>54</code></td>
                </tr>
                <tr>
                    <td><code>Authorization</code></td>
                    <td>身份认证信息</td>
                    <td><code>Bearer xxxxx</code></td>
                </tr>
                <tr>
                    <td><code>Cookie</code></td>
                    <td>客户端携带的 Cookie</td>
                    <td><code>sessionid=abc123</code></td>
                </tr>
                <tr>
                    <td><code>Connection</code></td>
                    <td>连接管理方式</td>
                    <td><code>keep-alive</code></td>
                </tr>
            </tbody>
        </table>
    </div>
</div>
</body>
</html>

<h3>HTTP-响应数据格式</h3>


<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>常见 HTTP 响应数据格式详解</title>
    <style>
        :root {
            --bg: #f6f8fa;
            --card: #ffffff;
            --text: #24292f;
            --muted: #57606a;
            --border: #d0d7de;
            --code-bg: #0d1117;
            --code-text: #c9d1d9;
            --accent: #0969da;
        }
        * { box-sizing: border-box; }
        body {
            margin: 0;
            padding: 24px;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            background: var(--bg);
            color: var(--text);
            line-height: 1.6;
        }
        .container {
            max-width: 1000px;
            margin: 0 auto;
        }
        h1, h2, h3 { margin-top: 0; }
        h1 {
            font-size: 2rem;
            border-bottom: 2px solid var(--border);
            padding-bottom: 12px;
            margin-bottom: 24px;
        }
        h2 {
            font-size: 1.4rem;
            margin-top: 32px;
            padding-left: 10px;
            border-left: 4px solid var(--accent);
        }
        h3 {
            font-size: 1.1rem;
            margin-top: 20px;
        }
        .card {
            background: var(--card);
            border: 1px solid var(--border);
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 20px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.04);
        }
        pre {
            background: var(--code-bg);
            color: var(--code-text);
            padding: 16px;
            border-radius: 6px;
            overflow-x: auto;
            font-family: Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace;
            font-size: 14px;
            line-height: 1.5;
            margin: 12px 0;
        }
        code {
            font-family: Consolas, Monaco, monospace;
            background: rgba(175,184,193,0.2);
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 0.9em;
        }
        pre code {
            background: none;
            padding: 0;
            font-size: inherit;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 16px 0;
        }
        th, td {
            border: 1px solid var(--border);
            padding: 10px 12px;
            text-align: left;
            vertical-align: top;
        }
        th {
            background: #f0f3f6;
            font-weight: 600;
        }
        .badge {
            display: inline-block;
            padding: 2px 8px;
            border-radius: 4px;
            font-weight: bold;
            font-size: 13px;
            color: #fff;
            text-align: center;
            min-width: 56px;
        }
        .s1xx { background: #57606a; }
        .s2xx { background: #1f883d; }
        .s3xx { background: #0969da; }
        .s4xx { background: #9a6700; }
        .s5xx { background: #cf222e; }
        .note {
            background: #ddf4ff;
            border-left: 4px solid #0969da;
            padding: 12px 16px;
            border-radius: 4px;
            margin: 12px 0;
        }
        .warn {
            background: #fff8c5;
            border-left: 4px solid #d4a72c;
            padding: 12px 16px;
            border-radius: 4px;
            margin: 12px 0;
        }
    </style>
</head>
<body>
<div class="container">
    <h1>常见 HTTP 响应数据格式详解</h1>

    <!-- 1. 基本结构 -->
    <h2>1. HTTP 响应基本结构</h2>
    <div class="card">
        <p>一个标准的 HTTP 响应报文由以下四部分组成：</p>
        <pre><code>状态行 (Status Line)
响应头 (Response Headers)
空行 (Empty Line)
响应体 (Response Body，可选)</code></pre>

        <h3>示例结构说明</h3>
        <pre><code>HTTP/1.1 200 OK                        <span style="color:#7ee787;">← 状态行：协议版本 + 状态码 + 状态描述</span>
Content-Type: application/json          <span style="color:#7ee787;">← 响应头开始</span>
Content-Length: 45
Date: Sat, 26 Dec 2026 12:00:00 GMT
Cache-Control: no-cache
                                        <span style="color:#7ee787;">← 空行（必须有）</span>
{ "id": 1001, "name": "张三" }          <span style="color:#7ee787;">← 响应体（可选）</span></code></pre>
    </div>

    <!-- 2. 常见状态码 -->
    <h2>2. 常见 HTTP 状态码</h2>
    <div class="card">
        <table>
            <thead>
                <tr>
                    <th>状态码</th>
                    <th>类别</th>
                    <th>含义</th>
                    <th>典型场景</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><span class="badge s1xx">101</span></td>
                    <td>1xx 信息</td>
                    <td>Switching Protocols</td>
                    <td>WebSocket 协议升级</td>
                </tr>
                <tr>
                    <td><span class="badge s2xx">200</span></td>
                    <td>2xx 成功</td>
                    <td>OK</td>
                    <td>请求成功，返回数据</td>
                </tr>
                <tr>
                    <td><span class="badge s2xx">201</span></td>
                    <td>2xx 成功</td>
                    <td>Created</td>
                    <td>POST 创建资源成功</td>
                </tr>
                <tr>
                    <td><span class="badge s2xx">204</span></td>
                    <td>2xx 成功</td>
                    <td>No Content</td>
                    <td>DELETE/PUT 成功且无返回体</td>
                </tr>
                <tr>
                    <td><span class="badge s3xx">301</span></td>
                    <td>3xx 重定向</td>
                    <td>Moved Permanently</td>
                    <td>永久重定向到新地址</td>
                </tr>
                <tr>
                    <td><span class="badge s3xx">302</span></td>
                    <td>3xx 重定向</td>
                    <td>Found</td>
                    <td>临时重定向</td>
                </tr>
                <tr>
                    <td><span class="badge s3xx">304</span></td>
                    <td>3xx 缓存</td>
                    <td>Not Modified</td>
                    <td>资源未变化，使用本地缓存</td>
                </tr>
                <tr>
                    <td><span class="badge s4xx">400</span></td>
                    <td>4xx 客户端错误</td>
                    <td>Bad Request</td>
                    <td>请求参数格式错误</td>
                </tr>
                <tr>
                    <td><span class="badge s4xx">401</span></td>
                    <td>4xx 客户端错误</td>
                    <td>Unauthorized</td>
                    <td>未登录或 Token 无效</td>
                </tr>
                <tr>
                    <td><span class="badge s4xx">403</span></td>
                    <td>4xx 客户端错误</td>
                    <td>Forbidden</td>
                    <td>已登录但无权限访问</td>
                </tr>
                <tr>
                    <td><span class="badge s4xx">404</span></td>
                    <td>4xx 客户端错误</td>
                    <td>Not Found</td>
                    <td>资源不存在</td>
                </tr>
                <tr>
                    <td><span class="badge s4xx">405</span></td>
                    <td>4xx 客户端错误</td>
                    <td>Method Not Allowed</td>
                    <td>请求方法不被支持</td>
                </tr>
                <tr>
                    <td><span class="badge s5xx">500</span></td>
                    <td>5xx 服务端错误</td>
                    <td>Internal Server Error</td>
                    <td>服务器内部异常</td>
                </tr>
                <tr>
                    <td><span class="badge s5xx">502</span></td>
                    <td>5xx 服务端错误</td>
                    <td>Bad Gateway</td>
                    <td>网关收到无效响应</td>
                </tr>
                <tr>
                    <td><span class="badge s5xx">503</span></td>
                    <td>5xx 服务端错误</td>
                    <td>Service Unavailable</td>
                    <td>服务过载或维护中</td>
                </tr>
                <tr>
                    <td><span class="badge s5xx">504</span></td>
                    <td>5xx 服务端错误</td>
                    <td>Gateway Timeout</td>
                    <td>网关等待上游超时</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- 3. 常见响应体数据格式 -->
    <h2>3. 常见响应体（Body）数据格式</h2>
    <div class="card">
        <table>
            <thead>
                <tr>
                    <th>Content-Type</th>
                    <th>格式</th>
                    <th>说明</th>
                    <th>常见场景</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><code>application/json</code></td>
                    <td>JSON</td>
                    <td>现代 REST API 最常用</td>
                    <td>接口数据返回</td>
                </tr>
                <tr>
                    <td><code>text/html</code></td>
                    <td>HTML</td>
                    <td>网页文档</td>
                    <td>浏览器访问页面</td>
                </tr>
                <tr>
                    <td><code>text/plain</code></td>
                    <td>纯文本</td>
                    <td>无格式文本</td>
                    <td>简单文本、日志</td>
                </tr>
                <tr>
                    <td><code>application/xml</code> / <code>text/xml</code></td>
                    <td>XML</td>
                    <td>结构化标记语言</td>
                    <td>传统接口、SOAP、RSS</td>
                </tr>
                <tr>
                    <td><code>application/octet-stream</code></td>
                    <td>二进制流</td>
                    <td>任意二进制数据</td>
                    <td>文件下载</td>
                </tr>
                <tr>
                    <td><code>image/png</code> / <code>image/jpeg</code></td>
                    <td>图片</td>
                    <td>图像二进制</td>
                    <td>图片资源</td>
                </tr>
                <tr>
                    <td><code>application/pdf</code></td>
                    <td>PDF</td>
                    <td>PDF 文档</td>
                    <td>PDF 预览/下载</td>
                </tr>
                <tr>
                    <td><code>text/event-stream</code></td>
                    <td>SSE 事件流</td>
                    <td>服务器单向推送</td>
                    <td>实时消息、AI 流式输出</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- 4. 原始响应报文示例 -->
    <h2>4. 常见原始响应报文示例</h2>

    <h3>4.1 JSON 响应（200 OK）</h3>
    <div class="card">
<pre><code>HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 68
Date: Sat, 26 Dec 2026 12:00:00 GMT
Server: nginx/1.24.0

{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1001,
    "name": "张三"
  }
}</code></pre>
    </div>

    <h3>4.2 HTML 响应（200 OK）</h3>
    <div class="card">
<pre><code>HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8
Content-Length: 138
Cache-Control: max-age=3600

&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;&lt;title&gt;首页&lt;/title&gt;&lt;/head&gt;
&lt;body&gt;&lt;h1&gt;Hello World&lt;/h1&gt;&lt;/body&gt;
&lt;/html&gt;</code></pre>
    </div>

    <h3>4.3 重定向响应（302 Found）</h3>
    <div class="card">
<pre><code>HTTP/1.1 302 Found
Location: https://www.example.com/new-login
Content-Type: text/html; charset=utf-8
Content-Length: 0</code></pre>
        <div class="note">
            重定向响应通常没有响应体，客户端根据 <code>Location</code> 头自动跳转。
        </div>
    </div>

    <h3>4.4 客户端错误响应（404 Not Found）</h3>
    <div class="card">
<pre><code>HTTP/1.1 404 Not Found
Content-Type: application/json; charset=utf-8
Content-Length: 46

{
  "code": 404,
  "message": "Resource not found"
}</code></pre>
    </div>

    <h3>4.5 服务端错误响应（500 Internal Server Error）</h3>
    <div class="card">
<pre><code>HTTP/1.1 500 Internal Server Error
Content-Type: application/json; charset=utf-8
Content-Length: 52

{
  "code": 500,
  "message": "Internal server error"
}</code></pre>
    </div>

    <h3>4.6 文件下载响应</h3>
    <div class="card">
<pre><code>HTTP/1.1 200 OK
Content-Type: application/octet-stream
Content-Disposition: attachment; filename="report.pdf"
Content-Length: 1048576

&lt;二进制文件内容...&gt;</code></pre>
        <div class="warn">
            <code>Content-Disposition: attachment</code> 会触发浏览器下载，而不是直接打开。
        </div>
    </div>

    <h3>4.7 SSE 流式响应（AI / 实时推送）</h3>
    <div class="card">
<pre><code>HTTP/1.1 200 OK
Content-Type: text/event-stream; charset=utf-8
Cache-Control: no-cache
Connection: keep-alive

data: {"token":"Hello"}

data: {"token":" World"}

data: [DONE]</code></pre>
    </div>

    <!-- 5. 常见响应头 -->
    <h2>5. 常见响应头字段</h2>
    <div class="card">
        <table>
            <thead>
                <tr>
                    <th>响应头</th>
                    <th>说明</th>
                    <th>示例值</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><code>Content-Type</code></td>
                    <td>响应体的 MIME 类型及编码</td>
                    <td><code>application/json; charset=utf-8</code></td>
                </tr>
                <tr>
                    <td><code>Content-Length</code></td>
                    <td>响应体字节长度</td>
                    <td><code>1024</code></td>
                </tr>
                <tr>
                    <td><code>Content-Encoding</code></td>
                    <td>响应体压缩方式</td>
                    <td><code>gzip</code> / <code>br</code></td>
                </tr>
                <tr>
                    <td><code>Content-Disposition</code></td>
                    <td>控制文件内联显示或下载</td>
                    <td><code>attachment; filename="a.pdf"</code></td>
                </tr>
                <tr>
                    <td><code>Location</code></td>
                    <td>重定向目标地址</td>
                    <td><code>https://example.com/login</code></td>
                </tr>
                <tr>
                    <td><code>Set-Cookie</code></td>
                    <td>服务端向客户端设置 Cookie</td>
                    <td><code>sessionid=abc; HttpOnly; Path=/</code></td>
                </tr>
                <tr>
                    <td><code>Cache-Control</code></td>
                    <td>缓存策略</td>
                    <td><code>no-cache</code> / <code>max-age=3600</code></td>
                </tr>
                <tr>
                    <td><code>ETag</code></td>
                    <td>资源版本标识，用于缓存校验</td>
                    <td><code>"686897696a7c876b7e"</code></td>
                </tr>
                <tr>
                    <td><code>Access-Control-Allow-Origin</code></td>
                    <td>CORS 跨域允许来源</td>
                    <td><code>*</code> 或指定域名</td>
                </tr>
                <tr>
                    <td><code>WWW-Authenticate</code></td>
                    <td>401 时提示认证方式</td>
                    <td><code>Bearer realm="api"</code></td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- 6. 前端处理响应示例 -->
    <h2>6. 前端如何读取响应数据（fetch 示例）</h2>
    <div class="card">
<pre><code>fetch('/api/users/1001')
  .then(response =&gt; {
    console.log(response.status);        // 200
    console.log(response.headers.get('Content-Type'));

    if (!response.ok) {
      throw new Error('HTTP error: ' + response.status);
    }
    return response.json();              // 解析 JSON 响应体
  })
  .then(data =&gt; {
    console.log(data.name);              // 张三
  })
  .catch(err =&gt; console.error(err));</code></pre>

        <div class="note">
            根据 <code>Content-Type</code> 选择合适的解析方式：
            <code>response.json()</code>、<code>response.text()</code>、
            <code>response.blob()</code>、<code>response.arrayBuffer()</code>。
        </div>
    </div>
</div>
</body>
</html>

<h2>Web服务器 Tomcat</h2>

web服务器是一个应该程序（软件），对HTTP协议的操作进行封装，使得程序员不必直接对协议进行操作，让Web开发更加便捷。主要功能是“提供网上信息浏览服务”。

tomcat : 是Apache软件基金会的一个核心项目，是一个开源免费的轻量级的Web服务器。支持Java Servlet、JSP、EL，少量JavaEE规范等技术。

JavaEE：JavaEnterprise Edition，Java企业版。指Java企业级开发的技术总和。包含13项技术规范:JDBC、JNDI、EJB、RMI、JSP、Servlet、XML、JMS、JavaIDL、JTS、JTA、Java Mail、JAF

Tomcat : 也被称为Web容器、Servlet容器。Servlet需要依赖于Tomcat才能运行。

<div style="text-align:center;">
<img src="../assets/gif/Mavenweb.png" style="width:280px; max-width:100%;" alt="Mavenweb.png"></div>
