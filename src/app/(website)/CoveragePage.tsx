import worldMapSvg from '../../assets/world-map.svg';
import { PageLayout } from '../../components/layout/PageLayout';
import { PageHero } from '../../components/shared/PageHero';
import { ActionButton } from '../../components/ui/ActionButton';
import { SHIPPING_HUBS, TRADE_ROUTES } from '../../Mockdata';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import {
  setActiveHubId,
  setHubRegionFilter,
  setQuoteOpen,
} from '../../redux/slices/cargoSlice';
import type { HubLocation, HubRegion } from '../../types/cargo';

const REGION_TABS: HubRegion[] = [
  'All',
  'Americas',
  'Europe & Africa',
  'Middle East & Asia',
  'Oceania',
];

function buildCurvedRoutePath(from: HubLocation, to: HubLocation) {
  const x1 = (from.xPercent / 100) * 1078;
  const y1 = (from.yPercent / 100) * 595;
  const x2 = (to.xPercent / 100) * 1078;
  const y2 = (to.yPercent / 100) * 595;

  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const distance = Math.hypot(x2 - x1, y2 - y1);
  const arcLift = Math.min(Math.max(distance * 0.18, 16), 72);

  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${(my - arcLift).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export function CoveragePage() {
  const dispatch = useAppDispatch();
  const { activeHubId, hubRegionFilter } = useAppSelector(
    (state) => state.cargo,
  );

  const activeHub =
    SHIPPING_HUBS.find((hub) => hub.id === activeHubId) ?? SHIPPING_HUBS[3];
  const connectedHubIds = new Set(
    TRADE_ROUTES.flatMap(([fromId, toId]) =>
      fromId === activeHub.id ? [toId] : toId === activeHub.id ? [fromId] : [],
    ),
  );

  const visibleHubs =
    hubRegionFilter === 'All'
      ? SHIPPING_HUBS
      : SHIPPING_HUBS.filter((hub) => hub.region === hubRegionFilter);

  return (
    <PageLayout>
      <PageHero
        badge="GLOBAL LOGISTICS"
        title={
          <>
            Worldwide Shipping
            <br />
            Coverage
          </>
        }
        description="Select a port hub on the map or table below to inspect active ocean lanes, air transfer corridors, and local delivery windows."
        action={
          <ActionButton
            label="Check Route Price"
            onClick={() => dispatch(setQuoteOpen(true))}
          />
        }
      />

      {/* Clean Interactive Map Stage */}
      <section className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[64px] lg:py-[80px]">
        <div className="relative w-full max-w-[1000px] aspect-[1078/595] mx-auto">
          <img
            src={worldMapSvg}
            alt="World map showing Nexport shipping hubs"
            className="w-full h-full object-contain select-none pointer-events-none"
          />

          <svg
            viewBox="0 0 1078 595"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-[1]"
          >
            {TRADE_ROUTES.map(([fromId, toId]) => {
              const fromHub = SHIPPING_HUBS.find((h) => h.id === fromId);
              const toHub = SHIPPING_HUBS.find((h) => h.id === toId);
              if (!fromHub || !toHub) return null;

              const pathD = buildCurvedRoutePath(fromHub, toHub);
              const isConnectedRoute =
                fromId === activeHub.id || toId === activeHub.id;

              return (
                <g key={`${fromId}-${toId}`}>
                  <path
                    d={pathD}
                    stroke={
                      isConnectedRoute
                        ? 'rgba(242, 92, 5, 0.25)'
                        : 'rgba(20, 20, 20, 0.14)'
                    }
                    strokeWidth={isConnectedRoute ? 2.2 : 1.25}
                    strokeDasharray={isConnectedRoute ? undefined : '3 5'}
                    strokeLinecap="round"
                    className="transition-all duration-300"
                  />
                  {isConnectedRoute && (
                    <path
                      d={pathD}
                      stroke="#F25C05"
                      strokeWidth={2}
                      strokeDasharray="6 6"
                      strokeLinecap="round"
                      className="animate-route-flow"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {SHIPPING_HUBS.map((hub) => {
            const isActive = hub.id === activeHub.id;
            const isConnected = connectedHubIds.has(hub.id);
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => dispatch(setActiveHubId(hub.id))}
                onMouseEnter={() => dispatch(setActiveHubId(hub.id))}
                aria-label={`${hub.city} - ${hub.hubName}`}
                style={{ left: `${hub.xPercent}%`, top: `${hub.yPercent}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none z-10"
              >
                {isConnected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -m-1.5 rounded-full bg-[#F25C05]/20 pointer-events-none"
                  />
                )}
                <span
                  className={`relative flex items-center justify-center rounded-full transition-transform duration-200 ${
                    isActive
                      ? 'size-[22px] sm:size-[26px] bg-[#141414] scale-115 shadow-md'
                      : 'size-[16px] sm:size-[20px] bg-[#141414] group-hover:scale-115'
                  }`}
                >
                  <span
                    className={`rounded-full bg-white flex items-center justify-center ${
                      isActive
                        ? 'size-[14px] sm:size-[16px]'
                        : 'size-[10px] sm:size-[12px]'
                    }`}
                  >
                    <span
                      className={`rounded-full bg-[#F25C05] ${
                        isActive
                          ? 'size-[8px] sm:size-[9px]'
                          : 'size-[5px] sm:size-[6px]'
                      }`}
                    />
                  </span>
                </span>
              </button>
            );
          })}

          <div
            style={{
              left: `${Math.min(Math.max(activeHub.xPercent, 18), 82)}%`,
              top: `${Math.max(activeHub.yPercent - 5, 16)}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-full z-20 pointer-events-none transition-all duration-200"
          >
            <div className="bg-[#F25C05] text-white rounded-[12px] p-2.5 sm:p-3 shadow-xl flex items-center gap-3 w-[220px] sm:w-[255px]">
              <img
                src={activeHub.image}
                alt={activeHub.city}
                className="size-[46px] sm:size-[54px] rounded-[8px] object-cover shrink-0 border border-white/25"
              />
              <div className="min-w-0">
                <p className="font-semibold text-[14px] leading-tight text-white truncate">
                  {activeHub.city}
                </p>
                <p className="text-[12px] leading-snug text-white/90 truncate">
                  {activeHub.hubName}
                </p>
                <p className="text-[11px] leading-snug text-white/75 truncate mt-0.5">
                  {activeHub.detail}
                </p>
              </div>
            </div>
            <div className="w-3 h-3 bg-[#F25C05] rotate-45 mx-auto -mt-1.5 shadow-sm" />
          </div>
        </div>
      </section>

      {/* Clean Port Directory Table */}
      <section className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 pb-[72px] lg:pb-[96px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#141414]/10 mb-4">
          <div className="flex flex-wrap gap-6">
            {REGION_TABS.map((region) => {
              const isSelected = hubRegionFilter === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => dispatch(setHubRegionFilter(region))}
                  className={`pb-3.5 text-[15px] font-medium border-b-2 -mb-px transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#F25C05] text-[#141414] font-semibold'
                      : 'border-transparent text-[#6F6F6F] hover:text-[#141414]'
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[#141414]/10 border-b border-[#141414]/10">
          {visibleHubs.map((hub) => {
            const isActive = hub.id === activeHub.id;
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => dispatch(setActiveHubId(hub.id))}
                className={`w-full text-left py-5 px-4 -mx-4 rounded-[12px] grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-center transition-colors cursor-pointer ${
                  isActive ? 'bg-[#FFF4EC]/80' : 'hover:bg-[#F5F5F5]/70'
                }`}
              >
                <span className="sm:col-span-3 font-display text-[20px] leading-[26px] text-[#141414] flex items-center gap-2.5">
                  <span
                    className={`size-2.5 rounded-full shrink-0 ${
                      isActive ? 'bg-[#F25C05]' : 'bg-[#141414]/25'
                    }`}
                  />
                  {hub.city}
                </span>
                <span className="sm:col-span-3 text-[15px] font-medium text-[#141414]">
                  {hub.hubName}
                </span>
                <span className="sm:col-span-3 text-[14.5px] text-[#454545]">
                  {hub.detail}
                </span>
                <span className="sm:col-span-3 text-[14px] font-medium text-[#F25C05] sm:text-right">
                  {hub.transitWindow}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </PageLayout>
  );
}
