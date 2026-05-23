請根據目前已完成的 BELL AI App 設計稿，新增並補齊以下六個核心模組：

1. Login / Signup / Logout
2. Personal Public Profile
3. Mini App List
4. Mini App Detail
5. User Reviews
6. Developer Log

請保持目前 BELL AI 的設計原則：
- 高端極簡
- 黑白灰為主
- 大量留白
- 卡片式設計
- iOS mobile app style
- 適合非工程背景使用者與非工程背景開發者
- 不要做成複雜工程後台
- App 端只放簡潔、必要、可快速理解的資訊
- 複雜上架與進階分析仍然跳轉 Web 版

品牌色：
- Black：#111111
- Ivory：#F5F3EF
- Gray：#A1A1AA
- White：#FFFFFF

裝置尺寸：
- iPhone 15 Pro
- 390 x 844

請將這次新增的畫面放在同一個 Figma 檔案中，新增一個 Page：

Page 5｜Core Missing Screens

並在 Engineer Notes 補充對應規則。

--------------------------------------------------
一、Login / Signup / Logout
--------------------------------------------------

請新增完整登入、註冊與登出相關畫面。

==================================================
1. Welcome / Landing Screen
==================================================

頁面目的：
使用者第一次打開 BELL AI App 時看到的入口。

畫面內容：
- 中央或上方放 BELL AI Logo
- 品牌名稱：BELL AI
- 一句話定位：
  Discover, use, and build AI products.
- 副標：
  Explore AI tools. Become a creator when you are ready.

主要按鈕：
- Continue with Google
- Continue with Apple
- Sign up with Email

次要入口：
- Already have an account? Log in

視覺要求：
- 極簡
- 不要塞太多文字
- Logo 不要過大
- 背景使用 #F5F3EF 或 #FFFFFF
- CTA 使用 #111111 黑色按鈕

==================================================
2. Login Screen
==================================================

頁面目的：
既有使用者登入。

畫面內容：
- BELL AI Logo
- 標題：Log in to BELL AI
- Email input
- Password input
- Forgot password?
- Log in button
- Continue with Google
- Continue with Apple
- Sign up link

注意：
登入頁面不要區分一般使用者或開發者。
開發者只是 User + Developer Access。
登入後依照帳號權限顯示不同功能。

==================================================
3. Signup Screen
==================================================

頁面目的：
建立一般使用者帳號。

畫面內容：
- 標題：Create your BELL AI account
- Email input
- Password input
- Display name input
- Continue button
- Continue with Google
- Continue with Apple
- Already have an account? Log in

註冊後進入 onboarding。

==================================================
4. Base User Onboarding
==================================================

頁面目的：
讓新用戶快速設定基本資料與偏好。

請設計 2 到 3 個簡潔 onboarding screens：

Screen 1：Choose your interests
標題：What do you want to explore?
選項 chips：
- AI Productivity
- AI Coding
- AI Design
- AI Content
- AI Education
- AI Business
- AI Automation
- AI Creator Tools

Screen 2：Set up your profile
欄位：
- Profile photo
- Display name
- Bio optional

Screen 3：Start exploring
標題：You are ready to explore BELL AI
按鈕：Start exploring

注意：
不要在 App 內要求使用者一開始就註冊開發者。
一般使用者可以先使用 App，再被 CTA 引導成為創作者。

==================================================
5. Become Creator CTA
==================================================

請在 Profile / 我的頁面顯眼位置新增 CTA。

位置：
- Profile 頁面中上方
- 個人資料下方
- 功能列表上方

卡片內容：
標題：成為創作者
副標：創造屬於你的第一個 AI 產品，並上架到 BELL AI。
按鈕：開始建立產品

點擊規則：
- 跳轉 Web 版註冊開發者帳號
- 或跳轉 Web 版開發者升級流程

視覺要求：
- 要顯眼
- 但不要破壞高端極簡風格
- 使用黑色主 CTA 按鈕

==================================================
6. Logout
==================================================

請在 Profile / 我的頁面最底部或不起眼的位置加入登出入口。

位置：
- Profile 頁面最底部
- Settings 區域下方
- 使用較低視覺權重

文字：
- Log out
或
- 登出

點擊後顯示確認 modal：

Modal：
標題：確定要登出嗎？
內容：登出後，你需要重新登入才能使用 BELL AI。
主要按鈕：登出
次要按鈕：取消

注意：
- 登出不要放在很顯眼的位置
- 不要和「成為創作者」CTA 搶視覺重點

--------------------------------------------------
二、Personal Public Profile
--------------------------------------------------

請新增個人公開主頁，不要和 Profile / 我的頁面混淆。

