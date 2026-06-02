請根據目前已完成的 BELL AI App 設計稿，先只補齊「帳號與身份基礎」相關畫面與流程。

本次只處理以下範圍：

1. Login / Signup / Logout
2. Profile / 我的頁
3. Base User 與 Developer Access 的身份邏輯
4. 成為創作者 CTA
5. 登出確認 modal
6. Engineer Notes 中的帳號權限規則

請不要在這一輪設計：
- Mini App Detail
- Mini App List
- User Reviews
- Developer Log
- Ad Campaign Setup
- Notification Center
- Billing 詳細頁
- 複雜設定頁

如果你遇到任何不確定的流程、權限、頁面跳轉或帳號狀態，請先提出問題，不要自行假設。

--------------------------------------------------
一、最重要的產品身份邏輯
--------------------------------------------------

請特別注意：

BELL AI 不是兩套 App。

所有帳號一開始都是 Base User。
Developer 不是獨立帳號類型。
Developer = Base User + Developer Access。

因此，開發者仍然保留所有一般使用者功能，包括：
- 探索 AI 產品
- 搜尋 Mini App
- 使用 Mini App
- 收藏 Mini App
- 查看下載紀錄
- 查看付費軟體
- 查看 AI 工具使用紀錄
- 查看個人帳戶
- 設定
- 撰寫評價

當使用者升級為 Developer 後，只是額外解鎖：
- Studio bottom icon
- Professional Dashboard
- Developer Badge
- Developer Growth tab
- Developer Log
- 我的產品管理
- 審核狀態
- 廣告投放管理

請不要把 Developer 設計成另一個獨立 App。
請使用「Base User Experience + Developer Add-on」的邏輯。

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
- Apple / OpenAI / Linear 風格
- 大量留白
- 卡片式設計
- 清楚資訊層級
- 適合非工程背景使用者與非工程背景開發者

請避免：
- 複雜工程後台感
- 過多數據
- 過多按鈕
- 大量表格
- 工程術語
- 過度花俏的裝飾
- 鮮豔顏色
- 漸層

--------------------------------------------------
三、請新增 Page
--------------------------------------------------

請在同一個 Figma 檔案中新增：

Page 5｜Account & Identity

並在這個 Page 補以下畫面：

1. Welcome / Landing Screen
2. Login Screen
3. Signup Screen
4. Base User Onboarding
5. Profile - Base User
6. Profile - Developer
7. Become Creator CTA 狀態
8. Logout Confirmation Modal
9. Account Identity Engineer Notes

--------------------------------------------------
四、Welcome / Landing Screen
--------------------------------------------------

頁面目的：
使用者第一次打開 BELL AI App 時看到的入口。

畫面內容：

1. Logo 區
- 顯示 BELL AI Logo
- 品牌名稱：BELL AI

2. 主標語
文字：
Discover, use, and build AI products.

3. 副標
文字：
Explore AI tools. Become a creator when you are ready.

4. 主要登入 / 註冊按鈕
- Continue with Google
- Continue with Apple
- Sign up with Email

5. 既有帳號入口
文字：
Already have an account? Log in

設計要求：
- 整體乾淨
- 不要資訊過載
- Logo 不要過大
- 主 CTA 使用黑色按鈕
- 背景使用 #FFFFF6

--------------------------------------------------
五、Login Screen
--------------------------------------------------

頁面目的：
既有使用者登入。

畫面內容：

1. BELL AI Logo
2. 標題：
Log in to BELL AI

3. 輸入欄位：
- Email
- Password

4. 輔助連結：
- Forgot password?

5. 主要按鈕：
Log in

6. 第三方登入：
- Continue with Google
- Continue with Apple

7. 註冊入口：
New to BELL AI? Sign up

重要規則：
- Login 不要區分一般使用者與開發者
- 登入後根據 user.role / user.access 判斷是否顯示 Developer Add-on
- Developer 不是另一套登入流程

--------------------------------------------------
六、Signup Screen
--------------------------------------------------

頁面目的：
建立 Base User 帳號。

畫面內容：

1. 標題：
Create your BELL AI account

2. 輸入欄位：
- Email
- Password
- Display name

