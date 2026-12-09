import React, { memo } from 'react';
import Card from '../common/Card';
import CalorieBadge from '../common/CalorieBadge';
import { TipCallout } from '../common/InfoCallout';
import FoodTag from './FoodTag';

const MealItemCard = memo(function MealItemCard({
  meal,
  index = 0,
  calorieScale = 1,
  excludedKeywords = [],
}) {
  const adjustedCalories = Math.round(meal.calories * calorieScale);
  const mealKeyPrefix = meal.id || meal.time;

  const headerLeft = (
    <div className="meal-time">
      <div className="meal-time-icon">{meal.icon}</div>
      <span>{meal.time}</span>
    </div>
  );

  const headerRight = <CalorieBadge calories={adjustedCalories} variant="inline" />;

  return (
    <Card
      as="article"
      variant="item"
      className="stagger-meal"
      style={{ animationDelay: `${140 + index * 90}ms` }}
      headerLeft={headerLeft}
      headerRight={headerRight}
    >
      <div className="meal-foods">
        {meal.items.map((food, idx) => {
          const isExcluded = excludedKeywords.some((keyword) => food.includes(keyword));
          return (
            <FoodTag
              key={`${mealKeyPrefix}-food-${idx}`}
              label={food}
              excluded={isExcluded}
            />
          );
        })}
      </div>

      {meal.tip && <TipCallout>{meal.tip}</TipCallout>}
    </Card>
  );
});

export default MealItemCard;
