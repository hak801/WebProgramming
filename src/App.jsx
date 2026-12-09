import React, { useCallback } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { MEAL_PLANS, SCREEN_CONFIGS, TOTAL_STEPS } from './data/mealPlansData';
import { useToast } from './hooks/useToast';
import { useStepNavigation } from './hooks/useStepNavigation';
import BackgroundEffects from './components/common/BackgroundEffects';
import ThemeToggleButton from './components/common/ThemeToggleButton';
import Toast from './components/common/Toast';
import CategoryStepScreen from './components/screens/CategoryStepScreen';
import MealPlanScreen from './components/screens/MealPlanScreen';

function MealPlanContainer({ toast, showToast }) {
  const { theme } = useTheme();
  const {
    currentScreen,
    screenParams,
    canGoBack,
    isTransitioning,
    direction,
    animState,
    navigateTo,
    goBack,
    resetToHome,
  } = useStepNavigation('purpose');

  const selectedPlanKey = screenParams?.planKey ?? null;

  const handleSelectOption = useCallback(
    (option) => {
      if (option.nextScreen === 'meal' && option.planKey) {
        const targetPlan = MEAL_PLANS[option.planKey];
        navigateTo('meal', { planKey: option.planKey }, () => {
          if (targetPlan) {
            showToast(`${targetPlan.title} 식단이 준비됐어요! 🎉`);
          }
        });
      } else if (option.nextScreen) {
        navigateTo(option.nextScreen);
      }
    },
    [navigateTo, showToast]
  );

  const activeConfig = SCREEN_CONFIGS[currentScreen];
  const activePlan = selectedPlanKey ? MEAL_PLANS[selectedPlanKey] : null;

  const transitionClass =
    animState === 'exiting'
      ? direction === 'forward'
        ? 'screen-exit-left'
        : 'screen-exit-right'
      : direction === 'forward'
      ? 'screen-enter-right'
      : 'screen-enter-left';

  return (
    <div className={`theme-root ${theme}`}>
      <BackgroundEffects />
      <ThemeToggleButton />
      <Toast message={toast.message} visible={toast.visible} />

      <main id="app">
        <div className="container">
          <div
            className={`screen-transition ${transitionClass}`}
            key={`${currentScreen}-${selectedPlanKey || 'root'}`}
          >
            {currentScreen === 'meal' ? (
              <MealPlanScreen
                plan={activePlan}
                totalSteps={TOTAL_STEPS}
                isTransitioning={isTransitioning}
                onBack={goBack}
                onReset={resetToHome}
                onNotify={showToast}
              />
            ) : (
              activeConfig && (
                <CategoryStepScreen
                  config={activeConfig}
                  totalSteps={TOTAL_STEPS}
                  canGoBack={canGoBack}
                  isTransitioning={isTransitioning}
                  onBack={goBack}
                  onSelectOption={handleSelectOption}
                />
              )
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  const { toast, showToast } = useToast(3000);

  const handleThemeChange = useCallback(
    (nextTheme) => {
      showToast(
        nextTheme === 'dark'
          ? '🌙 다크 모드로 전환됐어요'
          : '☀️ 라이트 모드로 전환됐어요'
      );
    },
    [showToast]
  );

  return (
    <ThemeProvider onThemeChange={handleThemeChange}>
      <MealPlanContainer toast={toast} showToast={showToast} />
    </ThemeProvider>
  );
}
