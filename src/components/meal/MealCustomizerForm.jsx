import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ACTIVITY_LEVEL_OPTIONS,
  ALLERGY_OPTIONS,
} from '../../data/mealPlansData';
import Card from '../common/Card';
import CalorieBadge from '../common/CalorieBadge';
import FormField from '../common/FormField';
import CheckboxChipGroup from '../common/CheckboxChipGroup';

const INITIAL_FORM_STATE = {
  memberName: '',
  heightCm: '170',
  weightKg: '65',
  activityLevel: 'normal',
  memo: '',
};

function calculateMetrics(heightCm, weightKg, activityLevel) {
  const h = Number(heightCm);
  const w = Number(weightKg);
  const activity =
    ACTIVITY_LEVEL_OPTIONS.find((opt) => opt.value === activityLevel) ||
    ACTIVITY_LEVEL_OPTIONS[1];

  if (!h || !w || h < 120 || h > 230 || w < 30 || w > 200) {
    return { valid: false, bmi: null, scale: activity.factor, statusLabel: '' };
  }

  const heightM = h / 100;
  const bmi = w / (heightM * heightM);
  const standardWeight = heightM * heightM * 22;
  const weightRatio = Math.min(Math.max(w / standardWeight, 0.82), 1.22);
  const scale = Number((weightRatio * activity.factor).toFixed(2));

  let statusLabel = '표준 범위';
  if (bmi < 18.5) statusLabel = '저체중 범위';
  else if (bmi >= 25) statusLabel = '과체중·관리 범위';
  else if (bmi >= 23) statusLabel = '주의 범위';

  return {
    valid: true,
    bmi: bmi.toFixed(1),
    scale,
    statusLabel,
  };
}