定義：
- Profile / 我的：帳戶管理頁
- Personal Public Profile：對外展示的個人主頁，類似 IG / Product Hunt 個人頁

請設計兩種狀態：
1. 一般使用者公開主頁
2. 開發者公開主頁

==================================================
1. 一般使用者 Public Profile
==================================================

頁面內容：
- 頭像
- Display name
- Bio
- 社群連結 icon
- User badge，例如：AI Explorer
- 使用過的 Mini Apps 數量
- 收藏的 Mini Apps 數量
- 公開推薦清單

區塊：
1. Profile Header
   - Avatar
   - Name
   - Bio
   - Badge：AI Explorer

2. Stats
   - Used Apps
   - Favorites
   - Reviews

3. Public Collections
   - 例如：My favorite AI tools
   - 例如：Tools I use for study

4. Reviews
   - 顯示這個使用者留下過的公開評價
   - 只顯示簡短摘要

注意：
一般使用者主頁不要出現 Studio、審核狀態、產品數據。

==================================================
2. 開發者 Public Profile
==================================================

開發者也是使用者，所以開發者公開主頁要保留一般使用者的基本身份，同時多出開發者展示。

頁面內容：
- 頭像
- Display name
- Developer Badge
- Bio
- 社群連結
- 已上架 Mini Apps 數量
- 總使用 / 下載簡化數字
- 已上架 Mini Apps 列表
- 精選開發日誌
- 技能曲線摘要

區塊：
1. Profile Header
   - Avatar
   - Name
   - Developer Badge
   - Bio

2. Developer Stats
   - Published Apps
   - Total Users
   - Reviews
   - Rating

3. Published Mini Apps
   - 使用 Mini App List card 顯示

4. Featured Developer Log
   - 顯示 2 到 3 筆公開開發紀錄
   - 例如：Launched first product、Fixed security issue、Reached 1,000 users

5. Skill Snapshot
   - 介面設計
   - 產品邏輯
   - 安全意識
   - 資料結構
   - 商業成長

注意：
公開主頁不要顯示完整後台數據。
不要顯示工程細節。
公開主頁是展示身份，不是管理頁。

--------------------------------------------------
三、Mini App List
--------------------------------------------------

請新增標準化 Mini App List 元件與列表頁。

Mini App List 會出現在以下場景：
- Home 平台推薦
- Home 熱門產品
- Search 搜尋結果
- 使用者收藏
- 使用者下載紀錄
- 開發者公開主頁的已上架產品
- Studio 我的產品

請建立共用 Mini App Card 元件。

==================================================
1. Mini App Card - 使用者版
==================================================

卡片內容：
- App icon
- Mini App name
- 一句話描述
- 開發者名稱
- 分類 tag
- Rating
- 使用人數 / 熱度標籤
- 收藏 icon
- 查看按鈕

範例：
App name：AI 簡報助手
Description：快速產生專業簡報草稿
Developer：Kai Studio
Tag：Productivity
Rating：4.8
Usage：12K users

==================================================
2. Mini App Card - Studio 開發者版
==================================================

用於 Studio / 我的產品。

卡片內容：
- App icon
- Mini App name
- 狀態 badge：
  - 已上架
  - 審核中
  - 需修改
  - 已下架
- 今日曝光
- 今日下載
- 評價數
- CTA：
  - 查看狀態
  - 查看評價
  - 購買廣告

注意：
Studio 的卡片可以有更多管理資訊，但仍要簡潔。

==================================================
3. Mini App List Page
==================================================

頁面內容：
- 頂部標題
- Filter chips
- Sort dropdown
- Mini App cards

Filter chips：
- All
- Productivity
- Coding
- Design
- Content
- Education
- Business
- Automation
- Creator

Sort options：
- 熱門
- 最新
- 評分最高
- 快速成長

注意：
這是標準列表，不要做太複雜。
不需要進階篩選器。

--------------------------------------------------
四、Mini App Detail
--------------------------------------------------

請補完整 Mini App 詳細資訊頁。

頁面目的：
讓使用者快速理解這個 Mini App 是什麼、適不適合自己、評價如何，並且可以使用 / 收藏 / 評價。

==================================================
1. Mini App Detail - 一般使用者視角
==================================================

頁面內容：

1. Header
- App icon
- Mini App name
- 一句話描述
- 開發者名稱
- Developer Badge if available
- 分類 tag
- Rating

2. Main CTA
- 使用 / 開啟
- 收藏

3. Product Summary
標題：這個工具可以幫你
三個 bullet：
- 快速整理資料
- 自動產生內容草稿
- 匯出可使用的結果

