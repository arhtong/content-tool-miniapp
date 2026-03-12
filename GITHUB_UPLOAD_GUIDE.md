# 📤 GitHub 上传指南

**项目**: 轻内容笔记小程序  
**创建时间**: 2026-03-12 14:50

---

## ✅ 已完成准备

1. **Git 仓库初始化** ✅
   ```bash
   cd /home/yt/.openclaw/workspace/content-tool-miniapp
   git init
   git branch -m main
   ```

2. **添加 .gitignore** ✅
   - 排除临时文件
   - 排除测试报告
   - 排除 IDE 配置

3. **创建 README.md** ✅
   - 项目说明
   - 功能介绍
   - 安装步骤
   - 使用指南

4. **首次提交** ✅
   ```bash
   git add .
   git commit -m "feat: 轻内容笔记小程序 v1.0.5"
   ```

---

## 📝 上传到 GitHub（手动方式）

### 方式 1：使用 GitHub Desktop（推荐）

1. **下载 GitHub Desktop**
   - Windows: https://central.github.com/deployments/desktop/desktop/latest/win32
   - Mac: https://central.github.com/deployments/desktop/desktop/latest/darwin

2. **登录 GitHub 账号**

3. **添加本地仓库**
   - File → Add Local Repository
   - 选择目录：`/home/yt/.openclaw/workspace/content-tool-miniapp`

4. **发布到 GitHub**
   - 点击右上角 "Publish repository"
   - 填写仓库名称：`content-tool-miniapp`
   - 选择 Public（公开）或 Private（私有）
   - 点击 "Publish"

---

### 方式 2：使用 Git 命令行

1. **在 GitHub 创建新仓库**
   - 访问：https://github.com/new
   - 仓库名：`content-tool-miniapp`
   - 描述：轻内容笔记小程序 - 简约的微信小程序
   - 选择 Public 或 Private
   - 不要勾选 "Initialize this repository with a README"
   - 点击 "Create repository"

2. **关联远程仓库**
   ```bash
   cd /home/yt/.openclaw/workspace/content-tool-miniapp
   git remote add origin https://github.com/YOUR_USERNAME/content-tool-miniapp.git
   ```

3. **推送到 GitHub**
   ```bash
   git push -u origin main
   ```

4. **输入 GitHub 账号密码**
   - 用户名：你的 GitHub 用户名
   - 密码：GitHub Personal Access Token（不是登录密码）

---

### 方式 3：使用 VS Code

1. **打开项目文件夹**
   - VS Code → File → Open Folder
   - 选择：`/home/yt/.openclaw/workspace/content-tool-miniapp`

2. **点击源代码管理图标**（左侧第三个）

3. **发布到 GitHub**
   - 点击 "Publish to GitHub"
   - 选择 Public 或 Private
   - 点击 "Publish"

---

## 🔐 获取 Personal Access Token

如果命令行推送需要密码，需要使用 Personal Access Token：

1. **访问 GitHub Settings**
   - https://github.com/settings/tokens

2. **生成新 Token**
   - 点击 "Generate new token (classic)"
   - 填写 Note：`content-tool-miniapp`
   - 选择过期时间：90 天或更长
   - 勾选权限：`repo`（全部勾选）

3. **复制 Token**
   - 点击 "Generate token"
   - **立即复制 Token**（只显示一次！）
   - 保存到安全地方

4. **使用 Token 推送**
   ```bash
   git push -u origin main
   # 用户名：你的 GitHub 用户名
   # 密码：刚才复制的 Token
   ```

---

## 📊 推送后验证

1. **访问 GitHub 仓库**
   ```
   https://github.com/YOUR_USERNAME/content-tool-miniapp
   ```

2. **检查文件**
   - README.md ✅
   - app.js ✅
   - pages/ ✅
   - utils/ ✅

3. **查看提交历史**
   - 点击 "Commits"
   - 应该看到首次提交记录

---

## 🔄 后续更新流程

### 日常开发更新

```bash
# 1. 修改代码后
git add .

# 2. 提交更改
git commit -m "feat: 添加 XXX 功能"

# 3. 推送到 GitHub
git push origin main
```

### 版本发布

```bash
# 1. 更新版本号（app.json）
# 2. 更新 CHANGELOG.md
# 3. 打标签
git tag v1.0.5
git push origin v1.0.5
```

---

## 📁 推荐仓库结构

```
content-tool-miniapp/
├── .gitignore          ✅ 已创建
├── README.md           ✅ 已创建
├── CHANGELOG.md        ✅ 已创建
├── app.js              ✅ 已提交
├── app.json            ✅ 已提交
├── app.wxss            ✅ 已提交
├── project.config.json ✅ 已提交
├── pages/              ✅ 已提交
├── utils/              ✅ 已提交
├── images/             ✅ 已提交
├── docs/               📝 文档目录（可选）
└── scripts/            🛠️ 脚本目录（可选）
```

---

## 🎯 下一步

1. **选择上传方式**（推荐 GitHub Desktop）
2. **创建 GitHub 仓库**
3. **推送代码**
4. **分享仓库链接**

---

## 📞 需要帮助？

**常见问题**:

Q: 推送失败怎么办？
A: 检查网络连接，确认 GitHub 账号登录状态

Q: Token 过期了怎么办？
A: 重新生成 Token，更新本地凭据

Q: 如何设置 Private 仓库？
A: 创建仓库时选择 Private，或在 Settings 中修改

---

**准备就绪，随时可以上传！** 🚀