export default function MealCustomizerForm({
  baseCalories,
  excludedAllergies,
  onToggleAllergy,
  onApplyProfile,
  onResetProfile,
  onNotify,
}) {
  const [isOpen, setIsOpen] = useState(true);
  const [formValues, setFormValues] = useState(INITIAL_FORM_STATE);
  const [attachedImage, setAttachedImage] = useState(null);

  const nameInputRef = useRef(null);
  const heightInputRef = useRef(null);
  const weightInputRef = useRef(null);
  const fileInputRef = useRef(null);
  const createdUrlsRef = useRef([]);

  useEffect(() => {
    return () => {
      createdUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      createdUrlsRef.current = [];
    };
  }, []);

  const metrics = useMemo(
    () =>
      calculateMetrics(
        formValues.heightCm,
        formValues.weightKg,
        formValues.activityLevel
      ),
    [formValues.activityLevel, formValues.heightCm, formValues.weightKg]
  );

  const previewCalories = Math.round(baseCalories * (metrics.valid ? metrics.scale : 1));

  const handleFieldChange = useCallback((event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  // 11.5 File input 태그: 비제어 파일 입력에서 선택된 이미지 메타데이터 및 미리보기 URL 생성
  const handleFileChange = useCallback((event) => {
    const file = event.target.files?.[0];
    if (!file) {
      setAttachedImage(null);
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    createdUrlsRef.current.push(previewUrl);
    setAttachedImage({
      name: file.name,
      previewUrl,
    });
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();

    const h = Number(formValues.heightCm);
    const w = Number(formValues.weightKg);

    if (!h || h < 120 || h > 230) {
      heightInputRef.current?.focus();
      if (onNotify) onNotify('⚠️ 신장은 120~230cm 사이로 입력해 주세요.');
      return;
    }

    if (!w || w < 30 || w > 200) {
      weightInputRef.current?.focus();
      if (onNotify) onNotify('⚠️ 체중은 30~200kg 사이로 입력해 주세요.');
      return;
    }

    onApplyProfile({
      memberName: formValues.memberName.trim(),
      calorieScale: metrics.scale,
      memo: formValues.memo.trim(),
      bmiSummary: `BMI ${metrics.bmi} (${metrics.statusLabel})`,
      attachmentName: attachedImage?.name || '',
      attachmentUrl: attachedImage?.previewUrl || '',
    });

    if (onNotify) {
      onNotify('✨ 맞춤 칼로리와 식단 설정이 반영되었어요!');
    }
  };

  const handleReset = () => {
    setFormValues(INITIAL_FORM_STATE);
    setAttachedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onResetProfile();
    nameInputRef.current?.focus();
    if (onNotify) {
      onNotify('🔄 맞춤 식단 설정을 기본값으로 초기화했어요.');
    }
  };

  // 9.2 엘리먼트 변수(Element Variable) 패턴을 활용한 실시간 판정 요약
  let verdictBanner;
  if (metrics.valid) {
    verdictBanner = (
      <div className="verdict-banner">
        <div className="verdict-text">
          <strong>실시간 체형·활동량 분석:</strong> BMI {metrics.bmi} ({metrics.statusLabel}) · 권장 섭취 배율{' '}
          <strong>{Math.round(metrics.scale * 100)}%</strong>
        </div>
        <CalorieBadge calories={previewCalories} label="예상" variant="inline" />
      </div>
    );
  } else {
    verdictBanner = (
      <div className="verdict-banner is-invalid">
        <span>신장(120~230cm)과 체중(30~200kg)을 입력하면 맞춤 권장 칼로리를 자동 계산합니다.</span>
      </div>
    );
  }

  const headerLeft = (
    <div className="customizer-title-wrap">
      <span className="customizer-icon" aria-hidden="true">
        ⚙️
      </span>
      <div>
        <h2 className="customizer-title">개인 맞춤 식단 시뮬레이터</h2>
        <p className="customizer-subtitle">
          체형·활동량·제외 식재료·사진·메모를 입력해 나만의 식단표로 조정하세요
        </p>
      </div>
    </div>
  );

  const headerRight = (
    <button
      type="button"
      className="customizer-toggle-btn"
      onClick={() => setIsOpen((prev) => !prev)}
      aria-expanded={isOpen}
    >
      {isOpen ? '접기 ▲' : '펼치기 ▼'}
    </button>
  );

  return (
    <Card
      as="section"
      variant="subtle"
      headerLeft={headerLeft}
      headerRight={headerRight}
    >
      {isOpen && (
        <form className="customizer-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <FormField
              id="member-name"
              name="memberName"
              label="이름 또는 목표 별칭"
              type="text"
              placeholder="예: 홍길동 · 4주 식단 관리"
              value={formValues.memberName}
              onChange={handleFieldChange}
              inputRef={nameInputRef}
            />

            <FormField
              as="select"
              id="activity-level"
              name="activityLevel"
              label="평소 활동량"
              value={formValues.activityLevel}
              onChange={handleFieldChange}
              options={ACTIVITY_LEVEL_OPTIONS}
            />

            <FormField
              id="height-cm"
              name="heightCm"
              label="신장"
              type="number"
              min="120"
              max="230"
              unit="cm"
              value={formValues.heightCm}
              onChange={handleFieldChange}
              inputRef={heightInputRef}
            />

            <FormField
              id="weight-kg"
              name="weightKg"
              label="현재 체중"
              type="number"
              min="30"
              max="200"
              unit="kg"
              value={formValues.weightKg}
              onChange={handleFieldChange}
              inputRef={weightInputRef}
            />
          </div>

          {verdictBanner}

          <CheckboxChipGroup
            label="알레르기 · 제외 식재료 필터 (선택 즉시 식단 태그에 표시)"
            options={ALLERGY_OPTIONS}
            selectedIds={excludedAllergies}
            onToggle={onToggleAllergy}
          />

          <div className="form-grid">
            <FormField
              as="textarea"
              id="meal-memo"
              name="memo"
              rows={2}
              label="개인 식단 실천 메모"
              placeholder="예: 아침 식사 전 미지근한 물 1컵 마시기, 저녁 7시 이후 금식"
              value={formValues.memo}
              onChange={handleFieldChange}
            />

            <FormField
              id="reference-photo"
              name="referencePhoto"
              label="식단 · 인바디 참고 이미지 첨부 (선택)"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              inputRef={fileInputRef}
              helperText={
                attachedImage
                  ? `선택된 파일: ${attachedImage.name}`
                  : '이미지 파일을 첨부하면 맞춤 메모 카드에 미리보기가 표시됩니다.'
              }
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              맞춤 칼로리 · 설정 적용하기
            </button>
            <button type="button" className="secondary-btn" onClick={handleReset}>
              기본값 초기화
            </button>
          </div>
        </form>
      )}
    </Card>
  );
}
