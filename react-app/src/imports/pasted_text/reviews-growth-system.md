請根據目前已完成的 BELL AI App 設計稿，補齊「互動與成長系統」。

本次只處理以下範圍：

1. User Reviews
2. Developer Reply to Review
3. Studio Reviews Collapsed / Expanded Section
4. Developer Log
5. Developer Log Detail
6. Share Growth Card
7. Engineer Notes 中的互動與成長規則

請不要在這一輪設計：
- Login / Signup / Logout
- Mini App List
- Mini App Detail 主頁面
- Ad Campaign Setup 完整流程
- Notification Center
- Billing 詳細頁
- 產品上架表單
- 檔案上傳流程
- 送審流程

如果遇到任何不確定的流程、權限、資料顯示或頁面跳轉，請先用 Question note 標示，不要自行假設。

--------------------------------------------------
一、最重要的產品邏輯
--------------------------------------------------

BELL AI 是同一個 App，不是兩套 App。

所有開發者本質上都是使用者。
Developer = Base User + Developer Access。

因此，開發者仍然可以：
- 使用 Mini App
- 收藏 Mini App
- 對使用過的 Mini App 留下評價
- 查看自己的 AI 工具使用紀錄

開發者只是額外解鎖：
- Studio
- Professional Dashboard
- Developer Growth tab
- Developer Log
- Developer Badge
- 我的產品管理
- 評價管理
- 廣告管理

請不要把 Developer 設計成另一套 App。
請使用「Base User Experience + Developer Add-on」邏輯。

--------------------------------------------------
二、設計風格
--------------------------------------------------

請沿用目前 BELL AI App 的設計系統。

色彩系統：
- App 主背景：#FFFFF6
- 卡片背景：#FFFFFF
- 主文字：#111111
- 次文字：#6B6B6B
- 輔助灰：#A1A1AA
- chip / tag 背景：#F4F4EE
- 邊框線：#E6E6DD
- 主要 CTA 按鈕：#111111
- 主要 CTA 按鈕文字：#FFFFF6

視覺方向：
- 高端極簡
- 黑白灰
- 溫潤紙白感
- Apple / App Store / OpenAI / Linear 風格
- 大量留白
- 卡片式設計
- 清楚資訊層級
- 適合非工程背景使用者與非工程背景開發者

請避免：
- 複雜工程後台感
- 過多數據
- 太多按鈕
- 工程術語
- 大量表格
- 鮮豔顏色
- 漸層
- 資訊過載

--------------------------------------------------
三、請新增 Page
--------------------------------------------------

請在同一個 Figma 檔案中新增：

Page 7｜Reviews & Growth System

並在這個 Page 補以下畫面：

1. Reviews Summary Section
2. Write Review Screen
3. Reviews List Screen
4. My Review State
5. Developer Reply Modal
6. Studio Reviews Collapsed Section
7. Studio Reviews Expanded Section
8. Developer Log List
9. Developer Log Detail
10. Share Growth Card
11. Reviews & Growth Engineer Notes

--------------------------------------------------
四、User Reviews 核心規則
--------------------------------------------------

請嚴格遵守以下評價規則：

1. 只有實際使用過某個 Mini App 的帳號才能評價。
2. 每個帳號對同一個 Mini App 最多只能留言一次。
3. 每個帳號對同一個 Mini App 最多只能打星一次。
4. 使用者評價後，不可重複新增第二則評價。
5. 開發者可以回覆自己產品的評價。
6. 開發者不能修改使用者的評價內容。
7. 評價會顯示在 Mini App Detail。
8. 評價也會顯示在 Studio → 我的產品 → 對應產品中。
9. 在 Studio 中，評價區預設收納起來，開發者點擊後才展開。
10. 評價功能要簡潔，不能像複雜客服系統。

如果有以下流程不確定，請標註 Question，不要自行假設：
- 使用者是否可以編輯自己的評價？
- 使用者是否可以刪除自己的評價？
- 開發者是否可以編輯自己的回覆？
- 評價是否需要檢舉功能？
- 評價是否需要排序與篩選進階功能？

--------------------------------------------------
五、Reviews Summary Section
--------------------------------------------------

請設計 Mini App Detail 中的評價摘要區塊。

頁面位置：
Mini App Detail 裡的「用戶評價」區塊。

