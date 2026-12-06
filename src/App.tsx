import { useState } from 'react';
import { AddEventModal } from './components/AddEventModal';
import { EventCard } from './components/EventCard';
import { FilterToolbar } from './components/FilterToolbar';
import { FocusOverlay } from './components/FocusOverlay';
import { HeroSpotlight } from './components/HeroSpotlight';
import { HorizonRadar } from './components/HorizonRadar';
import { TelemetryHeader } from './components/TelemetryHeader';
import { TimelineView } from './components/TimelineView';
import { useEvents } from './hooks/useEvents';
import { useNow } from './hooks/useNow';
import type { ViewMode } from './types/event';
import { calculateTimeRemaining, getUrgencyLevel } from './utils/time';

export function App() {
  const nowMs = useNow();
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const {
    allSortedEvents,
    filteredEvents,
    spotlightEvent,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    setSpotlightId,
    addCustomEvent,
    removeCustomEvent,
  } = useEvents(nowMs);

  const imminentCount = allSortedEvents.filter((event) => {
    const level = getUrgencyLevel(calculateTimeRemaining(event.targetIso, nowMs));
    return level === 'imminent' || level === 'live' || level === 'soon';
  }).length;

  return (
    <div className="app-shell">
      <TelemetryHeader
        nowMs={nowMs}
        imminentCount={imminentCount}
        totalCount={allSortedEvents.length}
        onOpenAddModal={() => setIsAddModalOpen(true)}
      />

      {spotlightEvent && (
        <HeroSpotlight
          event={spotlightEvent}
          nowMs={nowMs}
          onEnterFocus={() => setIsFocusMode(true)}
        />
      )}

      <HorizonRadar
        events={allSortedEvents}
        activeEventId={spotlightEvent?.id ?? ''}
        nowMs={nowMs}
        onSelectEvent={setSpotlightId}
      />

      <FilterToolbar
        allEvents={allSortedEvents}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        viewMode={viewMode}
        onCategoryChange={setSelectedCategory}
        onSearchChange={setSearchQuery}
        onViewModeChange={setViewMode}
      />

      <main>
        {filteredEvents.length === 0 ? (
          <div className="empty-state">
            <p style={{ margin: '0 0 12px' }}>未找到匹配的发布会或演唱会日程</p>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
            >
              重置筛选条件
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <section className="events-grid" aria-label="活动倒计时卡片列表">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                nowMs={nowMs}
                isSelected={event.id === spotlightEvent?.id}
                onSelect={setSpotlightId}
                onDeleteCustom={removeCustomEvent}
              />
            ))}
          </section>
        ) : (
          <TimelineView
            events={filteredEvents}
            nowMs={nowMs}
            onSelectEvent={setSpotlightId}
          />
        )}
      </main>

      <footer className="app-footer">
        <span>PULSE OBSERVATORY · 活动信息整理自各品牌官方公告、票务官网与公开技术路线图</span>
        <span>本地时区自动校准 · 支持 .ics 日历导入与离线自定义追踪</span>
      </footer>

      {isFocusMode && spotlightEvent && (
        <FocusOverlay
          event={spotlightEvent}
          nowMs={nowMs}
          onExit={() => setIsFocusMode(false)}
        />
      )}

      {isAddModalOpen && (
        <AddEventModal
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={addCustomEvent}
        />
      )}
    </div>
  );
}
