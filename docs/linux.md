# Linux 常用命令速查手册

> 面向初学者：从文件操作到进程管理，覆盖日常最常用的命令。

## 目录

1. [文件与目录操作](#1)
2. [文件内容查看](#2)
3. [文件搜索与查找](#3)
4. [系统信息与状态](#4)
5. [进程与服务管理](#5)
6. [权限与用户](#6)
7. [磁盘与存储](#7)
8. [网络相关](#8)
9. [压缩与解压](#9)
10. [管道与组合技巧](#10)

---

## 1. 文件与目录操作

| 命令 | 作用 | 示例 |
|---|---|---|
| `pwd` | 显示当前路径 | `pwd` |
| `ls` | 列出目录内容 | `ls -la`（含隐藏文件+详细信息） |
| `cd` | 切换目录 | `cd ~` 回家目录；`cd -` 回上一个目录 |
| `mkdir` | 创建目录 | `mkdir -p a/b/c`（递归创建） |
| `touch` | 创建空文件 | `touch test.txt` |
| `cp` | 复制 | `cp -r src/ dest/`（递归复制目录） |
| `mv` | 移动 / 重命名 | `mv old.txt new.txt` |
| `rm` | 删除 | `rm -rf dir/`（⚠️ 谨慎使用） |

```bash
# 常用组合
ls -lh              # human-readable 大小
cp -i a.txt b.txt   # 覆盖前询问
rm -i *.log         # 删除前逐个确认
```

## 2. 文件内容查看

| 命令 | 作用 |
|---|---|
| `cat file` | 显示全文 |
| `less file` | 分页查看（`q` 退出） |
| `head -n 10 file` | 看前 10 行 |
| `tail -n 10 file` | 看后 10 行 |
| `tail -f log` | 实时追踪日志（Ctrl+C 退出） |
| `wc -l file` | 统计行数 |

```bash
tail -f /var/log/syslog        # 实时看系统日志
head -20 file | tail -10       # 看第 11~20 行
```

## 3. 文件搜索与查找

```bash
find /home -name "*.cpp"              # 按名字找
find . -type f -mtime -7              # 7 天内修改过的文件
grep -rn "TODO" ./src                 # 递归搜索内容并显示行号
grep -i "error" log.txt               # 忽略大小写
locate filename                       # 快速定位（需先 updatedb）
```

> 💡 `find` 找文件，`grep` 找内容，两者经常配合 `|` 管道使用。

## 4. 系统信息与状态

| 命令 | 作用 |
|---|---|
| `uname -a` | 内核与系统信息 |
| `whoami` | 当前用户 |
| `uptime` | 运行时长与负载 |
| `top` / `htop` | 实时进程与资源占用 |
| `free -h` | 内存使用 |
| `df -h` | 磁盘空间 |
| `date` | 当前时间 |

```bash
cat /etc/os-release     # 查看发行版
nproc                   # CPU 核数
```

## 5. 进程与服务管理

```bash
ps aux                    # 查看所有进程
ps -ef | grep nginx       # 找特定进程
kill -9 PID              # 强制结束进程
pkill -f name            # 按名字结束
jobs                     # 后台任务
systemctl status ssh     # 查看服务状态（systemd 系统）
systemctl restart nginx  # 重启服务
```

## 6. 权限与用户

```bash
chmod +x script.sh        # 加执行权限
chmod 755 file            # rwxr-xr-x
chown user:group file     # 改属主
sudo command              # 以管理员身份执行
su - username             # 切换用户
id                        # 查看用户 ID 与组
```

> 权限三位一组：`r=4` 读、`w=2` 写、`x=1` 执行。`755` = 属主 rwx，其他人 r-x。

## 7. 磁盘与存储

```bash
df -h                     # 各分区使用率
du -sh dir/               # 目录总大小
du -h --max-depth=1       # 子目录大小
mount /dev/sdb1 /mnt      # 挂载设备
lsblk                     # 列出块设备
```

## 8. 网络相关

```bash
ping host                 # 测试连通性
curl -I https://example.com  # 看响应头
wget url                  # 下载文件
ip addr                   # 查看 IP（新）
ifconfig                  # 查看 IP（旧）
netstat -tulnp            # 监听端口
ss -tulnp                 # 更快的端口查看
ssh user@host             # 远程登录
scp file user@host:/path  # 远程传文件
```

## 9. 压缩与解压

```bash
tar -czvf archive.tar.gz dir/    # 打包并 gzip 压缩
tar -xzvf archive.tar.gz         # 解压
tar -xvf archive.tar.xz          # 解压 xz
unzip file.zip                   # 解压 zip
zip -r file.zip dir/             # 压缩为 zip
gzip file                        # 压缩为 .gz
```

> 记法：`c` 创建 / `x` 解压 / `z` gzip / `v` 显示过程 / `f` 指定文件名。

## 10. 管道与组合技巧

```bash
# 管道：把前一个命令的输出交给后一个
cat log.txt | grep "ERROR" | wc -l     # 统计错误行数

# 重定向
command > out.txt        # 标准输出覆盖写入
command >> out.txt       # 追加
command 2> err.txt       # 错误输出
command &> all.txt       # 全部输出

# 后台运行
command &                # 后台
nohup command &          # 退出终端仍继续
```

---

## 附录：易混淆点速记

| 易混 | 区别 |
|---|---|
| `rm -rf /` vs `rm -rf ./dir` | 前者会删系统，**永远别执行** |
| `>` vs `>>` | 覆盖 vs 追加 |
| `cp -r` | 复制目录必须加 `-r` |
| `chmod 777` | 所有人可读写执行，尽量别用 |
| `find` vs `locate` | 实时精确 vs 索引快速（可能不是最新） |

> 💡 多动手练：`man 命令` 查手册，`命令 --help` 看速览。
