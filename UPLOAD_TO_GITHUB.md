# 📤 一键上传到 GitHub

**项目**: 轻内容笔记小程序  
**准备状态**: ✅ 就绪

---

## ✅ 当前状态

- ✅ Git 仓库已初始化
- ✅ 已提交 2 个 commit
- ✅ 33 个文件（3717+ 行代码）
- ✅ .gitignore 已配置
- ✅ README.md 已创建

**提交历史**:
```
c29bf66 docs: 添加 GitHub 上传指南
4717a50 feat: 轻内容笔记小程序 v1.0.5
```

---

## 🚀 上传步骤

### 步骤 1：在 GitHub 创建仓库

**浏览器访问**: https://github.com/new

**填写信息**:
- **Repository name**: `content-tool-miniapp`
- **Description**: 轻内容笔记小程序 - 简约的微信小程序，提供笔记、每日一句和随机名言功能
- **Public** (公开) 或 **Private** (私有)
- ❌ **不要勾选** "Add a README file"
- ❌ **不要勾选** "Add .gitignore"
- ❌ **不要勾选** "Choose a license"

**点击**: "Create repository"

---

### 步骤 2：复制仓库地址

创建后会显示：
```bash
git remote add origin https://github.com/YOUR_USERNAME/content-tool-miniapp.git
```

**复制这个地址**（替换 YOUR_USERNAME 为你的 GitHub 用户名）

---

### 步骤 3：执行推送命令

**在终端执行**：

```bash
# 进入项目目录
cd /home/yt/.openclaw/workspace/content-tool-miniapp

# 关联远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/YOUR_USERNAME/content-tool-miniapp.git

# 推送到 GitHub
git push -u origin main
```

---

### 步骤 4：输入认证信息

**推送时会提示**：
```
Username for 'https://github.com': 你的 GitHub 用户名
Password for 'https://github.com': 
```

**密码使用 Personal Access Token**（不是登录密码）

---

## 🔐 获取 Personal Access Token

### 如果没有 Token，按以下步骤创建：

1. **访问**: https://github.com/settings/tokens

2. **点击**: "Generate new token" → "Generate new token (classic)"

3. **填写**:
   - **Note**: `content-tool-miniapp upload`
   - **Expiration**: 选择 "90 days" 或更长
   - **Scopes**: 勾选以下权限：
     - ✅ `repo` (Full control of private repositories)
     - ✅ `workflow` (Update GitHub Action workflows)
     - ✅ `read:org` (Read org membership)

4. **点击**: "Generate token"（页面底部绿色按钮）

5. **立即复制 Token**（格式：`ghp_xxxxxxxxxxxx`）
   - ⚠️ **只显示一次！**
   - 💾 保存到安全地方（密码管理器）

6. **推送时使用 Token 作为密码**

---

## ✅ 验证上传成功

**访问你的仓库**：
```
https://github.com/YOUR_USERNAME/content-tool-miniapp
```

**检查内容**：
- ✅ README.md
- ✅ app.js
- ✅ pages/ 目录
- ✅ utils/ 目录
- ✅ 2 个 commits

---

## 🔄 后续更新

**日常开发后推送**：

```bash
# 1. 提交更改
git add .
git commit -m "feat: 添加 XXX 功能"

# 2. 推送
git push origin main
```

**发布版本**：

```bash
# 1. 打标签
git tag v1.0.5
git push origin v1.0.5

# 2. 在 GitHub 创建 Release
# https://github.com/YOUR_USERNAME/content-tool-miniapp/releases
```

---

## 📞 需要帮助？

### 常见问题

**Q: 推送失败 "repository not found"**
A: 检查仓库地址是否正确，确认仓库已创建

**Q: 认证失败 "Authentication failed"**
A: 使用 Personal Access Token，不是登录密码

**Q: Token 过期了**
A: 重新生成 Token，更新本地凭据：
```bash
git credential-osxkeychain erase
# 然后重新 push，会提示重新输入
```

**Q: 如何切换为 Private 仓库**
A: 在 GitHub 仓库 Settings → Danger Zone → Change visibility

---

## 📊 项目信息

| 项目 | 信息 |
|------|------|
| **仓库名** | content-tool-miniapp |
| **版本** | v1.0.5 |
| **文件数** | 33 个 |
| **代码量** | 3717+ 行 |
| **AppID** | wxaafe3e4836b65af0 |
| **状态** | 体验版测试中 |

---

**准备就绪，开始上传吧！** 🚀
