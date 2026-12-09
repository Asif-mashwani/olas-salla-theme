import { useEffect, useRef, useState } from 'react';
import { useRouterState } from '@tanstack/react-router';
import { SallaSearch } from '@salla.sa/twilight-components-react/search';
import { SallaSocial } from '@salla.sa/twilight-components-react/social';
import { SallaUserMenu } from '@salla.sa/twilight-components-react/user-menu';
import { SallaCartSummary } from '@salla.sa/twilight-components-react/cart-summary';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { HookSlot } from '@salla.sa/twilight-theme-engine/hooks';
import { Image } from '@salla.sa/twilight-theme-engine/common';
import { MapPinIcon, SearchIcon, ShoppingBagIcon } from '../icons';
import { useAppSafeAreaTop } from '../../hooks/useAppSafeAreaTop';
import { HOME_ROUTE_ID, PRODUCT_ROUTE_ID } from '../../lib/routeIds';
import { HeaderMainMenu } from './HeaderMainMenu';
import { HeaderNav } from './HeaderNav';
import { HeaderTopnav } from './HeaderTopnav';
import { PageAdvertisements } from './PageAdvertisements';

const openSearch = () => window.salla?.event?.dispatch('search::open');
const openScopes = () => window.salla?.event?.dispatch('scopes::open');
const openLocalization = () => window.salla?.event?.dispatch('localization::open');

const hasSocialLinks = (social?: object) =>
  Object.entries(social ?? {}).some(([key, value]) => Boolean(value) && key !== 'whatsapp');

function SearchButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="header-action site-header__search inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 text-[#0E0E10] hover:text-[#87ADA1] transition-colors"
      aria-label={label}
      onClick={openSearch}
    >
      <SearchIcon className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}

function ScopeButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      data-testid="store-header-scope-btn"
      className="header-action site-header__scope hidden sm:inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 text-[#0E0E10] hover:text-[#87ADA1] transition-colors"
      aria-label={label}
      aria-haspopup="dialog"
      title={label}
      onClick={openScopes}
    >
      <MapPinIcon className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}

function HeaderIntro({ isHomePage }: { isHomePage: boolean }) {
  const { store } = useTwilight();
  const Title = isHomePage ? 'h1' : 'p';
  const hasSocial = hasSocialLinks(store?.social);

  return (
    <div className="site-header__intro bg-[#F2F1EE] text-[#0E0E10] border-b border-[#B7ADA1]/40 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 site-header__intro-inner text-center space-y-2">
        <Title className="site-header__intro-title font-serif text-xl sm:text-2xl tracking-[0.2em] text-[#0E0E10]">
          {store?.name || 'OLAS'}
        </Title>
        {store?.description && (
          <div
            className="site-header__intro-text text-xs sm:text-sm text-[#28282E]/80 max-w-2xl mx-auto font-light"
            dangerouslySetInnerHTML={{ __html: store.description }}
          />
        )}
        <div className={`site-header__social-slot pt-2${hasSocial ? ' has-links' : ''}`}>
          <SallaSocial className="site-header__social" />
        </div>
      </div>
    </div>
  );
}

interface HeaderProps {
  navOpen?: boolean;
  onNavOpenChange?: (open: boolean) => void;
}