3. 主要按鈕：
Create account

4. 第三方註冊：
- Continue with Google
- Continue with Apple

5. 登入入口：
Already have an account? Log in

重要規則：
- 註冊後先建立 Base User
- 不要在註冊一開始就強迫使用者成為 Developer
- 使用者可以先探索與使用 Mini App，再透過 CTA 成為創作者

--------------------------------------------------
七、Base User Onboarding
--------------------------------------------------

頁面目的：
讓新使用者快速設定基本偏好，不要太長。

請設計 2 到 3 個 onboarding screens。

==================================================
Screen 1：Choose your interests
==================================================

標題：
What do you want to explore?

副標：
Choose a few categories to personalize your experience.

選項 chips：
- AI Productivity
- AI Coding
- AI Design
- AI Content
- AI Education
- AI Business
- AI Automation
- AI Creator Tools

按鈕：
Continue

==================================================
Screen 2：Set up your profile
==================================================

標題：
Set up your profile

內容：
- Profile photo placeholder
- Display name
- Bio optional

按鈕：
Continue

==================================================
Screen 3：Start exploring
==================================================

標題：
You are ready to explore BELL AI

副標：
Find useful AI tools now. You can become a creator anytime.

按鈕：
Start exploring

重要規則：
- Onboarding 不要過長
- 不要在這裡做複雜問卷
- 不要強迫使用者註冊開發者
- 成為開發者應該透過後續 CTA 進入 Web 版流程

--------------------------------------------------
八、Profile - Base User
--------------------------------------------------

頁面目的：
一般使用者的「我的」頁面，用於帳戶管理、使用紀錄入口與成為創作者 CTA。

請注意：
Profile / 我的頁是帳戶管理頁，不是公開個人主頁。

頁面內容：

1. Profile Header
- 頭像
- Display name
- Bio
- Badge：AI Explorer 或 Base User

2. 顯眼 CTA：成為創作者
這個 CTA 要放在 Profile 中上方，個人資料下方、功能列表上方。

卡片內容：
標題：
成為創作者

副標：
創造屬於你的第一個 AI 產品，並上架到 BELL AI。

按鈕：
開始建立產品

點擊規則：
- 跳轉 Web 版註冊開發者帳號
- 或跳轉 Web 版開發者升級流程
- App 內不完成開發者註冊與產品上架

3. Account 功能列表
請用簡潔 list cards 呈現：

- 個人帳戶
- 下載紀錄
- 付費軟體
- 收藏
- 付費方案
- 設定

4. Logout
請放在 Profile 最底部或不起眼的位置。

文字：
登出

視覺：
- 低視覺權重
- 不要使用主 CTA 樣式
- 不要放在顯眼處
- 不要和「成為創作者」CTA 搶視覺重點

--------------------------------------------------
九、Profile - Developer
--------------------------------------------------

頁面目的：
開發者的「我的」頁面。

重要邏輯：
Developer Profile = Base User Profile + Developer Add-on。

開發者仍然要保留一般使用者功能：
- 個人帳戶
- 下載紀錄
- 付費軟體
- 收藏
- 付費方案
- 設定
- 登出

請不要把開發者 Profile 做成只剩後台功能。

頁面內容：

1. Profile Header
- 頭像
- Display name
- Bio
- Developer Badge
  例如：
  Bell Developer
  Verified Builder
  Pro Developer

2. Developer Summary Card
顯示簡潔摘要：
- 已上架產品：3
- 本週曝光：+18%
- 產品狀態：1 個審核中

3. Professional Dashboard 入口
卡片內容：
標題：
專業主控版

副標：
查看產品的核心表現。

本週摘要：
- 曝光 +18%
- 下載 +9%
- 留存穩定

按鈕：
查看主控版

4. Account 功能列表
保留一般使用者功能：
- 個人帳戶
- 下載紀錄
- 付費軟體
- 收藏
- 付費方案
- 訂閱狀態
- 設定

5. Logout
放在最底部或不起眼位置。

--------------------------------------------------
十、Become Creator CTA 狀態
--------------------------------------------------

請新增一個小區塊，展示「成為創作者」CTA 的不同放置場景。