4. Suitable For
標題：適合誰使用
chips：
- 學生
- 創作者
- 創業者
- 行銷工作者

5. Screenshots / Preview
- 使用簡潔 placeholder
- 2 到 3 張橫向滑動預覽圖

6. Reviews Summary
- 平均評分
- 評價數
- 最新評價 2 到 3 則
- CTA：查看全部評價

7. Developer Info Card
- 開發者頭像
- 開發者名稱
- Developer Badge
- 查看開發者主頁

8. Related Mini Apps
- 相關產品卡片

==================================================
2. Mini App Detail - 開發者查看自己產品視角
==================================================

如果開發者正在查看自己的產品，請在頁面中加入管理入口：

- 查看審核狀態
- 查看簡化數據
- 查看評價
- 購買產品廣告
- 編輯產品資訊｜跳轉 Web

注意：
編輯產品資訊仍然跳轉 Web。
廣告投放可以在 App 內完成。

--------------------------------------------------
五、User Reviews
--------------------------------------------------

請補完整用戶評價系統。

核心規則：
1. 只有實際使用過某個 Mini App 的帳號才能評價。
2. 每個帳號對同一個 Mini App 最多只能留言一次。
3. 每個帳號對同一個 Mini App 最多只能打星一次。
4. 開發者可以回覆評價。
5. 評價會出現在 Mini App Detail 頁。
6. 評價也會出現在開發者 Studio → 我的產品 → 對應產品中。
7. 在 Studio 中，評價區預設收納起來，開發者點擊後才展開查看。

==================================================
1. Reviews Section in Mini App Detail
==================================================

請在 Mini App Detail 中設計評價區。

內容：
- 平均評分
- 評價總數
- 星等分布簡化條
- 最新評價
- 查看全部評價
- 撰寫評價 CTA

如果使用者尚未使用過：
顯示：
你需要使用過這個 Mini App 才能留下評價。

如果使用者已使用過但尚未評價：
顯示：
分享你的使用體驗
按鈕：撰寫評價

如果使用者已評價過：
顯示：
你已經留下評價
按鈕：查看我的評價
不要再顯示重複撰寫入口。

==================================================
2. Write Review Screen
==================================================

頁面內容：
- Mini App name
- 星等選擇 1 到 5
- 留言輸入框
- 快速標籤 chips：
  - 好用
  - 介面清楚
  - 很省時間
  - 功能穩定
  - 功能不穩
  - 不符合期待
- Submit button

限制提示：
每個帳號只能對同一個 Mini App 評價一次。

提交後畫面：
- Thank you / 感謝你的評價
- 返回 Mini App Detail

==================================================
3. Reviews List Screen
==================================================

頁面內容：
- 平均評分
- 評價總數
- Filter：
  - 最新
  - 評分最高
  - 評分最低
- Review cards

Review card 內容：
- 使用者頭像
- 使用者名稱
- 星等
- 留言
- 使用者標籤，例如 Verified user
- 開發者回覆，如果有

開發者回覆顯示方式：
- 縮排或淺灰卡片
- 標題：Developer response
- 顯示回覆內容

==================================================
4. Developer Reply to Review
==================================================

開發者可以回覆評價。

頁面 / Modal 內容：
- 原始評價
- 回覆輸入框
- Submit reply button

注意：
- 開發者只能回覆自己產品的評價
- 回覆區要簡潔
- 不需要做複雜客服系統

==================================================
5. Reviews in Studio - Collapsed Section
==================================================

請在 Studio → 我的產品 → 產品卡片或產品詳情中加入「評價」區塊。

規則：
- 評價區預設收納起來
- 開發者點擊後才展開
- 不要讓 Studio 一開始變得太長

Collapsed 狀態：
標題：用戶評價
摘要：
- 平均評分 4.8
- 23 則評價
- 2 則尚未回覆
右側 arrow down

Expanded 狀態：
顯示最近 3 則評價：
- 使用者名稱
- 星等
- 留言摘要
- 回覆按鈕

CTA：
- 查看全部評價

--------------------------------------------------
六、Developer Log
--------------------------------------------------

請補完整 Developer Log 開發日誌頁面。

位置：
- Growth → Developer tab
- 或從 Studio 某個產品進入

頁面目的：
讓開發者看到自己的產品開發歷程、修正紀錄、錯誤紀錄與成長里程碑。
這不是工程 log，而是開發者成長履歷。

==================================================
1. Developer Log List
==================================================

頁面內容：
- 頂部標題：Developer Log
- 副標：Track your product journey.
- Filter chips：
  - All
  - Review
  - Fix
  - Security
  - Growth
  - Ads

