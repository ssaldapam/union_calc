window.UNION_POTIONS = [
  {
    id: "achieve_200",
    name: "200레벨 달성의 비약 (뚱성비)",
    category: "달성 비약",
    minUse: 10,
    maxEffectLv: 200,
    capExpRefLv: 199,
    mode: "achieve_200",
    desc: "Lv.10~199 사용 시 Lv.200을 달성합니다. Lv.200 이상 사용 시 1~200 누적 필요 EXP 11,462,335,230을 지급합니다."
  },
  {
    id: "achieve_250",
    name: "250레벨 달성의 비약",
    category: "달성 비약",
    minUse: 200,
    maxEffectLv: 250,
    capExpRefLv: 249,
    mode: "achieve_250",
    desc: "Lv.200~249 사용 시 Lv.250을 달성합니다. Lv.250 이상 사용 시 1~250 누적 필요 EXP 2,487,551,550,398을 지급합니다."
  },
  {
    id: "storm_199",
    name: "폭풍 성장의 비약",
    category: "1레벨 상승",
    minUse: 1,
    maxEffectLv: 200,
    capExpRefLv: 199,
    mode: "fixed_1",
    desc: "Lv.199 이하에서 사용하면 1레벨 상승합니다(최대 Lv.200). Lv.200 이상은 사용할 수 없습니다."
  },
  {
    id: "growth_200_209",
    name: "성장의 비약 (200~209)",
    category: "1레벨 상승",
    minUse: 200,
    maxEffectLv: 210,
    capExpRefLv: 209,
    mode: "fixed_1",
    desc: "Lv.200~209에서 사용하면 1레벨 상승합니다. Lv.210 이상은 Lv.209→210 필요 EXP를 지급합니다."
  },
  {
    id: "growth_200_219",
    name: "성장의 비약 (200~219)",
    category: "1레벨 상승",
    minUse: 200,
    maxEffectLv: 220,
    capExpRefLv: 219,
    mode: "fixed_1",
    desc: "Lv.200~219에서 사용하면 1레벨 상승합니다. Lv.220 이상은 Lv.219→220 필요 EXP를 지급합니다."
  },
  {
    id: "growth_200_229",
    name: "성장의 비약 (200~229)",
    category: "1레벨 상승",
    minUse: 200,
    maxEffectLv: 230,
    capExpRefLv: 229,
    mode: "fixed_1",
    desc: "Lv.200~229에서 사용하면 1레벨 상승합니다. Lv.230 이상은 Lv.229→230 필요 EXP를 지급합니다."
  },
  {
    id: "typhoon_200_239",
    name: "태풍 성장의 비약",
    category: "1레벨 상승",
    minUse: 200,
    maxEffectLv: 240,
    capExpRefLv: 239,
    mode: "fixed_1",
    desc: "Lv.200~239에서 사용하면 1레벨 상승합니다. Lv.240 이상은 Lv.239→240 필요 EXP를 지급합니다."
  },
  {
    id: "growth_200_249",
    name: "성장의 비약 (200~249 / 구 극성비)",
    category: "1레벨 상승",
    minUse: 200,
    maxEffectLv: 250,
    capExpRefLv: 249,
    mode: "fixed_1",
    desc: "Lv.200~249에서 사용하면 1레벨 상승합니다. Lv.250 이상은 Lv.249→250 필요 EXP를 지급합니다."
  },
  {
    id: "growth_200_259",
    name: "성장의 비약 (200~259 / 구 도성비)",
    category: "1레벨 상승",
    minUse: 200,
    maxEffectLv: 260,
    capExpRefLv: 259,
    mode: "fixed_1",
    desc: "Lv.200~259에서 사용하면 1레벨 상승합니다. Lv.260 이상은 Lv.259→260 필요 EXP를 지급합니다."
  },
  {
    id: "growth_200_269",
    name: "성장의 비약 (200~269 / 구 초성비)",
    category: "1레벨 상승",
    minUse: 200,
    maxEffectLv: 270,
    capExpRefLv: 269,
    mode: "fixed_1",
    desc: "Lv.200~269에서 사용하면 1레벨 상승합니다. Lv.270 이상은 Lv.269→270 필요 EXP를 지급합니다."
  },
  {
    id: "growth_200_279",
    name: "성장의 비약 (200~279 / 구 전성비)",
    category: "1레벨 상승",
    minUse: 200,
    maxEffectLv: 280,
    capExpRefLv: 279,
    mode: "fixed_1",
    desc: "Lv.200~279에서 사용하면 1레벨 상승합니다. Lv.280 이상은 Lv.279→280 필요 EXP를 지급합니다."
  },
  {
    id: "jin_hyper_260_284",
    name: "진 하이퍼 성장의 비약",
    category: "1레벨 상승",
    minUse: 260,
    maxEffectLv: 285,
    capExpRefLv: 284,
    mode: "fixed_1",
    desc: "Lv.260~284에서 사용하면 1레벨 상승합니다. Lv.285 이상은 Lv.284→285 필요 EXP를 지급합니다."
  },
  {
    id: "extreme_130_199",
    name: "익스트림 성장의 비약",
    category: "확률형 (1~10)",
    minUse: 130,
    maxEffectLv: 200,
    capExpRefLv: 199,
    mode: "random_1_10",
    minStep: 1,
    avgStep: 4.5,
    maxStep: 10,
    desc: "Lv.130~199에서 확률에 따라 1~10레벨 상승합니다(최대 Lv.200). Lv.200 이상은 Lv.199→200 필요 EXP 571,115,568을 지급합니다."
  },
  {
    id: "jin_extreme_200_259",
    name: "진 익스트림 성장의 비약",
    category: "확률형 (1~10)",
    minUse: 200,
    maxEffectLv: 260,
    capExpRefLv: 259,
    mode: "random_1_10",
    minStep: 1,
    avgStep: 4.5,
    maxStep: 10,
    desc: "Lv.200~259에서 확률에 따라 1~10레벨 상승합니다(최대 Lv.260). Lv.260 이상은 Lv.259→260 필요 EXP 243,444,353,353을 지급합니다."
  }
];

