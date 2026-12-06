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
import { useNavHasContent } from '../../hooks/useNavHasContent';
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
      className="header-action site-header__search text-[#0E0E10] hover:text-[#87ADA1] transition-colors"
      aria-label={label}
      onClick={openSearch}
    >
      <SearchIcon aria-hidden="true" />
    </button>
  );
}

function ScopeButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      data-testid="store-header-scope-btn"
      className="header-action site-header__scope text-[#0E0E10] hover:text-[#87ADA1] transition-colors"
      aria-label={label}
      aria-haspopup="dialog"
      title={label}
      onClick={openScopes}
    >
      <MapPinIcon aria-hidden="true" />
    </button>
  );
}

function HeaderIntro({ isHomePage }: { isHomePage: boolean }) {
  const { store } = useTwilight();
  const Title = isHomePage ? 'h1' : 'p';
  const hasSocial = hasSocialLinks(store?.social);

  return (
    <div className="site-header__intro bg-[#F2F1EE] text-[#0E0E10] border-b border-[#B7ADA1]/30">
      <div className="container site-header__intro-inner">
        <Title className="site-header__intro-title font-serif tracking-wider text-[#0E0E10]">
          {store?.name}
        </Title>
        {store?.description && (
          <div
            className="site-header__intro-text text-[#28282E]/80"
            dangerouslySetInnerHTML={{ __html: store.description }}
          />
        )}
        <div className={`site-header__social-slot${hasSocial ? ' has-links' : ''}`}>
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
  const navHasContent = useNavHasContent();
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

  const introSettings = theme?.settings as
    | { header_show_store_info?: boolean; header_store_info_home_only?: boolean }
    | undefined;
  const showIntro =
    !isDefaultLayout &&
    introSettings?.header_show_store_info === true &&
    (introSettings?.header_store_info_home_only === false || isHomePage);
  const BrandName = isHomePage && !showIntro ? 'h1' : 'span';

  const stickySentinelRef = useRef<HTMLDivElement>(null);
  const safeTop = useAppSafeAreaTop();

  useEffect(() => {
    if (!stickyEnabled) {
      setScrolled(false);
      return;
    }

    if (!isDefaultLayout) {
      const onScroll = () => setScrolled(window.scrollY > 4);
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

      {/* OLAS Sky-Slate Brand Announcement Strip */}
      <div className="bg-[#87ADA1] text-[#0E0E10] text-[11px] uppercase tracking-[0.22em] py-2 px-4 text-center font-medium">
        {isAr
          ? 'أولاس — انسيابية الطبيعة · شحن سريع لجميع مناطق المملكة'
          : 'OLAS — Move Like Nature · Fast Delivery Across Saudi Arabia'}
      </div>

      <div className="site-header__ad">
        <PageAdvertisements />
      </div>

      <div className="site-header__bullet lg:hidden">
        <salla-bullet-delivery-tag data-testid="store-header-bullet-delivery-mobile" />
      </div>
      {isDefaultLayout ? (
        <HeaderTopnav />
      ) : (
        <div className="site-header__bullet site-header__bullet--desktop hidden lg:block">
          <div className="container">
            <salla-bullet-delivery-tag data-testid="store-header-bullet-delivery-desktop" />
          </div>
        </div>
      )}

      {isDefaultLayout && (
        <div ref={stickySentinelRef} className="site-header__sticky-sentinel" aria-hidden="true" />
      )}

      <div className="site-header__bar-outer">
        <div
          className={`site-header__bar bg-[#F2F1EE]/95 backdrop-blur-md border-b border-[#B7ADA1]/40 transition-shadow${
            scrolled ? ' is-scrolled shadow-sm' : ''
          }`}
        >
          <div className="container site-header__bar-inner">
            <div className="site-header__nav-toggle">
              {navHasContent && (
                <button
                  type="button"
                  className="header-action text-[#0E0E10] hover:text-[#87ADA1] transition-colors"
                  aria-label={t('blocks.header.main_menu', 'Menu')}
                  aria-expanded={navOpen}
                  onClick={() => setNavOpen(true)}
                >
                  <span className="site-header__burger" aria-hidden="true">
                    <span className="bg-[#0E0E10]" />
                    <span className="bg-[#0E0E10]" />
                    <span className="bg-[#0E0E10]" />
                  </span>
                </button>
              )}
            </div>

            <a className="site-header__brand text-[#0E0E10] hover:text-[#0E0E10]" href={store?.url || '/'}>
              {store?.logo ? (
                <Image src={store.logo} alt={store?.name || 'OLAS'} priority width={140} height={48} />
              ) : (
                <span className="font-serif text-2xl sm:text-3xl tracking-[0.28em] font-normal text-[#0E0E10]">
                  OLAS
                </span>
              )}
              <BrandName className="sr-only">{store?.name || 'OLAS'}</BrandName>
            </a>

            {isDefaultLayout && (
              <nav
                className="site-header__mainmenu text-[#0E0E10]"
                aria-label={t('blocks.header.main_menu', 'Menu')}
              >
                <HeaderMainMenu />
              </nav>
            )}

            <div className="site-header__actions flex items-center gap-2 sm:gap-3 text-[#0E0E10]">
              {/* Bilingual AR / EN Switcher */}
              <button
                type="button"
                onClick={openLocalization}
                aria-label="Switch Language"
                className="header-action px-2 text-[11px] uppercase tracking-[0.18em] font-medium text-[#0E0E10] hover:text-[#87ADA1] transition-colors"
              >
                <span className={isAr ? 'font-bold underline underline-offset-4' : 'text-[#7A736D]'}>
                  AR
                </span>
                <span className="mx-1 text-[#B7ADA1]">/</span>
                <span className={!isAr ? 'font-bold underline underline-offset-4' : 'text-[#7A736D]'}>
                  EN
                </span>
              </button>

              <SallaUserMenu avatarOnly showHeader relativeDropdown className="header-action" />
              {store?.scope && (
                <ScopeButton label={store.scope.name || t('blocks.header.branches', 'Branches')} />
              )}
              <SallaCartSummary className="header-action">
                <ShoppingBagIcon slot="icon" aria-hidden="true" />
              </SallaCartSummary>
              <SearchButton label={searchLabel} />
            </div>
          </div>
        </div>
      </div>

      {showIntro && <HeaderIntro isHomePage={isHomePage} />}

      <HeaderNav open={navOpen} onClose={() => setNavOpen(false)} />

      <SallaSearch suppressHydrationWarning />

      <HookSlot name="header:end" />
    </header>
  );
}