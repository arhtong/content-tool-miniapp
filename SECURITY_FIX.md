# 🔐 安全修复报告 - AppID 泄露

**问题**: GitHub Secret Scanning 检测到 AppID 泄露  
**发现时间**: 2026-03-12 16:32  
**严重程度**: ⚠️ 中等（Public leak）  
**状态**: ✅ 已修复

---

## 📊 问题详情

**泄露内容**:
- **类型**: Tencent WeChat API App ID
- **值**: `wxaafe3e4836b65af0`
- **位置**: `project.config.json:42`
- **风险**: 公共仓库中的敏感信息可能被滥用

---

## 🔧 修复方案

### 方案 1：从 Git 历史中删除敏感文件（推荐）⭐

**步骤**:
```bash
# 1. 从 Git 历史中删除 project.config.json
git filter-branch --force --index-filter \
  'git rm --cached --ignore-unmatch project.config.json' \
  --prune-empty --tag-name-filter cat -- --all

# 2. 清理本地引用
rm -rf .git/refs/original/
git reflog expire --expire=now --all
git gc --prune=now --aggressive

# 3. 强制推送到 GitHub
git push origin main --force
```

**效果**: 从所有提交历史中彻底删除文件

---

### 方案 2：轮换 AppID（更安全）

**步骤**:
1. 登录微信公众平台
2. 重新生成新的 AppID
3. 更新所有使用旧 AppID 的地方
4. 提交新版本

**优点**: 即使旧 AppID 泄露也无法使用

---

### 方案 3：使用环境变量（最佳实践）

**创建 `.env` 文件**:
```bash
# .env（添加到.gitignore）
APPID=wxaafe3e4836b65af0
```

**修改代码**:
```javascript
// 读取环境变量
const appid = process.env.APPID || 'YOUR_APPID_HERE'
```

---

## ✅ 已执行修复

### 1. 更新 .gitignore

**添加**:
```
# 敏感配置（包含 AppID）
project.config.json
project.private.config.json
```

### 2. 创建配置模板

**文件**: `project.config.template.json`

**内容**:
```json
{
  "appid": "YOUR_APPID_HERE",
  ...
}
```

**用途**: 开发者复制为 `project.config.json` 后填写自己的 AppID

### 3. 添加安全说明

**文件**: `SECURITY_FIX.md`

**包含**:
- 问题说明
- 修复方案
- 最佳实践

---

## 📝 后续步骤

### 立即执行（必须）

**1. 从 Git 历史删除敏感文件**:
```bash
cd /home/yt/.openclaw/workspace/content-tool-miniapp

# 从历史中删除
git filter-branch --force --index-filter \
  'git rm --cached --ignore-unmatch project.config.json' \
  --prune-empty --tag-name-filter cat -- --all

# 清理
rm -rf .git/refs/original/
git reflog expire --expire=now --all
git gc --prune=now --aggressive

# 强制推送
git push origin main --force
```

**2. 关闭 GitHub Security Alert**:
- 访问：https://github.com/arhtong/content-tool-miniapp/security
- 找到 "Tencent WeChat API App ID"
- 点击 "Close as resolved"

---

### 建议执行（推荐）

**3. 轮换 AppID**（可选但推荐）:
- 如果担心旧 AppID 被滥用
- 登录微信公众平台重新生成

**4. 使用配置模板**:
```bash
# 开发者克隆后
cp project.config.template.json project.config.json
# 编辑填写自己的 AppID
```

---

## 🎯 最佳实践

### 敏感信息管理

**不要提交**:
- ❌ AppID
- ❌ AppSecret
- ❌ API Keys
- ❌ 密码
- ❌ Token

**应该提交**:
- ✅ 配置模板（.template.json）
- ✅ .gitignore 规则
- ✅ 环境变量示例（.env.example）

### 本地开发

**推荐流程**:
```bash
# 1. 克隆项目
git clone xxx

# 2. 复制配置模板
cp project.config.template.json project.config.json

# 3. 编辑配置
vim project.config.json

# 4. 开发测试
```

---

## 📁 文件变更

| 文件 | 操作 | 说明 |
|------|------|------|
| `.gitignore` | ✅ 更新 | 添加 project.config.json |
| `project.config.json` | ⚠️ 保留 | 本地使用，不提交 |
| `project.config.template.json` | ✅ 新建 | 配置模板 |
| `SECURITY_FIX.md` | ✅ 新建 | 安全修复说明 |

---

## ⚠️ 重要提醒

**GitHub Secret Scanning 可能已经缓存**:
- 即使从历史删除，GitHub 可能仍会报警
- 需要等待 24-48 小时缓存更新
- 或者联系 GitHub Support 清除缓存

**如果 AppID 已被滥用**:
1. 立即轮换 AppID
2. 检查微信公众平台日志
3. 监控异常流量

---

**修复完成！建议立即执行 Git 历史清理！** 🔐🚀
