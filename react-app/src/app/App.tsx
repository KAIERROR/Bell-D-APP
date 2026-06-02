import { useState } from 'react';
import { Settings } from 'lucide-react';
import { BottomNav } from './components/BottomNav';
import { DeveloperReplyModal } from './components/DeveloperReplyModal';
import { Toast } from './components/Toast';
import { WebRedirectModal } from './components/WebRedirectModal';
import {
  defaultFollowedCreatorIds,
  getAllNotifications,
  getCreatorById,
  getFollowedCreators,
  getFollowingNotifications,
  getSystemNotifications,
  getUnreadNotificationCount,
} from './data/community';
import { AdCampaignSetup } from './pages/AdCampaignSetup';
import { FollowingCreators } from './pages/FollowingCreators';
import { Growth } from './pages/Growth';
import { Home } from './pages/Home';
import { MiniAppDetail } from './pages/MiniAppDetail';
import { MiniAppList } from './pages/MiniAppList';
import { MyTools } from './pages/MyTools';
import { Notifications } from './pages/Notifications';
import { ProfessionalDashboard } from './pages/ProfessionalDashboard';
import { Profile } from './pages/Profile';
import { PublicProfile } from './pages/PublicProfile';
import { RankingList } from './pages/RankingList';
import { ReviewsList } from './pages/ReviewsList';
import { Search } from './pages/Search';
import { Studio } from './pages/Studio';
import { WriteReview } from './pages/WriteReview';

type UserRole = 'normal' | 'developer';
type Page =
  | 'home'
  | 'search'
  | 'studio'
  | 'growth'
  | 'profile'
  | 'dashboard'
  | 'ad-campaign'
  | 'mini-app-detail'
  | 'mini-app-list'
  | 'ranking-list'
  | 'write-review'
  | 'reviews-list'
  | 'my-tools'
  | 'public-profile'
  | 'following-creators'
  | 'notifications';

interface MiniAppDetailState {
  appId: string;
  isOwner: boolean;
  hasUsedApp: boolean;
  hasReviewed: boolean;
}

