# BELL AI - Search Section Layout Design

## Overview

BELL AI Search 页面采用 **Section 式横向滑动设计**，节省垂直空间，提供更精致、更像 App Store 的浏览体验。

**核心设计原则：**
- 节省垂直空间
- Section 式横向滑动
- 露出下一组的一部分，提示可滑动
- 保持高端极简风格
- 黑白灰 + #FFFFF6 主背景
- 卡片式设计

---

## 1. 问题式分类区块（你想完成什么？）

### 设计规格

**Section 结构：**
- 2×2 grid 布局
- 每个 section 显示 4 张分类卡片
- 整个区块横向滑动
- 每次滑动看到下一组 4 张分类卡片

**Section 尺寸：**
- 宽度：`w-[calc(100vw-3rem)]` 或 `max-w-[400px]`
- 留出右侧空间，露出下一个 section 的一部分

**单张卡片内容：**
- 标题（text-sm font-medium，line-clamp-1）
- 一句话副标（text-xs text-[#6B6B6B]，line-clamp-1）
- 工具数量（text-xs text-[#A1A1AA]）

**卡片尺寸：**
- padding: px-3 py-3
- 背景：#FFFFFF
- 边框：#E6E6DD
- 圆角：rounded-xl
- Hover 边框：#111111

**示例 Section 分组：**

Section 1（前 4 张）：
- 我要做简报
- 我要整理资料
- 我要学英文
- 我要经营社群

Section 2（第 5-8 张）：
- 我要做图片
- 我要写程式
- 我要管理工作
- 我要创业

### 实现代码

```tsx
<div className="mb-8">
  <h2 className="font-medium text-[#111111] mb-4 px-6">你想完成什麼？</h2>
  <div className="flex gap-4 overflow-x-auto px-6 no-scrollbar">
    {Array.from({ length: Math.ceil(problemCategories.length / 4) }).map((_, sectionIndex) => (
      <div key={sectionIndex} className="flex-shrink-0 w-[calc(100vw-3rem)] max-w-[400px]">
        <div className="grid grid-cols-2 gap-3">
          {problemCategories.slice(sectionIndex * 4, sectionIndex * 4 + 4).map((cat, index) => (
            <button key={index} className="px-3 py-3 bg-white rounded-xl border border-[#E6E6DD] text-left hover:border-[#111111] transition-colors">
              <div className="text-sm font-medium text-[#111111] mb-0.5 line-clamp-1">{cat.title}</div>
              <div className="text-xs text-[#6B6B6B] line-clamp-1">{cat.description}</div>
              <div className="text-xs text-[#A1A1AA] mt-1">{cat.count} 個工具</div>
            </button>
          ))}
        </div>
      </div>
    ))}
  </div>
</div>
```

---

## 2. Mini Apps 区块

### 设计规格

**Section 结构：**
- 每个 section 显示 3 个 Mini Apps
- 横向滑动
- 露出下一个 section 的第一张卡片的一部分

**单张卡片尺寸：**
- 宽度：260px
- padding: p-3
- 背景：#FFFFFF
- 边框：#E6E6DD
- 圆角：rounded-xl
- Hover 边框：#111111

**单张卡片内容：**
1. **顶部区域**（flex items-start gap-3）
   - App icon（12×12，rounded-xl，#F4F4EE）
   - App name（text-sm font-medium，line-clamp-1）
   - 一句话描述（text-xs text-[#6B6B6B]，line-clamp-2）

2. **中间区域**（flex items-center gap-2）
   - 分类 tag（px-2 py-0.5，bg-[#F4F4EE]，text-xs）
   - Rating（★ + 数字，text-xs）

3. **底部区域**（flex items-center justify-between）
   - 使用人数（text-xs text-[#A1A1AA]）
   - 加入桌面按钮（px-3 py-1，bg-[#111111]，text-xs）

**视觉优化：**
- 使用 line-clamp 限制文字行数
- 保持资讯完整但更精简
- 卡片略小但仍然清楚易读

### 实现代码

```tsx
<div className="mb-8">
  <h2 className="font-medium text-[#111111] mb-4 px-6">Mini Apps</h2>
  <div className="flex gap-3 overflow-x-auto px-6 no-scrollbar">
    {Array.from({ length: Math.ceil(apps.length / 3) }).map((_, sectionIndex) => (
      <div key={sectionIndex} className="flex gap-3">
        {apps.slice(sectionIndex * 3, sectionIndex * 3 + 3).map((app, index) => (
          <div key={index} onClick={() => onViewApp?.(app.name)} className="bg-white rounded-xl border border-[#E6E6DD] p-3 w-[260px] flex-shrink-0 hover:border-[#111111] transition-colors cursor-pointer">
            {/* App content */}
          </div>
        ))}
      </div>
    ))}
  </div>
</div>
```

---

## 3. Creators 区块

### 设计规格

**Section 结构：**
- 每个 section 显示 3 位创作者
- 横向滑动
- 露出下一个 section 的第一张卡片的一部分

**单张卡片尺寸：**
- 宽度：260px
- padding: p-4
- 背景：#FFFFFF
- 边框：#E6E6DD
- 圆角：rounded-xl
- Hover 边框：#111111

**单张卡片内容：**
- 头像（14×14，rounded-full，#F4F4EE）
- 名称（text-sm font-medium）
- Developer Badge（px-2 py-0.5，bg-[#F4F4EE]，text-xs）
- 已上架产品数（text-xs text-[#6B6B6B]）

**布局：**
- 居中对齐（flex flex-col items-center text-center）
- 头像在上
- 资讯在下

### 实现代码

```tsx
<div className="mb-8">
  <h2 className="font-medium text-[#111111] mb-4 px-6">創作者</h2>
  <div className="flex gap-3 overflow-x-auto px-6 no-scrollbar">
    {Array.from({ length: Math.ceil(creators.length / 3) }).map((_, sectionIndex) => (
      <div key={sectionIndex} className="flex gap-3">
        {creators.slice(sectionIndex * 3, sectionIndex * 3 + 3).map((creator, index) => (
          <div key={index} className="bg-white rounded-xl border border-[#E6E6DD] p-4 w-[260px] flex-shrink-0 hover:border-[#111111] transition-colors cursor-pointer">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-[#F4F4EE] flex items-center justify-center mb-3">
                <span className="text-xl">{creator.name.charAt(0)}</span>
              </div>
              <h3 className="text-sm font-medium text-[#111111] mb-1">{creator.name}</h3>
              <div className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#F4F4EE] text-xs text-[#111111] mb-2">
                {creator.role}
              </div>
              {creator.products > 0 && (
                <p className="text-xs text-[#6B6B6B]">已上架 {creator.products} 個產品</p>
              )}
            </div>
          </div>
        ))}
      </div>
    ))}
  </div>
</div>
```

---

## 4. 横向滑动体验设计

### 关键要素

**露出下一组：**
- 每个 section 的宽度设计为 `w-[calc(100vw-3rem)]` 或固定宽度
- 右侧留出空间，让下一个 section 的第一张卡片露出一部分
- 视觉提示：告诉使用者可以左右滑动

**滑动区域：**
- 使用 `overflow-x-auto` 允许横向滚动
- 使用 `no-scrollbar` 隐藏滚动条（保持美观）
- 使用 `flex gap-3` 或 `flex gap-4` 控制 section 之间的间距

**Section 间距：**
- 问题式分类：gap-4
- Mini Apps：gap-3
- Creators：gap-3

**卡片间距：**
- 问题式分类 grid：gap-3
- Mini Apps：gap-3
- Creators：gap-3

---

## 5. 节省垂直空间对比

### 修改前（垂直列表）

**问题式分类：**
- 8 张卡片垂直排列
- 占用高度：约 4×2 = 8 行

**Mini Apps：**
- 4 张卡片垂直排列
- 占用高度：约 4 行

**Creators：**
- 3 张卡片垂直排列
- 占用高度：约 3 行

**总高度：** 约 15 行

### 修改后（Section 横向滑动）

**问题式分类：**
- 1 个 2×2 grid section
- 占用高度：约 2 行

**Mini Apps：**
- 1 个 section（3 张卡片）
- 占用高度：约 1 行

**Creators：**
- 1 个 section（3 张卡片）
- 占用高度：约 1 行

**总高度：** 约 4 行

**节省空间：** 约 73%

---

## 6. Prototype Interactions

### 6.1 问题式分类卡片
```
点击：分类卡片
跳转：对应分类的搜寻结果 / Mini App List
```

### 6.2 Mini App Card
```
点击：整张 Mini App card
跳转：Mini App Detail - New User View

点击：「加入桌面」按钮
动作：
1. stopPropagation
2. 加入桌面
3. 显示 Toast
```

### 6.3 Creator Card
```
点击：整张 Creator card
跳转：Creator Public Profile / Personal Public Profile - Developer
```

### 6.4 横向滑动
```
手势：左右滑动 section
动作：滑动到下一组 / 上一组
```

---

## 7. 视觉设计规范

### 色彩系统

```
主背景：#FFFFF6
卡片背景：#FFFFFF
主文字：#111111
次文字：#6B6B6B
辅助灰：#A1A1AA
chip/tag 背景：#F4F4EE
边框：#E6E6DD
Hover 边框：#111111
主按钮背景：#111111
主按钮文字：#FFFFFF
```

### 字体规格

```
Section 标题：font-medium text-[#111111]
卡片标题：text-sm font-medium text-[#111111]
卡片副标：text-xs text-[#6B6B6B]
辅助文字：text-xs text-[#A1A1AA]
按钮文字：text-xs font-medium
```

### 圆角规格

```
卡片圆角：rounded-xl
按钮圆角：rounded-lg
头像圆角：rounded-full
tag 圆角：rounded-md
```

### 间距规格

```
Section 左右 padding：px-6
Section 之间 gap：gap-3 或 gap-4
卡片 padding：p-3 或 p-4
卡片之间 gap：gap-3
```

---

## 8. 响应式设计

### 卡片宽度

**问题式分类 Section：**
- 宽度：`w-[calc(100vw-3rem)]`
- 最大宽度：`max-w-[400px]`
- 适应不同屏幕尺寸

**Mini App & Creator Card：**
- 固定宽度：260px
- 保持一致性
- 适合横向滑动

### 滑动行为

- 触摸设备：手指滑动
- 桌面设备：鼠标拖动或滚轮
- 平滑滚动体验

---

## 9. 重要提醒

### ✅ 要做

- 使用 Section 式横向滑动
- 露出下一组的一部分
- 保持卡片资讯完整但精简
- 使用 line-clamp 限制文字行数
- 保持高端极简风格
- 节省垂直空间

### ❌ 不要做

- 不要让卡片过度压缩导致难以阅读
- 不要隐藏重要资讯
- 不要让滑动体验不顺畅
- 不要改变整体设计风格
- 不要改变色彩系统

---

## 10. 与其他页面的一致性

### Home 页面

Home 页面也使用类似的 Section 式横向滑动设计：
- 平台推荐（Featured cards）
- 热门产品（Trending list）
- 新上架产品

保持 Search 与 Home 的视觉一致性。

### Mini App List 页面

Mini App List 仍然使用垂直列表：
- 因为是完整列表页
- 使用 Compact Mini App Card
- 包含筛选和排序功能

Search 的 Section 式设计与 List 的完整列表设计形成互补。

---

## Summary

BELL AI Search Section Layout 的核心原则：

1. **Section 式横向滑动** - 节省垂直空间
2. **露出下一组** - 提示可滑动
3. **精致紧凑** - 卡片略小但仍清晰
4. **资讯完整** - 保留所有重要资讯
5. **高端极简** - 保持黑白灰风格
6. **App Store 体验** - 类似 App Store 的浏览方式
7. **一致性** - 与 Home 页面保持视觉统一

这个设计确保使用者可以快速浏览大量内容，同时保持页面的精致感和易读性。
