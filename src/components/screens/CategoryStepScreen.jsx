import React, { memo } from 'react';
import { TOTAL_STEPS } from '../../data/mealPlansData';
import NavButton from '../common/NavButton';
import PageHeader from '../common/PageHeader';
import StepIndicator from '../common/StepIndicator';
import CardGrid from '../common/CardGrid';
import SelectionCard from '../common/SelectionCard';

const CategoryStepScreen = memo(function CategoryStepScreen({
  config,
  totalSteps = TOTAL_STEPS,
  canGoBack,
  isTransitioning = false,
  onBack,
  onSelectOption,
}) {
  return (
    <section>
      {canGoBack && (
        <NavButton onClick={onBack} disabled={isTransitioning}>
          뒤로 가기
        </NavButton>
      )}

      <PageHeader
        badge={config.badge}
        title={config.title}
        highlight={config.highlight}
        subtitle={config.subtitle}
        compact={canGoBack}
      />

      <StepIndicator totalSteps={totalSteps} currentStep={config.step} />

      <CardGrid maxWidth={config.maxWidth}>
        {config.options.map((option, idx) => (
          <SelectionCard
            key={option.id}
            id={option.id}
            index={idx}
            icon={option.icon}
            colorVariant={option.colorVariant}
            title={option.title}
            description={option.description}
            option={option}
            onSelect={onSelectOption}
            disabled={isTransitioning}
          />
        ))}
      </CardGrid>
    </section>
  );
});

export default CategoryStepScreen;