export default function App() {
  const [userRole, setUserRole] = useState<UserRole>('normal');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [pageHistory, setPageHistory] = useState<Page[]>([]);
  const [webRedirectAction, setWebRedirectAction] = useState<string | null>(null);
  const [followedCreatorIds, setFollowedCreatorIds] = useState<string[]>(defaultFollowedCreatorIds);
  const [publicProfileId, setPublicProfileId] = useState<string>('kai-studio');
  const [miniAppListTitle, setMiniAppListTitle] = useState<string>('熱門產品');
  const [rankingCategory, setRankingCategory] = useState<string>('all');
  const [writeReviewAppName, setWriteReviewAppName] = useState<string>('AI 簡報助手');
  const [addedApps, setAddedApps] = useState<Set<string>>(new Set());
  const [searchPreset, setSearchPreset] = useState<{ initialTab: string; initialShowResults: boolean }>({
    initialTab: 'all',
    initialShowResults: false,
  });
  const [growthPreset, setGrowthPreset] = useState<'usage' | 'developer'>('usage');
  const [miniAppDetailState, setMiniAppDetailState] = useState<MiniAppDetailState>({
    appId: '',
    isOwner: false,
    hasUsedApp: false,
    hasReviewed: false,
  });
  const [replyModalState, setReplyModalState] = useState<{
    isOpen: boolean;
    reviewUser: string;
    reviewRating: number;
    reviewComment: string;
  } | null>(null);
  const [toastState, setToastState] = useState<{
    isOpen: boolean;
    message: string;
    subtitle?: string;
  }>({
    isOpen: false,
    message: '',
  });

  const navigateTo = (page: Page) => {
    setPageHistory((prev) => [...prev, currentPage]);
    setCurrentPage(page);
  };

  const navigateBack = () => {
    if (pageHistory.length === 0) return;
    const previous = pageHistory[pageHistory.length - 1];
    setPageHistory((prev) => prev.slice(0, -1));
    setCurrentPage(previous);
  };

  const handleBecomeDeveloper = () => {
    setWebRedirectAction('become-developer');
  };

  const handleWebRedirect = (action: string) => {
    setWebRedirectAction(action);
  };

  const handleConfirmWebRedirect = () => {
    alert(`即將開啟 BELL AI Web：${webRedirectAction}`);
    setWebRedirectAction(null);
  };

  const showToast = (message: string, subtitle?: string) => {
    setToastState({
      isOpen: true,
      message,
      subtitle,
    });
  };

  const toggleFollowCreator = (creatorId: string) => {
    setFollowedCreatorIds((prev) =>
      prev.includes(creatorId) ? prev.filter((id) => id !== creatorId) : [...prev, creatorId],
    );
  };

  const openCreatorProfile = (creatorId: string) => {
    setPublicProfileId(creatorId);
    navigateTo('public-profile');
  };

  const openSearchCreators = () => {
    setSearchPreset({ initialTab: 'creators', initialShowResults: true });
    navigateTo('search');
  };

  const resetSearchPreset = () => {
    setSearchPreset({ initialTab: 'all', initialShowResults: false });
  };

  const viewMiniAppDetail = (appId: string, state: Partial<MiniAppDetailState> = {}) => {
    setMiniAppDetailState({
      appId,
      isOwner: state.isOwner ?? false,
      hasUsedApp: state.hasUsedApp ?? false,
      hasReviewed: state.hasReviewed ?? false,
    });
    navigateTo('mini-app-detail');
  };

  const handleWriteReview = (appName: string) => {
    setWriteReviewAppName(appName);
    navigateTo('write-review');
  };

  const handleViewReviews = () => {
    navigateTo('reviews-list');
  };

  const handleReplyToReview = (reviewUser: string, reviewRating: number, reviewComment: string) => {
    setReplyModalState({
      isOpen: true,
      reviewUser,
      reviewRating,
      reviewComment,
    });
  };

  const handleAddToDesktop = (appId: string) => {
    setAddedApps((prev) => new Set(prev).add(appId));
    showToast('已加入我的工具', '之後可以從 Profile > 我的工具 開啟。');
  };

  const followedCreators = getFollowedCreators(followedCreatorIds);
  const followingNotifications = getFollowingNotifications(followedCreatorIds);
  const systemNotifications = getSystemNotifications();
  const allNotifications = getAllNotifications(followedCreatorIds);
  const unreadNotificationsCount = getUnreadNotificationCount(followedCreatorIds);
  const activePublicProfile = getCreatorById(publicProfileId);

  const handleOpenNotification = (item: (typeof allNotifications)[number]) => {
    if (item.target.kind === 'mini-app') {
      viewMiniAppDetail(item.target.appId);
      return;
    }

    if (item.target.kind === 'creator') {
      openCreatorProfile(item.target.creatorId);
      return;
    }

    openSearchCreators();
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            userRole={userRole}
            onNavigate={(page) => {
              if (page === 'search') resetSearchPreset();
              setCurrentPage(page as Page);
            }}
            onBecomeDeveloper={handleBecomeDeveloper}
            onViewApp={viewMiniAppDetail}
            onViewCreator={openCreatorProfile}
            onOpenNotifications={() => navigateTo('notifications')}
            unreadNotificationsCount={unreadNotificationsCount}
            onViewMiniAppList={(title) => {
              setMiniAppListTitle(title);
              navigateTo('mini-app-list');
            }}
            onViewRankingList={(category) => {
              setRankingCategory(category);
              navigateTo('ranking-list');
            }}
          />
        );
      case 'search':
        return (
          <Search
            userRole={userRole}
            onViewApp={viewMiniAppDetail}
            onViewCreator={openCreatorProfile}
            initialTab={searchPreset.initialTab}
            initialShowResults={searchPreset.initialShowResults}
          />
        );
      case 'studio':
        return userRole === 'developer' ? (
          <Studio
            onWebRedirect={handleWebRedirect}
            onNavigateToAds={() => setCurrentPage('ad-campaign')}
            onNavigateToGrowth={() => {
              setGrowthPreset('developer');
              navigateTo('growth');
            }}
          />
        ) : (
          <div className="flex flex-1 items-center justify-center text-[#666666]">Studio 僅限創作者使用。</div>
        );
      case 'growth':
        return <Growth userRole={userRole} onBecomeDeveloper={handleBecomeDeveloper} initialTab={growthPreset} />;
      case 'profile':
        return (
          <Profile
            userRole={userRole}
            onBecomeDeveloper={handleBecomeDeveloper}
            onNavigateToDashboard={userRole === 'developer' ? () => setCurrentPage('dashboard') : undefined}
            onNavigateToMyTools={() => navigateTo('my-tools')}
            onNavigateToFollowingCreators={() => navigateTo('following-creators')}
          />
        );
      case 'dashboard':
        return userRole === 'developer' ? (
          <ProfessionalDashboard
            onBack={() => setCurrentPage('profile')}
            onWebRedirect={handleWebRedirect}
          />
        ) : (
          <div className="flex flex-1 items-center justify-center text-[#666666]">儀表板僅限創作者使用。</div>
        );
      case 'ad-campaign':
        return userRole === 'developer' ? (
          <AdCampaignSetup
            onBack={() => setCurrentPage('studio')}
            onComplete={() => {
              alert('廣告設定已完成。');
              setCurrentPage('studio');
            }}
          />
        ) : (
          <div className="flex flex-1 items-center justify-center text-[#666666]">廣告設定僅限創作者使用。</div>
        );
      case 'mini-app-detail':
        return (
          <MiniAppDetail
            isOwner={miniAppDetailState.isOwner}
            hasUsedApp={miniAppDetailState.hasUsedApp}
            hasReviewed={miniAppDetailState.hasReviewed}
            isAdded={addedApps.has(miniAppDetailState.appId)}
            onBack={navigateBack}
            onUse={() => {
              alert('開啟 Mini App');
              setMiniAppDetailState((prev) => ({ ...prev, hasUsedApp: true }));
            }}
            onAddToDesktop={() => handleAddToDesktop(miniAppDetailState.appId)}
            onFavorite={() => showToast('已加入收藏')}
            onViewReviews={handleViewReviews}
            onWriteReview={() => handleWriteReview(writeReviewAppName)}
            onViewMyReview={handleViewReviews}
            onShare={() => alert('分享功能預留')}
            onMore={() => alert('更多功能選單預留')}
            onViewStatus={() => alert('審核狀態 prototype')}
            onViewDashboard={() => setCurrentPage('dashboard')}
            onBuyAd={() => setCurrentPage('ad-campaign')}
            onEditProduct={() => handleWebRedirect('edit-product')}
            onViewDeveloperProfile={() => openCreatorProfile('kai-studio')}
          />
        );
      case 'mini-app-list':
        return (
          <MiniAppList
            title={miniAppListTitle}
            onBack={navigateBack}
            onViewApp={(appId) => viewMiniAppDetail(appId)}
          />
        );
      case 'ranking-list':
        return (
          <RankingList
            category={rankingCategory}
            onBack={navigateBack}
            onViewApp={(appId) => viewMiniAppDetail(appId)}
          />
        );
      case 'write-review':
        return (
          <WriteReview
            appName={writeReviewAppName}
            appDescription="一個以高端極簡方式呈現的 AI 工具 prototype。"
            hasUsedApp={miniAppDetailState.hasUsedApp}
            hasReviewed={miniAppDetailState.hasReviewed}
            onBack={navigateBack}
            onSubmit={(rating, comment, tags) => {
              console.log('Review submitted:', { rating, comment, tags });
              setMiniAppDetailState((prev) => ({ ...prev, hasReviewed: true }));
              navigateBack();
            }}
          />
        );
      case 'reviews-list':
        return (
          <ReviewsList
            isOwner={miniAppDetailState.isOwner}
            onBack={navigateBack}
            onReply={handleReplyToReview}
          />
        );
      case 'my-tools':
        return (
          <MyTools
            onBack={navigateBack}
            onViewApp={(appId) => viewMiniAppDetail(appId, { hasUsedApp: true })}
            onOpenApp={(appId) => {
              alert(`開啟 Mini App：${appId}`);
            }}
            onExplore={() => setCurrentPage('home')}
          />
        );
      case 'public-profile':
        return (
          <PublicProfile
            userType="developer"
            onBack={navigateBack}
            profile={activePublicProfile}
            isFollowing={followedCreatorIds.includes(publicProfileId)}
            onToggleFollow={() => toggleFollowCreator(publicProfileId)}
            onViewApp={viewMiniAppDetail}
          />
        );
      case 'following-creators':
        return (
          <FollowingCreators
            creators={followedCreators}
            followedIds={followedCreatorIds}
            onBack={navigateBack}
            onOpenCreator={openCreatorProfile}
            onToggleFollow={toggleFollowCreator}
            onExploreCreators={openSearchCreators}
          />
        );
      case 'notifications':
        return (
          <Notifications
            followedCreators={followedCreators}
            allItems={allNotifications}
            followingItems={followingNotifications}
            systemItems={systemNotifications}
            onBack={navigateBack}
            onOpenNotification={handleOpenNotification}
            onOpenCreator={openCreatorProfile}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative mx-auto flex h-screen max-w-md flex-col bg-[#F7F7F5]">
      <div className="absolute right-0 top-0 z-50 p-2">
        <button
          onClick={() => setUserRole(userRole === 'normal' ? 'developer' : 'normal')}
          className="flex items-center gap-2 rounded-full bg-[#111111] px-3 py-1.5 text-xs font-medium text-white"
        >
          <Settings className="h-3 w-3" />
          {userRole === 'normal' ? '切換成創作者' : '切換成一般使用者'}
        </button>
      </div>

      <main className="flex flex-1 flex-col overflow-hidden">{renderPage()}</main>

      {currentPage !== 'dashboard' &&
        currentPage !== 'ad-campaign' &&
        currentPage !== 'mini-app-detail' &&
        currentPage !== 'mini-app-list' &&
        currentPage !== 'ranking-list' &&
        currentPage !== 'write-review' &&
        currentPage !== 'reviews-list' &&
        currentPage !== 'my-tools' &&
        currentPage !== 'public-profile' &&
        currentPage !== 'following-creators' &&
        currentPage !== 'notifications' && (
          <BottomNav
            userRole={userRole}
            currentPage={currentPage}
            onNavigate={(page) => {
              if (page === 'search') resetSearchPreset();
              setCurrentPage(page as Page);
            }}
          />
        )}

      {webRedirectAction && (
        <WebRedirectModal
          action={webRedirectAction}
          onClose={() => setWebRedirectAction(null)}
          onConfirm={handleConfirmWebRedirect}
        />
      )}

      {replyModalState && (
        <DeveloperReplyModal
          isOpen={replyModalState.isOpen}
          reviewUser={replyModalState.reviewUser}
          reviewRating={replyModalState.reviewRating}
          reviewComment={replyModalState.reviewComment}
          onClose={() => setReplyModalState(null)}
          onSubmit={(reply) => {
            console.log('Reply submitted:', reply);
            setReplyModalState(null);
          }}
        />
      )}

      <Toast
        isOpen={toastState.isOpen}
        message={toastState.message}
        subtitle={toastState.subtitle}
        onClose={() => setToastState({ isOpen: false, message: '' })}
      />
    </div>
  );
}