內容：

1. 標題
用戶評價

2. 評價總覽
- 平均評分：4.8
- 評價數：23 則評價
- 星等分布簡化條，可選

3. 最新評價 Preview
顯示 2 則最新評價卡片。

Review card 內容：
- 使用者頭像
- 使用者名稱
- 星等
- 一句短評
- 使用者標籤，例如 Verified user
- 如果有開發者回覆，顯示小型灰底 Developer response

4. CTA
查看全部評價

5. 評價狀態提示

狀態 A：使用者尚未使用過
顯示：
使用過這個 Mini App 後，你就可以留下評價。

不要顯示「撰寫評價」按鈕。

狀態 B：使用者已使用過但尚未評價
顯示：
分享你的使用體驗

按鈕：
撰寫評價

狀態 C：使用者已經評價過
顯示：
你已經留下評價

按鈕：
查看我的評價

注意：
不要讓使用者重複評價同一個 Mini App。

--------------------------------------------------
六、Write Review Screen
--------------------------------------------------

請設計撰寫評價頁。

進入條件：
- 使用者已經使用過此 Mini App
- 使用者尚未對此 Mini App 評價過

頁面內容：

1. Top Navigation
- 返回箭頭
- 標題：撰寫評價

2. Mini App Info
- App icon
- Mini App name
- 一句話描述

3. 星等選擇
- 1 到 5 stars
- 大而清楚
- 不要過度花俏

4. 留言輸入框
Placeholder：
分享你的使用體驗...

5. 快速標籤 chips
- 好用
- 介面清楚
- 很省時間
- 功能穩定
- 功能不穩
- 不符合期待

6. 限制提示
小字：
每個帳號只能對同一個 Mini App 評價一次。

7. Submit button
提交評價

8. Submit Success State
提交後顯示：
感謝你的評價

副標：
你的回饋可以幫助其他使用者找到合適的 AI 工具。

按鈕：
返回 Mini App

注意：
不要在此頁加入開發者回覆功能。
開發者回覆是另一個管理流程。

--------------------------------------------------
七、Reviews List Screen
--------------------------------------------------

請設計全部評價列表頁。

進入來源：
- Mini App Detail → 查看全部評價
- Owner View → 查看評價
- Studio → 我的產品 → 評價區 → 查看全部評價

頁面內容：

1. Top Navigation
- 返回箭頭
- 標題：用戶評價

2. Rating Summary
- 平均評分
- 評價總數
- 簡化星等分布

3. Filter chips
保持簡單：
- 最新
- 評分最高
- 評分最低
- 已回覆

不要加入複雜篩選器。

4. Review cards
每張卡片內容：
- 使用者頭像
- 使用者名稱
- 星等
- 留言
- 日期
- 使用者標籤，例如 Verified user
- 開發者回覆，如果有

5. Developer response 顯示方式
- 放在 Review card 內部
- 使用淺灰卡片 #F4F4EE
- 標題：Developer response
- 顯示回覆內容

6. 開發者視角額外操作
如果目前登入者是此產品的開發者，且該評價尚未回覆：
顯示：
回覆

點擊後打開 Developer Reply Modal。

注意：
一般使用者不顯示回覆按鈕。

--------------------------------------------------
八、My Review State
--------------------------------------------------

請設計「使用者已經評價過」的狀態。

位置：
Mini App Detail 評價區或 Reviews List 中。

內容：
- 顯示使用者自己的評價
- 星等
- 留言
- 日期
- 標記：你的評價

狀態文字：
你已經留下評價

按鈕：
查看我的評價

如果要顯示修改 / 刪除：
請先用 Question note 標示，因為目前尚未確認是否允許編輯或刪除評價。
不要自行加入編輯或刪除功能。

--------------------------------------------------
九、Developer Reply Modal
--------------------------------------------------

請設計開發者回覆評價的 modal。

進入條件：
- 登入者是該 Mini App 的開發者 / 擁有者
- 評價屬於自己的產品

Modal 內容：

1. 標題
回覆評價

2. 原始評價摘要
- 使用者名稱
- 星等
- 留言內容

3. 回覆輸入框
Placeholder：
輸入你的回覆...

4. 主要按鈕
送出回覆

5. 次要按鈕
取消

6. Success State
回覆已送出

