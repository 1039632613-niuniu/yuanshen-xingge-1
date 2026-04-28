# 上传到 GitHub（跟着做）

你的项目已在文件夹 `Desktop\yuanshen` 里完成 **首次 git 提交**，分支名为 **`main`**。

## 1. 在 GitHub 新建空仓库

1. 打开 https://github.com/new  
2. **Repository name** 例如：`yuanshen`（可自定，会出现在链接里）  
3. 选 **Public**  
4. **不要**勾选 README / .gitignore / license（本地已有文件）  
5. 点 **Create repository**

## 2. 把本地推上去

在 **PowerShell** 或 **Git Bash** 里进入目录后执行（把 `你的用户名` 和 `仓库名` 换成真的）：

```bash
cd C:\Users\niuben\Desktop\yuanshen
git remote add origin https://github.com/你的用户名/仓库名.git
git push -u origin main
```

第一次会提示登录 GitHub：用 **浏览器授权** 或 **Personal Access Token**（按 GitHub 当前提示操作即可）。

## 3. 开启 GitHub Pages

1. 打开该仓库 **Settings → Pages**  
2. **Branch** 选 `main`，文件夹选 **`/ (root)`**  
3. 保存，等 1～3 分钟  

访问地址一般是：

`https://你的用户名.github.io/仓库名/`

## 4. 建议改成本地 Git 身份（再推公开库前）

仅本机执行一次（换成你的邮箱和昵称）：

```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱@xx.com"
```

（当前本仓库为完成提交曾设过临时本地身份，你可改为自己的。）

## 5. 以后只改题目时

1. 编辑 `quiz-data.json`  
2. 保存后执行：

```bash
cd C:\Users\niuben\Desktop\yuanshen
git add -A
git commit -m "update quiz"
git push
```

几分钟后网页会更新。