window.evaluatePotionOnLevel = function evaluatePotionOnLevel(currentLv, potion, count, options = {}) {
  const getExpForLevel = options.getExpForLevel || window.getRequiredExpForLevel;
  const simExpGain = window.simulateExpGain;
  const currentExpRate = Math.max(0, Math.min(99.9, Number(options.currentExpRate) || 0));
  const simulate = (level, exp, rate = currentExpRate) =>
    typeof simExpGain === "function"
      ? simExpGain(level, exp, rate)
      : { finalLv: level, remainPercent: rate };
  const expForLevels = (level, steps) => {
    let total = 0;
    for (let i = 0; i < steps; i++) total += getExpForLevel(level + i) || 0;
    return total;
  };

  if (currentLv < potion.minUse) {
    return {
      applicable: false,
      reason: `최소 사용 레벨(Lv.${potion.minUse}) 미달`,
      minLv: currentLv,
      avgLv: currentLv,
      maxLv: currentLv,
      remainPercent: 0,
      bonusExp: 0
    };
  }

  // 1. 200레벨 달성의 비약 (뚱성비)
  if (potion.mode === "achieve_200") {
    // The Ultimate Union Growth Potion has a fixed Lv.200+ payout; it is not the current 1?200 cumulative curve.
    const unitExp = Number(window.TOTAL_EXP_1_TO_200) || 11462335230;

    // 200 미만: 1개는 200 달성, 남은 수량(count - 1)은 200부터 누적 경험치 환산
    if (currentLv < 200) {
      const extraCount = Math.max(0, count - 1);
      const extraExp = extraCount * unitExp;
      const expRes = extraExp > 0
        ? simulate(200, extraExp, 0)
        : { finalLv: 200, remainPercent: 0 };

      return {
        applicable: true,
        reason: extraCount > 0
          ? `Lv.200 달성 + 추가 ${extraCount}개 EXP 환산`
          : "Lv.200 즉시 달성",
        minLv: expRes.finalLv,
        avgLv: expRes.finalLv,
        maxLv: expRes.finalLv,
        remainPercent: expRes.remainPercent,
        bonusExp: extraExp
      };
    }

    // At Lv.200+, grant the current 1-to-200 cumulative EXP for each potion.
    const totalBonusExp = unitExp * count;
    const expRes = simulate(currentLv, totalBonusExp);

    return {
      applicable: true,
      reason: `1~200 총 EXP × ${count}개 지급 환산`,
      minLv: expRes.finalLv,
      avgLv: expRes.finalLv,
      maxLv: expRes.finalLv,
      remainPercent: expRes.remainPercent,
      bonusExp: totalBonusExp
    };
  }

  // 2. 250레벨 달성의 비약
  if (potion.mode === "achieve_250") {
    const unitExp = Number(window.TOTAL_EXP_TO_250) || 2487551550398;

    if (currentLv < 250) {
      const extraCount = Math.max(0, count - 1);
      const extraExp = extraCount * unitExp;
      const expRes = extraExp > 0
        ? simulate(250, extraExp, 0)
        : { finalLv: 250, remainPercent: 0 };

      return {
        applicable: true,
        reason: extraCount > 0 ? `Lv.250 달성 + 추가 ${extraCount}개 EXP 환산` : "Lv.250 즉시 달성",
        minLv: expRes.finalLv,
        avgLv: expRes.finalLv,
        maxLv: expRes.finalLv,
        remainPercent: expRes.remainPercent,
        bonusExp: extraExp
      };
    }

    const totalBonusExp = unitExp * count;
    const expRes = simulate(currentLv, totalBonusExp);

    return {
      applicable: true,
      reason: `상한 초과 EXP × ${count}개 환산`,
      minLv: expRes.finalLv,
      avgLv: expRes.finalLv,
      maxLv: expRes.finalLv,
      remainPercent: expRes.remainPercent,
      bonusExp: totalBonusExp
    };
  }

  // 3. 폭풍 성장의 비약 (200 이상 사용 불가)
  if (potion.id === "storm_199" && currentLv >= 200) {
    return {
      applicable: false,
      reason: "Lv.200 이상 사용 불가",
      minLv: currentLv,
      avgLv: currentLv,
      maxLv: currentLv,
      remainPercent: 0,
      bonusExp: 0
    };
  }

  // 4. 구간형 1레벨 상승 비약 (상한 초과분은 capExpRefLv 필요 경험치로 실제 레벨업 환산)
  if (potion.mode === "fixed_1") {
    const unitExp = typeof getExpForLevel === "function" ? getExpForLevel(potion.capExpRefLv) : 0;
    const directSteps = Math.max(0, Math.min(count, potion.maxEffectLv - currentLv));
    const overSteps = count - directSteps;
    // 직접 상승한 레벨도 필요 EXP를 더한 것으로 환산해 현재 진행률의 잔여 EXP를 보존한다.
    const directExp = expForLevels(currentLv, directSteps);
    const bonusExp = directExp + overSteps * unitExp;
    const expRes = simulate(currentLv, bonusExp);

    return {
      applicable: true,
      reason: overSteps > 0
        ? `구간 +${directSteps} Lv + 초과 ${overSteps}개 EXP 환산`
        : `구간 내 +${directSteps} Lv 상승`,
      minLv: expRes.finalLv,
      avgLv: expRes.finalLv,
      maxLv: expRes.finalLv,
      remainPercent: expRes.remainPercent,
      bonusExp: overSteps * unitExp
    };
  }

  // 5. 확률형 (익성비 / 진익성비)
  const unitExp = typeof getExpForLevel === "function" ? getExpForLevel(potion.capExpRefLv) : 0;
  if (currentLv >= potion.maxEffectLv) {
    const bonusExp = unitExp * count;
    const expRes = simulate(currentLv, bonusExp);

    return {
      applicable: true,
      reason: `상한 초과 (Lv.${potion.capExpRefLv}→${potion.maxEffectLv} EXP × ${count})`,
      minLv: expRes.finalLv,
      avgLv: expRes.finalLv,
      maxLv: expRes.finalLv,
      remainPercent: expRes.remainPercent,
      bonusExp
    };
  }

  const minSteps = Math.min(potion.maxEffectLv - currentLv, (potion.minStep || 1) * count);
  const avgSteps = Math.min(potion.maxEffectLv - currentLv, Math.round((potion.avgStep || 4.5) * count));
  const maxSteps = Math.min(potion.maxEffectLv - currentLv, (potion.maxStep || 10) * count);
  const minRes = simulate(currentLv, expForLevels(currentLv, minSteps));
  const avgRes = simulate(currentLv, expForLevels(currentLv, avgSteps));
  const maxRes = simulate(currentLv, expForLevels(currentLv, maxSteps));

  return {
    applicable: true,
    reason: `확률형 (1~10 Lv, 상한 Lv.${potion.maxEffectLv})`,
    minLv: Math.min(potion.maxEffectLv, minRes.finalLv),
    avgLv: Math.min(potion.maxEffectLv, avgRes.finalLv),
    maxLv: Math.min(potion.maxEffectLv, maxRes.finalLv),
    remainPercent: avgRes.remainPercent,
    bonusExp: 0
  };
};