注意：
- 開發者只能回覆自己產品的評價
- 不要加入複雜客服流程
- 不要加入 ticket 系統
- 不要加入私訊功能
- 如果是否允許開發者編輯回覆不確定，請用 Question note 標示

--------------------------------------------------
十、Studio Reviews Collapsed / Expanded Section
--------------------------------------------------

請設計 Studio → 我的產品 → 對應產品中的評價區塊。

重要規則：
- Studio 中的評價區預設收納起來
- 開發者點擊後才展開
- 不要讓 Studio 一開始變得太長
- 評價區在產品管理頁或產品卡片下方呈現即可

==================================================
1. Collapsed 狀態
==================================================

區塊標題：
用戶評價

摘要內容：
- 平均評分 4.8
- 23 則評價
- 2 則尚未回覆

右側：
- arrow down

點擊後展開。

==================================================
2. Expanded 狀態
==================================================

展開後顯示：

1. 最近 3 則評價
每則評價顯示：
- 使用者名稱
- 星等
- 留言摘要
- 是否已回覆
- 回覆按鈕

2. CTA
查看全部評價

3. 收合按鈕
arrow up 或「收合」

注意：
- 展開後仍要簡潔
- 不要一次塞全部評價
- 完整列表在 Reviews List Screen

--------------------------------------------------
十一、Developer Log 核心邏輯
--------------------------------------------------

Developer Log 是 BELL AI 的差異化功能。

請特別注意：
Developer Log 不是工程 log。
Developer Log 是「開發者成長履歷」。

它的目的不是讓開發者看複雜技術細節，而是讓非工程背景創作者理解：
- 我最近修正了什麼
- 我的產品經歷了哪些審核
- 我的產品成長到哪裡
- 我正在累積哪些能力
- 我可以把哪些成就分享到社群

Developer Log 應放在：
- Growth → Developer tab
或
- Studio → 單一產品 → 開發紀錄入口

這一輪請設計完整 Developer Log List 與 Detail。

--------------------------------------------------
十二、Developer Log List
--------------------------------------------------

請設計 Developer Log List 頁。

頁面內容：

1. Top Navigation
- 返回箭頭
- 標題：Developer Log
- 副標：Track your product journey.

2. 本週摘要卡片
內容：
- 本週修正 8 個問題
- 完成 2 次審核
- 更新 1 個產品版本
- 安全意識 +12%

3. Filter chips
- All
- Review
- Fix
- Security
- Growth
- Ads

4. Log cards
每張卡片內容：
- 日期
- 產品名稱
- 事件類型 badge
- 事件摘要
- 狀態
- CTA：查看詳情

5. 事件類型與範例

Review：
- 產品送審
- 審核通過
- 需要修正

Fix：
- 修正登入權限設定
- 更新產品描述
- 優化資料讀取規則

Security：
- 需要修正安全設定
- 資料權限設定有風險
- 金流回傳設定不一致

Growth：
- 曝光突破 1,000
- 下載成長 20%
- 評價達到 50 則

Ads：
- 廣告投放開始
- 廣告投放結束
- 廣告達成預估曝光

視覺要求：
- 不要像工程錯誤列表
- 像成長時間軸 / achievement history
- 使用卡片式 timeline
- 資訊要白話

--------------------------------------------------
十三、Developer Log Detail
--------------------------------------------------

請設計 Developer Log Detail 頁。

頁面內容：

1. Top Navigation
- 返回箭頭
- 標題：Log Detail

2. 事件 Header
- 事件標題
- 產品名稱
- 發生時間
- 事件類型 badge
- 狀態 badge

3. 事件摘要卡片
根據事件類型顯示：

Security 範例：
標題：
資料權限設定有風險

摘要：
部分資料讀取規則可能讓未授權使用者取得內容。

Bell AI 建議：
請檢查資料庫讀取權限，並限制只有登入使用者可以讀取自己的資料。

按鈕：
- 查看修正提示
- 複製給開發 AI 的 Prompt
- 前往 Web 版修正

Growth 範例：
標題：
曝光突破 1,000

摘要：
你的產品在本週獲得更多使用者關注。

Bell AI 建議：
可以優化產品描述與封面，提高下載轉換率。

按鈕：
- 查看產品數據
- 購買產品廣告
- 產生成長卡

