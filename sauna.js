// 200~299레벨의 5초당 지급 경험치. 한 줄에 10레벨씩 배치한다.
const saunaExp = [
  5346684, 5491905, 5638805, 5802605, 5952159, 6102525, 6254625, 6424059, 6578705, 6734109,
  13433496, 13740621, 14085880, 14397934, 14712805, 15065809, 15385663, 15745113, 16068705, 16433842,
  24069889, 24602356, 25081234, 25621323, 26108056, 26656000, 27209467, 27705689, 28266778, 28831600,
  30594745, 31193167, 31793845, 32332378, 32942156, 33557923, 34175712, 34728167, 35354978, 35985445,
  36619645, 37769978, 38422689, 39002523, 39663867, 40328634, 40997134, 41669367, 42346812, 43027989,
  45484989, 46203112, 46924734, 47650012, 48380967, 49113400, 49853300, 50594756, 51431412, 52184223,
  218558394, 221703400, 224853474, 228025714, 231598474, 260550040, 264127740, 267719120, 271775494, 275408040,
  309727487, 314302687, 318393640, 322512207, 327168094, 367716374, 372351360, 377594600, 382278480, 387564027,
  435230087, 441169107, 446470614, 452454600, 457808547, 514642234, 520638507, 527408460, 534219960, 540295274,
  607153614, 613954854, 621656187, 629403754, 636308860, 636308860, 636308860, 636308860, 636308860, 636308860
];

function simulateSauna(level, percent, ticks) {
  let exp = Math.floor(window.getRequiredExpForLevel(level) * (percent / 100));
  let gained = 0;
  // 레벨업에 필요한 지급 횟수만 한 번에 처리하고 초과 경험치를 이월한다.
  while (ticks > 0 && level < 300) {
    const required = window.getRequiredExpForLevel(level);
    const rate = saunaExp[level - 200];
    const used = Math.min(ticks, Math.ceil((required - exp) / rate));
    const reward = Math.min(used * rate, level === 299 ? required - exp : Infinity);
    gained += reward;
    exp += reward;
    ticks -= used;
    if (exp >= required) {
      exp -= required;
      level++;
    }
  }
  return { level, gained, percent: level === 300 ? 0 : exp / window.getRequiredExpForLevel(level) * 100 };
}

let saunaGroup = null;

function setSaunaGroup(group) {
  saunaGroup = group;
  document.getElementById("saunaMode").options[1].disabled = !group;
  renderSauna();
}

function renderSauna() {
  const byChar = document.getElementById("saunaMode").value === "chars";
  const sort = document.getElementById("saunaSort");
  sort.hidden = !byChar;
  const byExp = sort.value === "exp";
  const note = document.getElementById("saunaNote");
  const head = document.getElementById("saunaHead");
  const body = document.getElementById("saunaBody");
  const inputs = [...document.querySelectorAll("#sauna input")];
  const [hours, minutes, seconds] = inputs.map(input => Number(input.value));
  const total = hours * 3600 + minutes * 60 + seconds;
  const ticks = Math.floor(total / 5);
  const invalid = inputs.some(input => !input.validity.valid) || !Number.isSafeInteger(total);
  const ready = !invalid && ticks > 0;
  note.className = invalid ? "error" : "info";
  note.textContent = invalid ? "시간은 0 이상의 정수로, 분과 초는 0~59 사이의 정수로 입력하세요."
    : !ready ? "남은 시간을 5초 이상 입력하면 예상 결과가 표시됩니다. 빈칸은 0으로 계산합니다."
    : `총 ${ticks.toLocaleString()}회 지급 · 레벨업 다음 회차부터 새 지급량 적용 · 300레벨에서 종료` +
      (total % 5 ? ` · 잔여 ${total % 5}초 제외` : "");
  const titles = byChar
    ? ["캐릭터", "현재 레벨", "5초당 EXP", "지급 경험치", "예상 도달 레벨", "유니온 상승"]
    : ["레벨", "5초당 EXP", "시간당 EXP", "시간당(%)", "예상 획득 EXP", "예상 도달 레벨"];
  head.innerHTML = "<tr>" + titles.map(title => `<th>${title}</th>`).join("") + "</tr>";
  body.replaceChildren();
  const chars = byChar ? saunaGroup?.chars.filter(c => c.character_level >= 200 && c.character_level < 300) : null;
  if (byChar && !chars?.length) {
    note.textContent = saunaGroup ? "200~299레벨 캐릭터가 없습니다." : "월드 정보를 불러오는 중입니다.";
    return;
  }
  note.textContent += byChar ? " 각 캐릭터가 남은 시간을 모두 사용하는 경우입니다."
    : " 시간당 수치는 시작 레벨의 지급량을 고정한 값입니다.";
  const format = value => value.toLocaleString("ko-KR");
  const rows = (chars ?? saunaExp).map((item, i) => {
    const level = byChar ? item.character_level : 200 + i;
    const percent = byChar ? item.basicData?.character_exp_rate : 0;
    const known = Number.isFinite(percent) && percent >= 0 && percent < 100;
    const result = ready && known ? simulateSauna(level, percent, ticks) : null;
    const union = byChar && result ? calcUnionDiffForChar(item.ocid, result.level) : 0;
    return { item, level, percent, known, result, union };
  });
  if (byChar && !ready) rows.sort((a, b) => b.level - a.level);
  if (byChar && ready) {
    const column = head.rows[0].cells[byExp ? 3 : 5];
    column.setAttribute("aria-sort", "descending");
    column.textContent += " ↓";
    rows.sort((a, b) => {
      if (!a.result || !b.result) return Number(b.known) - Number(a.known) || b.level - a.level;
      const expDiff = b.result.gained - a.result.gained;
      const unionDiff = b.union - a.union;
      return (byExp ? expDiff || unionDiff : unionDiff || expDiff) || b.level - a.level;
    });
  }
  for (const { item, level, percent, known, result, union } of rows) {
    const rate = saunaExp[level - 200];
    const row = body.insertRow();
    function cell(value, className = "") {
      const td = row.insertCell();
      td.textContent = value;
      td.className = className;
    }
    if (byChar) cell(item.character_name);
    cell("Lv." + level + (byChar ? (known ? ` (${percent}%)` : " (EXP 미조회)") : ""));
    cell(format(rate));
    if (!byChar) {
      const hourly = rate * 720;
      const { finalLv, remainExp } = window.simulateExpGain(level, hourly);
      cell(format(hourly));
      cell((finalLv > level ? `(Lv.${finalLv}) ` : "") +
        (remainExp / window.getRequiredExpForLevel(finalLv) * 100).toFixed(3) + "%");
    }
    cell(result ? format(result.gained) : "—");
    cell(result ? (result.level === 300 ? "Lv.300 (MAX)" :
      `Lv.${result.level} (${Math.min(99.999, result.percent).toFixed(3)}%)`) : "—", "exp-rate");
    if (byChar) cell(result ? "+" + union : "—", union ? "plus" : "zero");
  }
}
