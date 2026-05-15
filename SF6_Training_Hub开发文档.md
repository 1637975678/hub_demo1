# SF6 Training Hub开发文档

---

# 一、项目简介

## 项目名称

SF6 Training Hub

---

## 项目定位

《Street Fighter 6》角色资料 + 连招社区 + AI 连招推荐平台。

当前版本目标：

```txt
期末前完成主要功能
```

项目核心：

- 角色资料
- 帧数表
- 连招展示
- 社区发帖
- AI 连招推荐

---

# 二、技术栈

## 前端

- Vue3
- Vue Router
- Pinia
- Element Plus
- Axios

---

## 后端

- Spring Boot
- MyBatis Plus
- JWT

---

## 数据库

- MySQL

---

# 三、功能模块

---

# 3.1 首页

## 功能

- 热门角色展示
- 热门连招展示
- 搜索栏

---

## 页面结构

```txt
首页
├── Header
├── 热门角色
├── 热门连招
├── 社区帖子
└── Footer
```

---

# 3.2 角色系统

## 功能

展示各个角色的：

- 基础介绍
- 帧数表
- 连招

---

## 页面结构

```txt
角色列表
└── 角色详情
    ├── 角色介绍
    ├── 帧数表
    └── 连招列表
```

---

## 角色字段

```sql
characters
├── id
├── name
├── avatar
├── difficulty
├── tier
├── description
```

---

# 3.3 帧数表

## 功能

展示角色技能数据：

直接由SF6官网获取每个角色相应拳脚及必杀技的发生帧数以及后摇帧数

最终以表格的形式展示咋每个角色的介绍页面

# 3.4 连招系统

## 功能

展示角色连招。

支持：

- 新手连招
- 高伤连招
- 角落连招

---

## 页面功能

- 连招列表
- 连招详情
- 连招搜索

---

## 数据表

```sql
combos
├── id
├── character_id
├── starter
├── combo_text
├── damage
├── drive_cost
├── sa_cost
├── difficulty
├── corner_only
├── video_url
├── created_at
```

---

# 3.5 用户系统

## 功能

- 注册
- 登录
- JWT 鉴权

## 数据表

```sql
users
├── id
├── username
├── password
├── avatar
├── created_at
```

---

# 3.6 社区系统

## 功能

用户可以：

- 发帖（发布相应角色的连招/与其他玩家进行交流）
- 评论

## 数据表

```sql
posts
├── id
├── user_id
├── title
├── content
├── image_url
├── created_at
```

---

## 评论表

```sql
comments
├── id
├── post_id
├── user_id
├── content
├── created_at
```

---

# 3.7 AI 连招推荐

## 功能

用户输入：

- 角色
- 起手式

系统自动推荐连段。

---

## 示例

### 用户输入

```txt
角色：Cammy
起手：2MK
```

---

### 系统输出

```txt
2MK > DR > 5HP > 623HK
```

并返回：

- 伤害
- Drive 消耗
- 难度

---

## 实现方式

```txt
数据库检索 + AI 格式化输出
```

---

## AI 工作流

```txt
用户输入
→ 查询数据库
→ 返回匹配连招
→ AI 美化结果
```

# 五、接口设计

---

# 用户接口

## 注册

```http
POST /api/auth/register
```

---

## 登录

```http
POST /api/auth/login
```

---

# 角色接口

## 获取角色列表

```http
GET /api/characters
```

---

## 获取角色详情

```http
GET /api/characters/{id}
```

---

## 获取帧数表

```http
GET /api/characters/{id}/frames
```

---

## 获取连招

```http
GET /api/characters/{id}/combos
```

---

# 社区接口

## 获取帖子

```http
GET /api/posts
```

---

## 发布帖子

```http
POST /api/posts
```

---

## 评论帖子

```http
POST /api/posts/{id}/comments
```

---

# AI 接口

## AI 连招推荐

```http
POST /api/ai/combo
```

# 六、部署方案

## 前端

推荐：

- Vercel
- Netlify

---

## 后端

推荐：

- 腾讯云
- 阿里云
- Railway

---

## 数据库

推荐：

- MySQL 

---

# 当前项目目标

当前目标：

```txt
做出一个真正可上线的 SF6 工具网站
```



项目前景：

```
个人认为项目可拓展为格斗游戏TrainingHub而非单个游戏，类似于一个格斗游戏玩家的专属论坛+工具
```