export function Header({ navOpen: navOpenProp, onNavOpenChange }: HeaderProps = {}) {
  const { store, theme } = useTwilight();
  const { t, locale } = useTranslation();
  const isAr = locale === 'ar';
  const isDefaultLayout = theme?.settings?.header_layout === 'default';
  const stickyEnabled = theme?.settings?.header_is_sticky !== false;

  const [navOpenState, setNavOpenState] = useState(false);
  const navOpen = navOpenProp ?? navOpenState;
  const setNavOpen = (open: boolean) => {
    if (navOpenProp === undefined) setNavOpenState(open);
    onNavOpenChange?.(open);
  };
  const [scrolled, setScrolled] = useState(false);

  const isProductPage = useRouterState({
    select: (state) => state.matches.some((match) => match.routeId === PRODUCT_ROUTE_ID),
  });
  const isHomePage = useRouterState({
    select: (state) => state.matches.some((match) => match.routeId === HOME_ROUTE_ID),
  });

  const headerSettings = theme?.settings as
    | {
        header_show_store_info?: boolean;
        header_store_info_home_only?: boolean;
        header_logo?: string;
        header_brand_text?: string;
      }
    | undefined;

  // Editable logo priority: 1) Theme Customizer Header Logo -> 2) Salla Store Logo -> 3) OLAS Emblem
  const activeLogo = headerSettings?.header_logo || store?.logo;
  const activeBrandText =
    headerSettings?.header_brand_text ||
    (store?.name && store.name !== 'ثيم رائد' ? store.name : 'OLAS');

  const showIntro =
    !isDefaultLayout &&
    headerSettings?.header_show_store_info === true &&
    (headerSettings?.header_store_info_home_only === false || isHomePage);
  const BrandName = isHomePage && !showIntro ? 'h1' : 'span';

  const stickySentinelRef = useRef<HTMLDivElement>(null);
  const safeTop = useAppSafeAreaTop();

  useEffect(() => {
    if (!stickyEnabled) {
      setScrolled(false);
      return;
    }

    if (!isDefaultLayout) {
      const onScroll = () => setScrolled(window.scrollY > 8);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const sentinel = stickySentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), {
      threshold: 0,
      rootMargin: `-${safeTop}px 0px 0px 0px`,
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isDefaultLayout, stickyEnabled, safeTop]);

  const searchLabel = t('blocks.header.search', 'Search');

  return (
    <header
      className={`site-header site-header--${isDefaultLayout ? 'default' : 'lite'}${
        isProductPage ? ' site-header--product' : ''
      }${isHomePage ? ' site-header--home' : ''} bg-[#F2F1EE] text-[#0E0E10]`}
      suppressHydrationWarning
    >
      <div className="site-header__safe-area bg-[#87ADA1]" aria-hidden="true" />
      <HookSlot name="header:start" />

      {/* OLAS Sky-Slate (#87ADA1) Editorial Announcement Strip */}
      <div className="bg-[#87ADA1] text-[#0E0E10] text-[10px] sm:text-[11px] uppercase tracking-[0.22em] py-2 px-4 font-medium border-b border-[#0E0E10]/10">
        <div className="max-w-7xl mx-auto flex items-center justify-center sm:justify-between">
          <span className="hidden md:inline text-[#0E0E10]/80">
            {isAr ? 'الرياض · المملكة العربية السعودية' : 'Riyadh · Saudi Arabia'}
          </span>
          <span className="text-center">
            {isAr
              ? 'أولاس — انسيابية الطبيعة · شحن سريع لجميع مناطق المملكة'
              : 'OLAS — Move Like Nature · Express Delivery Across Saudi Arabia'}
          </span>
          <a
            href="https://instagram.com/olas.sa"
            target="_blank"
            rel="noreferrer"
            dir="ltr"
            className="hidden md:inline text-[#0E0E10] hover:opacity-75 font-semibold"
          >
            @olas.sa
          </a>
        </div>
      </div>

      <div className="site-header__ad">
        <PageAdvertisements />
      </div>

      <div className="site-header__bullet lg:hidden bg-[#EAE6DF] text-[#0E0E10] text-xs">
        <salla-bullet-delivery-tag data-testid="store-header-bullet-delivery-mobile" />
      </div>

      {isDefaultLayout ? (
        <HeaderTopnav />
      ) : (
        <div className="site-header__bullet site-header__bullet--desktop hidden lg:block bg-[#EAE6DF]/60 text-[#0E0E10]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
            <salla-bullet-delivery-tag data-testid="store-header-bullet-delivery-desktop" />
          </div>
        </div>
      )}

      {isDefaultLayout && (
        <div ref={stickySentinelRef} className="site-header__sticky-sentinel" aria-hidden="true" />
      )}

      {/* Main Sticky Luxury Header Bar */}
      <div className="site-header__bar-outer">
        <div
          className={`site-header__bar bg-[#F2F1EE]/95 backdrop-blur-md border-b transition-all duration-300${
            scrolled
              ? ' is-scrolled border-[#B7ADA1]/60 shadow-[0_6px_28px_rgba(14,14,16,0.06)]'
              : ' border-[#B7ADA1]/35'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-20 lg:h-24 flex items-center justify-between gap-3 site-header__bar-inner">
            
            {/* Left / Start Zone: Always-Visible Menu Icon + Desktop Links */}
            <div className="flex items-center gap-3 sm:gap-5 flex-1 min-w-0">
              <button
                type="button"
                className="header-action inline-flex items-center gap-2 px-2 py-2 -ms-2 text-[#0E0E10] hover:text-[#87ADA1] transition-colors focus:outline-none"
                aria-label={t('blocks.header.main_menu', 'Menu')}
                aria-expanded={navOpen}
                onClick={() => setNavOpen(true)}
              >
                <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.6"
                    d="M3.75 7.5h16.5M3.75 12h16.5M3.75 16.5h11.5"
                  />
                </svg>
                <span className="hidden sm:inline text-[11px] uppercase tracking-[0.22em] font-medium">
                  {isAr ? 'القائمة' : 'Menu'}
                </span>
              </button>

              {isDefaultLayout && (
                <nav
                  className="site-header__mainmenu hidden xl:flex items-center text-xs uppercase tracking-[0.2em] font-medium text-[#0E0E10]"
                  aria-label={t('blocks.header.main_menu', 'Menu')}
                >
                  <HeaderMainMenu />
                </nav>
              )}
            </div>

            {/* Center Zone: Editable Logo (Customizer / Store Logo / OLAS Crest) */}
            <div className="flex-shrink-0 text-center">
              <a
                className="site-header__brand group inline-flex flex-col items-center justify-center text-[#0E0E10] hover:text-[#0E0E10]"
                href={store?.url || '/'}
              >
                {activeLogo ? (
                  <Image
                    src={activeLogo}
                    alt={activeBrandText}
                    priority
                    width={150}
                    height={52}
                    className="h-10 sm:h-12 lg:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <svg
                      className="w-6 h-6 sm:w-7 sm:h-7 text-[#0E0E10] group-hover:text-[#87ADA1] transition-colors"
                      viewBox="0 0 40 40"
                      fill="none"
                    >
                      <path
                        d="M20 5C11.716 5 5 11.716 5 20c0 5.65 3.124 10.57 7.742 13.125 2.45-2.1 5.62-3.125 9.258-2.125 3.638 1 6.808-.025 9.258-2.125C33.49 26.47 35 23.41 35 20c0-8.284-6.716-15-15-15Z"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="font-serif text-xl sm:text-2xl tracking-[0.34em] font-normal leading-none ps-[0.34em] text-[#0E0E10]">
                      {activeBrandText}
                    </span>
                  </div>
                )}
                <BrandName className="sr-only">{activeBrandText}</BrandName>
              </a>
            </div>

            {/* Right / End Zone: Language Switcher + Account + Branches + Bag + Search */}
            <div className="site-header__actions flex items-center justify-end gap-1 sm:gap-2.5 lg:gap-3 flex-1 text-[#0E0E10]">
              {/* Bilingual AR / EN Switcher */}
              <button
                type="button"
                onClick={openLocalization}
                aria-label="Switch Language"
                className="header-action inline-flex items-center px-2 sm:px-2.5 py-1.5 border border-[#B7ADA1]/50 hover:border-[#0E0E10] bg-[#EAE6DF]/50 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-medium text-[#0E0E10] transition-colors"
              >
                <span className={isAr ? 'font-bold text-[#0E0E10]' : 'text-[#7A736D]'}>AR</span>
                <span className="mx-1 text-[#B7ADA1]">|</span>
                <span className={!isAr ? 'font-bold text-[#0E0E10]' : 'text-[#7A736D]'}>EN</span>
              </button>

              <div className="hidden sm:inline-flex items-center">
                <SallaUserMenu
                  avatarOnly
                  showHeader
                  relativeDropdown
                  className="header-action text-[#0E0E10] hover:text-[#87ADA1]"
                />
              </div>

              {store?.scope && (
                <ScopeButton label={store.scope.name || t('blocks.header.branches', 'Branches')} />
              )}

              <SallaCartSummary className="header-action text-[#0E0E10] hover:text-[#87ADA1]">
                <ShoppingBagIcon slot="icon" className="w-5 h-5" aria-hidden="true" />
              </SallaCartSummary>

              <SearchButton label={searchLabel} />
            </div>
          </div>
        </div>
      </div>

      {showIntro && <HeaderIntro isHomePage={isHomePage} />}

      {/* Native Salla Slide-Over Navigation Drawer (Opens on All Devices) */}
      <HeaderNav open={navOpen} onClose={() => setNavOpen(false)} />

      <SallaSearch suppressHydrationWarning />

      <HookSlot name="header:end" />
    </header>
  );
}