Log cards 內容：
- 日期
- 產品名稱
- 事件類型 badge
- 事件摘要
- 狀態
- CTA：查看詳情

事件類型範例：
1. Review
- 產品送審
- 審核通過
- 需要修正

2. Fix
- 修正登入權限設定
- 更新產品描述
- 優化資料讀取規則

3. Security
- 需要修正安全設定
- 資料權限設定有風險
- 金流回傳設定不一致

4. Growth
- 曝光突破 1,000
- 下載成長 20%
- 評價達到 50 則

5. Ads
- 廣告投放開始
- 廣告投放結束
- 廣告達成預估曝光

==================================================
2. Developer Log Detail
==================================================

頁面內容：
- 事件標題
- 產品名稱
- 發生時間
- 事件類型
- 狀態
- 問題摘要 / 成長摘要
- Bell AI 建議
- 已完成的修正
- 相關操作按鈕

範例：
事件標題：資料權限設定有風險
產品：AI 簡報助手
類型：Security
狀態：需要修正
摘要：部分資料讀取規則可能讓未授權使用者取得內容。
Bell AI 建議：請檢查資料庫讀取權限，並限制只有登入使用者可以讀取自己的資料。
按鈕：
- 查看修正提示
- 複製給開發 AI 的 Prompt
- 前往 Web 版修正

注意：
修正本身仍然在 Web 或開發工具完成。
App 只顯示狀態、摘要、建議與提示。

==================================================
3. Share Growth Card
==================================================

請新增產生成長卡畫面。

用途：
開發者可以把自己的開發紀錄分享到 IG / Threads / LinkedIn。

卡片內容：
- BELL AI Logo
- 開發者名稱
- 本週開發摘要：
  - 修正 8 個問題
  - 完成 2 次審核
  - 更新 1 個產品版本
- 技能成長：
  - 安全意識 +12%
  - 產品邏輯 +8%
- CTA：
  Share

視覺：
- 極簡
- 黑白灰
- 適合社群分享
- 不要塞太多數字

--------------------------------------------------
七、Engineer Notes 補充
--------------------------------------------------

請在 Engineer Notes 補充以下規則：

1. Login / Signup
- 所有帳號先建立為 base user
- 開發者不是獨立帳號類型，而是 User + Developer Access
- 使用者完成開發者升級後，才顯示 Studio

2. Bottom Navigation
- Base user：
  Home / Search / Growth / Profile
- Developer：
  Home / Search / Studio / Growth / Profile

3. Become Creator CTA
- 顯示在 Profile 明顯位置
- 也可出現在 Home / Growth
- 點擊後跳轉 Web 註冊開發者帳號

4. Logout
- 放在 Profile 最底部或低視覺權重區域
- 點擊後顯示確認 modal

5. Reviews
- 只有使用過 Mini App 的使用者可以評價
- 每個帳號對同一個 Mini App 最多一則留言
- 每個帳號對同一個 Mini App 最多一次星等
- 開發者可以回覆自己產品的評價
- 評價在 Studio 中預設收納，點擊才展開

6. Developer Log
- Developer Log 不是工程 log
- 是開發者成長履歷
- App 只顯示摘要、狀態、建議
- 實際修正與產品設定跳轉 Web 或開發工具

7. Web Redirect
- 新增上架：Web only
- 編輯產品資訊：Web only
- 檔案上傳：Web only
- 送審：Web only
- 進階數據：Web Dashboard
- 廣告投放：App native

--------------------------------------------------
八、請不要加入
--------------------------------------------------

請不要加入以下內容：
- 複雜工程後台
- 伺服器 log
- API latency
- token cost
- crash log
- cohort analysis
- detailed funnel
- App 內檔案上傳
- App 內完整送審流程
- App 內產品編輯大表單
- 複雜客服系統
- 複雜社群 feed

--------------------------------------------------
九、輸出要求
--------------------------------------------------

請輸出以下畫面：

1. Welcome / Landing Screen
2. Login Screen
3. Signup Screen
4. Base User Onboarding
5. Profile with Become Creator CTA
6. Logout confirmation modal
7. Personal Public Profile - User
8. Personal Public Profile - Developer
9. Mini App List Page
10. Mini App Card components
11. Mini App Detail - User View
12. Mini App Detail - Owner / Developer View
13. Reviews Section
14. Write Review Screen
15. Reviews List Screen
16. Developer Reply Modal
17. Studio Reviews Collapsed / Expanded Section
18. Developer Log List
19. Developer Log Detail
20. Share Growth Card
21. Updated Engineer Notes

請保持所有畫面一致的設計系統、字體、色彩、卡片風格與 bottom navigation 邏輯。