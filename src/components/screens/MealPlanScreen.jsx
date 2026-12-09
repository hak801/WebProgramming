import React, { memo, useCallback, useMemo, useState } from 'react';
import {
  ALLERGY_OPTIONS,
  COMMON_WARNINGS,
  MACRO_CONFIG,
  TOTAL_STEPS,
} from '../../data/mealPlansData';
import Card from '../common/Card';
import CalorieBadge from '../common/CalorieBadge';
import NavButton from '../common/NavButton';
import StepIndicator from '../common/StepIndicator';
import { TipCallout, WarningCallout } from '../common/InfoCallout';
import MacroRingGauge from '../meal/MacroRingGauge';
import NutrientProgressBar from '../meal/NutrientProgressBar';
import MealItemCard from '../meal/MealItemCard';
import MealCustomizerForm from '../meal/MealCustomizerForm';

const DEFAULT_APPLIED_PROFILE = {
  memberName: '',
  calorieScale: 1,
  memo: '',
  bmiSummary: '',
  attachmentName: '',
  attachmentUrl: '',
};

const MealPlanScreen = memo(function MealPlanScreen({
  plan,
  totalSteps = TOTAL_STEPS,
  macroConfig = MACRO_CONFIG,
  warnings = COMMON_WARNINGS,
  isTransitioning = false,
  onBack,
  onReset,
  onNotify,
}) {
  const [excludedAllergies, setExcludedAllergies] = useState([]);
  const [appliedProfile, setAppliedProfile] = useState(DEFAULT_APPLIED_PROFILE);

  // 12장 단일 진실 공급원(Single Source of Truth) + 7.4 useMemo: 끼니별 칼로리 합산으로 기준 총 칼로리 도출
  const baseCalories = useMemo(() => {
    if (!plan) return 0;
    return plan.meals.reduce((sum, meal) => sum + meal.calories, 0);
  }, [plan]);

  const excludedKeywords = useMemo(() => {
    return ALLERGY_OPTIONS.filter((opt) => excludedAllergies.includes(opt.id)).flatMap(
      (opt) => opt.keywords
    );
  }, [excludedAllergies]);

  const handleToggleAllergy = useCallback((allergyId, checked) => {
    setExcludedAllergies((prev) => {
      if (checked) {
        return prev.includes(allergyId) ? prev : [...prev, allergyId];
      }
      return prev.filter((id) => id !== allergyId);
    });
  }, []);

  const handleResetProfile = useCallback(() => {
    setExcludedAllergies([]);
    setAppliedProfile(DEFAULT_APPLIED_PROFILE);
  }, []);

  if (!plan) return null;

  const adjustedTotalCalories = Math.round(baseCalories * appliedProfile.calorieScale);
  const hasSavedNoteOrImage = Boolean(
    appliedProfile.memo || appliedProfile.attachmentUrl
  );
  const isCustomized =
    appliedProfile.calorieScale !== 1 ||
    Boolean(appliedProfile.memberName) ||
    hasSavedNoteOrImage;

  return (
    <section className="meal-screen-wrap">
      <div className="nav-btn-group">
        <NavButton onClick={onBack} disabled={isTransitioning}>
          이전 단계
        </NavButton>
        <NavButton
          icon="🏠"
          variant="neutral"
          onClick={onReset}
          disabled={isTransitioning}
        >
          처음으로
        </NavButton>
      </div>

      <StepIndicator totalSteps={totalSteps} currentStep={totalSteps} />

      <Card variant="panel">
        <div className="meal-plan-header">
          {appliedProfile.memberName && (
            <div className="custom-owner-chip">
              🎯 {appliedProfile.memberName} 님의 맞춤 플랜
              {appliedProfile.bmiSummary ? ` · ${appliedProfile.bmiSummary}` : ''}
            </div>
          )}
          <h1>{plan.title}</h1>
          <p>{plan.description}</p>
          <CalorieBadge
            variant="hero"
            label="하루 총 칼로리:"
            calories={adjustedTotalCalories}
            note={
              appliedProfile.calorieScale !== 1
                ? `(기본 ${baseCalories.toLocaleString()}kcal 대비 ${Math.round(
                    appliedProfile.calorieScale * 100
                  )}%)`
                : null
            }
          />
        </div>

        <div className="macro-rings">
          {macroConfig.map((macro) => (
            <MacroRingGauge
              key={macro.key}
              label={macro.label}
              percentage={plan.macros[macro.key]}
              color={macro.ringColor}
            />
          ))}
        </div>

        <div>
          {macroConfig.map((macro) => (
            <NutrientProgressBar
              key={macro.key}
              label={macro.label}
              percentage={plan.macros[macro.key]}
              gradient={macro.gradient}
            />
          ))}
        </div>

        <MealCustomizerForm
          baseCalories={baseCalories}
          excludedAllergies={excludedAllergies}
          onToggleAllergy={handleToggleAllergy}
          onApplyProfile={setAppliedProfile}
          onResetProfile={handleResetProfile}
          onNotify={onNotify}
        />

        {hasSavedNoteOrImage && (
          <TipCallout icon="📝" title="나의 식단 실천 메모 & 기록">
            {appliedProfile.memo && <p>{appliedProfile.memo}</p>}
            {appliedProfile.attachmentUrl && (
              <figure className="attached-photo-preview">
                <img
                  src={appliedProfile.attachmentUrl}
                  alt={appliedProfile.attachmentName || '첨부된 식단 참고 이미지'}
                />
                <figcaption>📎 {appliedProfile.attachmentName}</figcaption>
              </figure>
            )}
          </TipCallout>
        )}

        <div className="meal-items-wrap">
          {plan.meals.map((meal, index) => (
            <MealItemCard
              key={meal.id || meal.time}
              meal={meal}
              index={index}
              calorieScale={appliedProfile.calorieScale}
              excludedKeywords={excludedKeywords}
            />
          ))}
        </div>

        <WarningCallout title="주의사항" items={warnings}>
          {isCustomized && (
            <p className="warning-footnote">
              * 현재 입력하신 체형·활동량 배율({Math.round(appliedProfile.calorieScale * 100)}%)이
              끼니별 권장 칼로리에 반영되어 있습니다.
            </p>
          )}
        </WarningCallout>
      </Card>
    </section>
  );
});

export default MealPlanScreen;
