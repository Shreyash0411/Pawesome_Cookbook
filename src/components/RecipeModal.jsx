import React, { useEffect, useState } from 'react';
import {
  X,
  Check,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Printer,
  FileText,
  Sparkles,
  Plus,
  Minus,
  AlertCircle,
  ThermometerSnowflake,
  Flame,
} from 'lucide-react';
import FoodArt from './FoodArt';
import {
  ADD_ONS,
  CATEGORIES,
  formatScaledQty,
  getIngredientCount,
} from '../data/menuData';

const BATCH_OPTIONS = [1, 2, 3, 5];

export default function RecipeModal({
  item,
  isDark = false,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  checkedMap,
  onToggleCheck,
  onResetChecks,
}) {
  const [multiplier, setMultiplier] = useState(1);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [showRawSop, setShowRawSop] = useState(false);

  // Reset per-view controls when opening a different item
  useEffect(() => {
    setMultiplier(1);
    setSelectedAddOns([]);
    setShowRawSop(false);
  }, [item?.id]);

  // Keyboard shortcuts: Escape, Left/Right arrows
  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      else if (e.key === 'ArrowRight' && hasNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!item) return null;

  const category = CATEGORIES.find((c) => c.id === item.category) || CATEGORIES[0];
  const accentColor = isDark ? category.darkAccent || category.accent : category.accent;
  const bannerBg = isDark ? category.darkTint || category.tint : category.tint;
  const artBg = isDark ? category.darkBg || category.bg : category.bg;
  const totalIngredients = getIngredientCount(item);
  const checkedCount = Object.values(checkedMap).filter(Boolean).length;
  const progressPct = totalIngredients > 0 ? Math.round((checkedCount / totalIngredients) * 100) : 0;

  const addOnsPrice = selectedAddOns.reduce((sum, id) => {
    const found = ADD_ONS.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const totalUnitPrice = item.price !== null ? item.price + addOnsPrice : null;

  const toggleAddOn = (id) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5 bg-[#231A15]/45 dark:bg-black/65 backdrop-blur-[3px] animate-fade-in print-only-modal"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
    >
      <div
        className="relative w-full sm:max-w-2xl max-h-[92vh] bg-[#FFFDFB] dark:bg-[#211A16] sm:rounded-3xl rounded-t-3xl shadow-2xl border border-[#E7DDD1] dark:border-[#382C25] flex flex-col overflow-hidden animate-modal-in print-only-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Colored Banner */}
        <div
          className="relative px-6 pt-6 pb-5 sm:px-8 sm:pt-7 sm:pb-6 flex flex-col sm:flex-row sm:items-center gap-5 border-b border-[#EFE6DA] dark:border-[#352A23]"
          style={{ backgroundColor: bannerBg }}
        >
          {/* Floating action buttons */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              title="Print SOP card"
              className="p-2 rounded-full bg-white/80 dark:bg-[#1B1410]/80 hover:bg-white dark:hover:bg-[#1B1410] text-[#5E4D42] dark:text-[#D5C5B6] border border-[#E6DACB] dark:border-[#43352C] transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close recipe"
              className="p-2 rounded-full bg-white/80 dark:bg-[#1B1410]/80 hover:bg-white dark:hover:bg-[#1B1410] text-[#231A15] dark:text-[#F5EDE3] border border-[#E6DACB] dark:border-[#43352C] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Food illustration tile */}
          <div
            className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl flex items-center justify-center shadow-sm border border-white/80 dark:border-white/10"
            style={{ backgroundColor: artBg }}
          >
            <FoodArt art={item.art} className="w-22 h-22 sm:w-26 sm:h-26 drop-shadow-sm" />
          </div>

          {/* Title & meta */}
          <div className="flex-1 pr-14 sm:pr-16">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider text-white"
                style={{ backgroundColor: accentColor }}
              >
                {category.label}
              </span>
              {item.temp && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/85 dark:bg-[#1B1410]/75 text-[#5E4D42] dark:text-[#D9C9B9] border border-[#E5D8C9] dark:border-[#43352C]">
                  {item.temp.includes('Iced') || item.temp === 'Blended' ? (
                    <ThermometerSnowflake className="w-3 h-3 text-[#3A6B7C] dark:text-[#74B1C5]" />
                  ) : (
                    <Flame className="w-3 h-3 text-[#A6562E] dark:text-[#E38E5F]" />
                  )}
                  {item.temp}
                </span>
              )}
            </div>

            <h2
              id="recipe-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#231A15] dark:text-[#F5EDE3] leading-tight"
            >
              {item.name}
              {item.subtitle && (
                <span className="ml-2 text-lg font-normal text-[#7A685B] dark:text-[#B4A395]">
                  ({item.subtitle})
                </span>
              )}
            </h2>

            <div className="mt-2.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              {totalUnitPrice !== null ? (
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl font-bold text-[#231A15] dark:text-[#F5EDE3]">
                    ₹{totalUnitPrice}
                  </span>
                  {selectedAddOns.length > 0 && (
                    <span className="text-xs text-[#7A685B] dark:text-[#B4A395]">
                      (base ₹{item.price} + add-ons ₹{addOnsPrice})
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-sm font-medium text-[#9E6B24] dark:text-[#E0B066]">
                  Price not listed yet
                </span>
              )}
              {totalIngredients > 0 && (
                <span className="text-xs text-[#7A685B] dark:text-[#B4A395]">
                  {totalIngredients} {totalIngredients === 1 ? 'ingredient' : 'ingredients'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 sm:px-8 sm:py-6 space-y-6">
          {item.pendingNote ? (
            <div className="rounded-2xl bg-[#FCF5EA] dark:bg-[#2E2417] border border-[#EEDBBF] dark:border-[#4F3D24] p-5 flex items-start gap-3.5">
              <AlertCircle className="w-5 h-5 text-[#9E6B24] dark:text-[#E0B066] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-[#4E3614] dark:text-[#F2CE91] text-sm">
                  SOP Details Pending
                </h3>
                <p className="text-sm text-[#785C34] dark:text-[#CFB68A] mt-1 leading-relaxed">
                  {item.pendingNote}
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Controls bar: Batch multiplier + Progress / Reset */}
              <div className="flex flex-wrap items-center justify-between gap-3 no-print">
                <div className="flex items-center gap-1.5 bg-[#F6EFE6] dark:bg-[#19130F] p-1 rounded-xl border border-[#E8DDD0] dark:border-[#362B24]">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A685B] dark:text-[#A59485] pl-2 pr-1">
                    Batch
                  </span>
                  {BATCH_OPTIONS.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setMultiplier(num)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        multiplier === num
                          ? 'bg-white dark:bg-[#2F251F] text-[#231A15] dark:text-[#F5EDE3] shadow-sm'
                          : 'text-[#6F5E52] dark:text-[#A59485] hover:text-[#231A15] dark:hover:text-[#F5EDE3]'
                      }`}
                    >
                      {num}×
                    </button>
                  ))}
                  <div className="flex items-center border-l border-[#E0D4C5] dark:border-[#3A2E26] pl-1 ml-0.5">
                    <button
                      type="button"
                      onClick={() => setMultiplier((m) => Math.max(1, m - 1))}
                      disabled={multiplier <= 1}
                      aria-label="Decrease batch"
                      className="p-1 text-[#6F5E52] dark:text-[#A59485] hover:text-[#231A15] dark:hover:text-[#F5EDE3] disabled:opacity-35 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold text-[#231A15] dark:text-[#F5EDE3] min-w-[20px] text-center">
                      {multiplier}
                    </span>
                    <button
                      type="button"
                      onClick={() => setMultiplier((m) => Math.min(20, m + 1))}
                      aria-label="Increase batch"
                      className="p-1 text-[#6F5E52] dark:text-[#A59485] hover:text-[#231A15] dark:hover:text-[#F5EDE3] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {checkedCount > 0 && (
                  <button
                    type="button"
                    onClick={onResetChecks}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A685B] dark:text-[#B4A395] hover:text-[#231A15] dark:hover:text-[#F5EDE3] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset ({checkedCount}/{totalIngredients})
                  </button>
                )}
              </div>

              {/* Subtle prep progress bar */}
              {totalIngredients > 0 && (
                <div className="no-print">
                  <div className="flex items-center justify-between text-[11px] font-medium text-[#7A685B] dark:text-[#A59485] mb-1.5">
                    <span>Tap ingredients to check off while prepping</span>
                    <span>
                      {checkedCount}/{totalIngredients} ready
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#F1E9DE] dark:bg-[#312620] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${progressPct}%`,
                        backgroundColor: accentColor,
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Sections of ingredients */}
              <div className="space-y-5">
                {item.sections.map((section, sIdx) => (
                  <div key={section.title}>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A685B] dark:text-[#B4A395] mb-2.5 flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: accentColor }}
                      />
                      {section.title}
                    </h3>

                    <ul className="divide-y divide-[#F0E8DE] dark:divide-[#2F251F] rounded-2xl border border-[#EAE0D3] dark:border-[#362B24] bg-white dark:bg-[#19130F] overflow-hidden">
                      {section.items.map((ing, iIdx) => {
                        const key = `${sIdx}-${iIdx}`;
                        const isChecked = !!checkedMap[key];
                        const qtyLabel = formatScaledQty(ing, multiplier);
                        const isScaled = ing.qty !== undefined && ing.qty !== null && multiplier > 1;

                        return (
                          <li key={key}>
                            <button
                              type="button"
                              onClick={() => onToggleCheck(key)}
                              className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                                isChecked
                                  ? 'bg-[#F8F4EE] dark:bg-[#221B16]'
                                  : 'hover:bg-[#FCF9F4] dark:hover:bg-[#231B16]'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span
                                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                                    isChecked
                                      ? 'border-transparent text-white'
                                      : 'border-[#D1C4B5] dark:border-[#4B3D33] bg-white dark:bg-[#241C17]'
                                  }`}
                                  style={
                                    isChecked
                                      ? { backgroundColor: accentColor }
                                      : undefined
                                  }
                                >
                                  {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.8]" />}
                                </span>
                                <div className="min-w-0">
                                  <span
                                    className={`text-sm font-medium transition-colors ${
                                      isChecked
                                        ? 'line-through text-[#9A8A7D] dark:text-[#6E5F54]'
                                        : 'text-[#231A15] dark:text-[#F2E9DE]'
                                    }`}
                                  >
                                    {ing.name}
                                  </span>
                                  {ing.note && (
                                    <span className="ml-2 text-xs text-[#8C7B6E] dark:text-[#99887A]">
                                      · {ing.note}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <span
                                className={`shrink-0 text-sm font-semibold tabular-nums px-2.5 py-0.5 rounded-lg transition-colors ${
                                  isChecked
                                    ? 'text-[#9A8A7D] dark:text-[#6E5F54] bg-transparent'
                                    : isScaled
                                      ? 'text-[#231A15] dark:text-[#F8E2C8] bg-[#F7EBDD] dark:bg-[#3F2E21]'
                                      : 'text-[#4F3F35] dark:text-[#DECBB7] bg-[#F6F0E8] dark:bg-[#28201A]'
                                }`}
                              >
                                {qtyLabel}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Optional Add-Ons for beverages */}
          {item.supportsAddOns && !item.pendingNote && (
            <div className="pt-1 no-print">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A685B] dark:text-[#B4A395] mb-2.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#A6562E] dark:text-[#E38E5F]" />
                Optional Add-Ons
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {ADD_ONS.map((addon) => {
                  const active = selectedAddOns.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddOn(addon.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#231A15] dark:bg-[#D9A77B] text-white dark:text-[#1B1410] border-[#231A15] dark:border-[#D9A77B] shadow-sm'
                          : 'bg-white dark:bg-[#19130F] text-[#3F3128] dark:text-[#E5D7C8] border-[#E4D8CA] dark:border-[#3A2E26] hover:border-[#C7B4A0] dark:hover:border-[#5C493C]'
                      }`}
                    >
                      <span>{addon.name}</span>
                      <span
                        className={`text-xs font-semibold px-1.5 py-0.5 rounded-md ${
                          active
                            ? 'bg-white/20 dark:bg-[#1B1410]/15 text-white dark:text-[#1B1410]'
                            : 'bg-[#F5EDE3] dark:bg-[#2B221B] text-[#6F5E52] dark:text-[#C9B7A6]'
                        }`}
                      >
                        +₹{addon.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Collapsible original sheet text for 100% transparency */}
          {item.rawSop && (
            <div className="pt-2 border-t border-[#F0E8DE] dark:border-[#322720]">
              <button
                type="button"
                onClick={() => setShowRawSop((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A796B] dark:text-[#A59485] hover:text-[#231A15] dark:hover:text-[#F5EDE3] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                {showRawSop ? 'Hide original PDF note' : 'View original PDF note'}
              </button>
              {showRawSop && (
                <p className="mt-2 text-xs text-[#6E5E52] dark:text-[#C9B8A7] bg-[#F7F1E9] dark:bg-[#19130F] rounded-xl px-3.5 py-2.5 font-mono leading-relaxed border border-[#EAE0D3] dark:border-[#352A23]">
                  “{item.rawSop}”
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer navigation between dishes */}
        <div className="px-6 py-3.5 sm:px-8 bg-[#FAF6F0] dark:bg-[#1A1410] border-t border-[#EAE0D3] dark:border-[#352A23] flex items-center justify-between no-print">
          <button
            type="button"
            onClick={onPrev}
            disabled={!hasPrev}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-[#4F3F35] dark:text-[#D5C5B6] hover:bg-white dark:hover:bg-[#29201B] hover:shadow-xs disabled:opacity-35 disabled:hover:bg-transparent transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <span className="text-[11px] text-[#9A8A7D] dark:text-[#847366] hidden sm:inline">
            Use ← → keys to browse · Esc to close
          </span>

          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-[#4F3F35] dark:text-[#D5C5B6] hover:bg-white dark:hover:bg-[#29201B] hover:shadow-xs disabled:opacity-35 disabled:hover:bg-transparent transition-all cursor-pointer"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