場景：
1. Profile 中上方
2. Home 底部或中段
3. Growth 頁底部

CTA 文案統一：

標題：
創造屬於你的第一個 AI 產品

副標：
不需要工程背景，從一個想法開始，把你的工具上架到 BELL AI。

按鈕：
開始建立產品

點擊規則：
- 跳轉 Web 版開發者註冊 / 升級流程
- 如果使用者尚未登入，先導向 Signup / Login
- 如果使用者已登入，直接跳轉 Web 版升級流程

如果流程不確定，請先提出問題，不要自行假設。

--------------------------------------------------
十一、Logout Confirmation Modal
--------------------------------------------------

請設計登出確認彈窗。

觸發：
使用者在 Profile 最底部點擊「登出」。

Modal 內容：

標題：
確定要登出嗎？

內容：
登出後，你需要重新登入才能使用 BELL AI。

主要按鈕：
登出

次要按鈕：
取消

設計要求：
- 簡潔
- 不要過度警告
- 登出按鈕可以用低調但明確的樣式
- 不要使用鮮豔紅色，除非非常必要
- 保持黑白灰風格

--------------------------------------------------
十二、Bottom Navigation 權限邏輯
--------------------------------------------------

請在畫面中清楚呈現兩種導航狀態。

Base User bottom navigation：
- Home
- Search
- Growth
- Profile

Developer bottom navigation：
- Home
- Search
- Studio
- Growth
- Profile

重要規則：
- Studio icon 只有 Developer Access 才顯示
- Base User 不顯示 Studio
- Developer 仍然保留 Home、Search、Growth、Profile 的一般使用者能力
- Developer 的 Growth 裡會額外有 Developer tab，但這一輪不需要詳細設計 Developer Log

--------------------------------------------------
十三、Engineer Notes
--------------------------------------------------

請在 Page 5 或 Engineer Notes 中新增帳號與身份規則。

請用 note cards 標示：

1. Account model
- 所有帳號預設為 Base User
- Developer = Base User + Developer Access
- Developer 不是獨立帳號，也不是另一套 App

2. Login / Signup
- Login 不分一般使用者或開發者
- Signup 先建立 Base User
- 完成開發者升級後才解鎖 Developer Add-on

3. Bottom navigation
- Base User：Home / Search / Growth / Profile
- Developer：Home / Search / Studio / Growth / Profile

4. Become Creator CTA
- 顯示在 Profile 顯眼位置
- 可出現在 Home / Growth 作為轉換入口
- 點擊後跳轉 Web 版開發者註冊 / 升級流程
- App 內不完成產品上架

5. Logout
- 放在 Profile 最底部或低視覺權重位置
- 點擊後顯示確認 modal
- 確認後回到 Welcome / Login screen

6. Web redirect
- 成為創作者：跳轉 Web
- 開發者升級：跳轉 Web
- 新增上架：跳轉 Web
- 檔案上傳：跳轉 Web
- 送審：跳轉 Web

7. App native
- 登入
- 註冊 Base User
- Profile 管理
- 登出
- 查看帳戶狀態

8. If unclear
- 若有任何流程不確定，請標註 Question，不要自行假設

--------------------------------------------------
十四、請不要加入
--------------------------------------------------

請不要在這一輪加入：

- Mini App Detail
- User Reviews
- Developer Log 詳細頁
- Ad Campaign Setup
- Notification Center
- Billing 詳細頁
- 複雜 Settings 子頁
- 工程 log
- 進階數據分析
- 上架表單
- 檔案上傳流程
- 送審流程

--------------------------------------------------
十五、輸出要求
--------------------------------------------------

請輸出以下畫面：

1. Welcome / Landing Screen
2. Login Screen
3. Signup Screen
4. Base User Onboarding - Interests
5. Base User Onboarding - Profile Setup
6. Base User Onboarding - Start Exploring
7. Profile - Base User
8. Profile - Developer
9. Become Creator CTA component
10. Logout Confirmation Modal
11. Bottom Navigation states
12. Account Identity Engineer Notes

請保持所有畫面與目前 BELL AI App 的設計風格一致。
請以「Base User Experience + Developer Add-on」方式設計，而不是兩套獨立 App。