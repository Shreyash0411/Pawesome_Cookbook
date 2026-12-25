import React, { useMemo, useState } from 'react';
import {
  Search,
  X,
  ChefHat,
  Sparkles,
  CheckCircle2,
  Clock,
  Flame,
  ThermometerSnowflake,
  Lock,
} from 'lucide-react';
import FoodArt from './components/FoodArt';
import RecipeModal from './components/RecipeModal';
import PasswordGate from './components/PasswordGate';
import {
  ADD_ONS,
  CATEGORIES,
  MENU_ITEMS,
  getIngredientCount,
} from './data/menuData';

const AUTH_STORAGE_KEY = 'pawesome_cookbook_unlocked';

function isInitiallyUnlocked() {
  try {
    return (
      localStorage.getItem(AUTH_STORAGE_KEY) === '1' ||
      sessionStorage.getItem(AUTH_STORAGE_KEY) === '1'
    );
  } catch {
    return false;
  }
}

export default function App() {
  const [unlocked, setUnlocked] = useState(isInitiallyUnlocked);
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [checksByItem, setChecksByItem] = useState({});

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const catMatch = activeCategory === 'all' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const inName = item.name.toLowerCase().includes(q);
      const inSub = item.subtitle?.toLowerCase().includes(q);
      const inCat = CATEGORIES.find((c) => c.id === item.category)
        ?.label.toLowerCase()
        .includes(q);
      const inIngredients = item.sections.some((sec) =>
        sec.items.some((ing) => ing.name.toLowerCase().includes(q))
      );
      return inName || inSub || inCat || inIngredients;
    });
  }, [activeCategory, query]);

  const selectedIndex = filteredItems.findIndex((i) => i.id === selectedId);
  const selectedItem =
    selectedIndex >= 0
      ? filteredItems[selectedIndex]
      : MENU_ITEMS.find((i) => i.id === selectedId) || null;

  const categoryCounts = useMemo(() => {
    const map = { all: MENU_ITEMS.length };
    for (const item of MENU_ITEMS) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, []);

  // Group items by category when viewing "All" with no active search for visual rhythm
  const groupedSections = useMemo(() => {
    if (activeCategory !== 'all' || query.trim() !== '') return null;
    return CATEGORIES.filter((c) => c.id !== 'all')
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((item) => item.category === cat.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, query, filteredItems]);

  const handleToggleCheck = (itemId, key) => {
    setChecksByItem((prev) => ({
      ...prev,
      [itemId]: {
        ...(prev[itemId] || {}),
        [key]: !prev[itemId]?.[key],
      },
    }));
  };

  const handleResetChecks = (itemId) => {
    setChecksByItem((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  const handleUnlock = (remember) => {
    try {
      if (remember) {
        localStorage.setItem(AUTH_STORAGE_KEY, '1');
      } else {
        sessionStorage.setItem(AUTH_STORAGE_KEY, '1');
      }
    } catch {
      // Ignore storage errors (e.g., private browsing restrictions)
    }
    setUnlocked(true);
  };

  const handleLock = () => {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSelectedId(null);
    setUnlocked(false);
  };

  if (!unlocked) {
    return <PasswordGate onUnlock={handleUnlock} />;
  }

  const renderCard = (item, idx) => {
    const cat = CATEGORIES.find((c) => c.id === item.category) || CATEGORIES[0];
    const ingCount = getIngredientCount(item);
    const checkedCount = Object.values(checksByItem[item.id] || {}).filter(Boolean).length;
    const isComplete = ingCount > 0 && checkedCount === ingCount;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => setSelectedId(item.id)}
        style={{ animationDelay: `${Math.min(idx * 18, 120)}ms` }}
        className="group animate-card-in flex flex-col text-left bg-white rounded-2xl border border-[#EAE0D3] hover:border-[#D3C0AB] p-3 pb-4 shadow-[0_1px_2px_rgba(35,26,21,0.04)] hover:shadow-[0_10px_28px_-10px_rgba(35,26,21,0.14)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A6562E]"
      >
        {/* Artwork backdrop */}
        <div
          className="relative w-full aspect-square rounded-xl flex items-center justify-center overflow-hidden mb-3"
          style={{ backgroundColor: cat.bg }}
        >
          {/* Subtle top-left status pill */}
          {item.temp && (
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/85 text-[#5E4D42] backdrop-blur-xs shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              {item.temp.includes('Iced') || item.temp === 'Blended' ? (
                <ThermometerSnowflake className="w-2.5 h-2.5 text-[#3A6B7C]" />
              ) : (
                <Flame className="w-2.5 h-2.5 text-[#A6562E]" />
              )}
              {item.temp === 'Hot / Cold' ? 'Hot / Cold' : item.temp}
            </span>
          )}

          {/* Prep completion badge */}
          {isComplete && (
            <span
              className="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-6 h-6 rounded-full text-white shadow-sm"
              style={{ backgroundColor: cat.accent }}
              title="All ingredients checked"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
            </span>
          )}

          {/* Pending badge */}
          {item.pendingNote && (
            <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FFF6E5] text-[#9E6B24] border border-[#EEDBBF]">
              <Clock className="w-2.5 h-2.5" />
              TBD
            </span>
          )}

          <FoodArt
            art={item.art}
            className="w-[78%] h-[78%] transition-transform duration-300 ease-out group-hover:scale-108 drop-shadow-[0_6px_12px_rgba(35,26,21,0.08)]"
          />
        </div>

        {/* Name below the icon */}
        <div className="px-1 flex-1 flex flex-col">
          <h3 className="font-display text-[15px] sm:text-base font-semibold text-[#231A15] leading-snug group-hover:text-[#7D3E1C] transition-colors">
            {item.name}
          </h3>
          {item.subtitle && (
            <span className="text-[11px] font-medium text-[#8C7B6E] mt-0.5">
              {item.subtitle} version
            </span>
          )}

          <div className="mt-auto pt-2.5 flex items-center justify-between gap-2">
            {item.price !== null ? (
              <span className="text-sm font-bold text-[#231A15] tabular-nums">
                ₹{item.price}
              </span>
            ) : (
              <span className="text-xs font-medium text-[#9E6B24]">
                Pending
              </span>
            )}

            <span className="text-[11px] font-medium text-[#8C7B6E]">
              {ingCount > 0
                ? `${ingCount} ${ingCount === 1 ? 'item' : 'items'}`
                : 'No SOP yet'}
            </span>
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#231A15]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-[#FAF6F0]/90 backdrop-blur-md border-b border-[#EAE0D3]/90 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-3">
          {/* Brand row + search */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#231A15] text-[#FAF6F0] flex items-center justify-center shadow-sm">
                <ChefHat className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-display text-xl sm:text-2xl font-semibold tracking-tight leading-none">
                  CookBook
                </h1>
                <p className="text-xs text-[#7A685B] mt-1">
                  Chef SOP &amp; Menu Reference · {MENU_ITEMS.length} dishes
                </p>
              </div>
            </div>

            {/* Search bar + Lock button */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-72 md:w-80">
                <Search className="w-4 h-4 text-[#8C7B6E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search dish or ingredient…"
                  aria-label="Search dish or ingredient"
                  className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-white border border-[#E6DACB] focus:border-[#A6562E] focus:outline-none focus:ring-3 focus:ring-[#A6562E]/12 text-sm placeholder:text-[#A39386] transition-all shadow-[0_1px_2px_rgba(35,26,21,0.03)]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#8C7B6E] hover:bg-[#F3ECE2] hover:text-[#231A15] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={handleLock}
                title="Lock CookBook"
                aria-label="Lock CookBook"
                className="shrink-0 p-2.5 rounded-2xl bg-white border border-[#E6DACB] text-[#6F5E52] hover:border-[#CBB8A3] hover:text-[#231A15] transition-colors shadow-[0_1px_2px_rgba(35,26,21,0.03)] cursor-pointer"
              >
                <Lock className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Category filter pills */}
          <nav
            aria-label="Menu categories"
            className="mt-3.5 flex items-center gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible no-scrollbar pb-0.5"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all cursor-pointer border ${
                    active
                      ? 'text-white border-transparent shadow-sm'
                      : 'bg-white/90 text-[#5E4D42] border-[#E8DDD0] hover:border-[#CBB8A3] hover:text-[#231A15]'
                  }`}
                  style={active ? { backgroundColor: cat.accent } : undefined}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] tabular-nums px-1.5 py-0.5 leading-none rounded-full ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-[#F3ECE2] text-[#7A685B]'
                    }`}
                  >
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 no-print">
        {/* Quick Add-Ons Reference Strip */}
        <div className="mb-7 rounded-2xl bg-white/80 border border-[#EAE0D3] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5E4D42]">
            <Sparkles className="w-4 h-4 text-[#A6562E] shrink-0" />
            <span>Tap any dish card to view ingredients, quantities &amp; prep checklist.</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C7B6E]">
              Add-Ons:
            </span>
            {ADD_ONS.map((addon) => (
              <span
                key={addon.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F6EFE6] border border-[#E8DDD0] text-xs font-semibold text-[#3B2E26]"
              >
                {addon.name}
                <span className="text-[#A6562E]">+₹{addon.price}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Empty search state */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#EAE0D3]">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F5EDE3] flex items-center justify-center mb-4">
              <Search className="w-6 h-6 text-[#8C7B6E]" />
            </div>
            <h2 className="font-display text-xl font-semibold text-[#231A15]">
              No matching dishes found
            </h2>
            <p className="text-sm text-[#7A685B] mt-1.5">
              Try searching for another dish or ingredient, like “espresso”, “maple”, or “cheese”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('all');
              }}
              className="mt-5 px-4 py-2 rounded-xl bg-[#231A15] text-white text-sm font-semibold hover:bg-[#3A2C24] transition-colors cursor-pointer"
            >
              Show all items
            </button>
          </div>
        ) : groupedSections ? (
          /* Grouped sections view for "All Items" */
          <div className="space-y-10">
            {groupedSections.map(({ category, items }) => (
              <section key={category.id} aria-labelledby={`section-${category.id}`}>
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: category.accent }}
                  />
                  <h2
                    id={`section-${category.id}`}
                    className="font-display text-xl sm:text-2xl font-semibold text-[#231A15]"
                  >
                    {category.label}
                  </h2>
                  <span className="text-xs font-semibold text-[#8C7B6E] bg-[#EFE7DC] px-2 py-0.5 rounded-full">
                    {items.length}
                  </span>
                  <div className="flex-1 h-px bg-[#E8DDD0]" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
                  {items.map((item, idx) => renderCard(item, idx))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          /* Flat filtered grid */
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-[#7A685B]">
                Showing <strong className="text-[#231A15]">{filteredItems.length}</strong>{' '}
                {filteredItems.length === 1 ? 'item' : 'items'}
                {query.trim() && (
                  <>
                    {' '}
                    for “<strong className="text-[#231A15]">{query.trim()}</strong>”
                  </>
                )}
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
              {filteredItems.map((item, idx) => renderCard(item, idx))}
            </div>
          </div>
        )}
      </main>

      {/* Subtle footer */}
      <footer className="border-t border-[#EAE0D3] py-5 px-4 text-center text-xs text-[#8C7B6E] no-print">
        Data sourced directly from <span className="font-medium text-[#5E4D42]">SOP &amp; Price - Sheet1.pdf</span>
      </footer>

      {/* Recipe SOP Modal */}
      {selectedItem && (
        <RecipeModal
          item={selectedItem}
          onClose={() => setSelectedId(null)}
          onPrev={() => {
            if (selectedIndex > 0) setSelectedId(filteredItems[selectedIndex - 1].id);
          }}
          onNext={() => {
            if (selectedIndex >= 0 && selectedIndex < filteredItems.length - 1) {
              setSelectedId(filteredItems[selectedIndex + 1].id);
            }
          }}
          hasPrev={selectedIndex > 0}
          hasNext={selectedIndex >= 0 && selectedIndex < filteredItems.length - 1}
          checkedMap={checksByItem[selectedItem.id] || {}}
          onToggleCheck={(key) => handleToggleCheck(selectedItem.id, key)}
          onResetChecks={() => handleResetChecks(selectedItem.id)}
        />
      )}
    </div>
  );
}