Review 範例：
標題：
產品審核通過

摘要：
你的 Mini App 已通過 BELL AI 基礎審核，可以被使用者搜尋與使用。

按鈕：
- 查看產品頁
- 分享上架成果

4. 已完成的修正
如果是 Fix / Security 類型，顯示：
- 修正項目
- 完成時間
- 狀態

5. 相關操作
根據事件類型放 1 到 3 個 CTA，不要過多。

注意：
- 實際修正與產品設定跳轉 Web 或開發工具
- App 只顯示摘要、建議與下一步
- 不要顯示複雜工程 log
- 不要顯示原始程式碼

--------------------------------------------------
十四、Share Growth Card
--------------------------------------------------

請設計「產生成長卡」畫面。

用途：
開發者可以把自己的開發紀錄分享到 IG / Threads / LinkedIn。

頁面內容：

1. 頂部標題
Share Growth Card

2. 成長卡 Preview
卡片比例可接近 IG Story 或方形貼文。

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
- 小字：
Built and reviewed on BELL AI

3. 分享選項
- Instagram
- Threads
- LinkedIn
- Download image

4. 主要按鈕
Share

視覺要求：
- 極簡
- 黑白灰
- 適合社群分享
- 不要塞太多數字
- 要有成就感，但不要浮誇

--------------------------------------------------
十五、Engineer Notes
--------------------------------------------------

請在 Page 7 或 Engineer Notes 中補互動與成長系統規則。

請用 note cards 標示：

1. Reviews Permission
- 只有 used_app = true 的使用者可以評價
- 每個 user_id + app_id 最多一則 review
- 每個 user_id + app_id 最多一次 rating
- 已評價過不可再新增第二則

2. Review States
- 未使用過：不可評價
- 已使用過但未評價：可撰寫評價
- 已評價過：顯示查看我的評價

3. Developer Reply
- 只有 app owner 可以回覆自己產品的評價
- 一般使用者不顯示回覆按鈕
- 是否允許編輯 / 刪除回覆尚未確認，請標註 Question

4. Studio Reviews
- 評價區預設 collapsed
- 點擊後 expanded
- Expanded 只顯示最近 3 則
- 查看全部評價進入 Reviews List Screen

5. Developer Log
- Developer Log 是開發者成長履歷，不是工程 log
- App 只顯示摘要、狀態、建議與下一步
- 實際修正跳轉 Web 或開發工具
- 不顯示原始程式碼或複雜工程細節

6. Share Growth Card
- 可從 Developer Log 或 Growth → Developer tab 進入
- 用於社群分享
- 不應包含敏感技術細節

7. Web Redirect
- 前往 Web 版修正
- 編輯產品資訊
- 產品進階設定
- 檔案上傳
- 送審

8. App Native
- 撰寫評價
- 查看評價
- 開發者回覆評價
- 查看 Developer Log
- 產生成長卡
- 廣告投放入口

9. If unclear
- 若遇到流程不確定，請標註 Question，不要自行假設

--------------------------------------------------
十六、請不要加入
--------------------------------------------------

請不要在這一輪加入：

- Login / Signup / Logout
- Mini App Detail 主頁面重設計
- Ad Campaign Setup 完整流程
- Notification Center
- Billing 詳細頁
- 產品上架表單
- 檔案上傳流程
- 送審流程
- 複雜工程後台
- API log
- token cost
- crash log
- detailed funnel
- 原始程式碼
- 複雜客服系統
- 私訊系統
- 複雜社群 feed

--------------------------------------------------
十七、輸出要求
--------------------------------------------------

請輸出以下畫面：

1. Reviews Summary Section
2. Write Review Screen
3. Submit Review Success State
4. Reviews List Screen
5. My Review State
6. Developer Reply Modal
7. Developer Reply Success State
8. Studio Reviews Collapsed Section
9. Studio Reviews Expanded Section
10. Developer Log List
11. Developer Log Detail - Security Example
12. Developer Log Detail - Growth Example
13. Developer Log Detail - Review Example
14. Share Growth Card
15. Reviews & Growth Engineer Notes

請保持所有畫面與目前 BELL AI App 的設計風格一致。
請以「Base User Experience + Developer Add-on」方式設計，而不是兩套獨立 App。
請讓介面保持簡潔直觀，適合非工程背景創作者使用。