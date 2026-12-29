/* Regular Statistics (普通统计) — single source of truth data manifest
   更新课堂练习、作业本答案或新模拟器时，只需按下方格式在本文件追加条目。 */

window.MG_REGULAR_STATS = {
  updatedAt: '2026-12-29',

  /**
   * 互动模拟器清单（按上线顺序或教学进度排列，最新可设 isNew: true）
   */
  simulators: [
    {
      id: 'introducing-probability',
      unit: 'unit-5',
      unitNum: 5,
      unitLabel: 'Unit 5 · Lesson 5.1',
      titleZh: '概率初探',
      titleEn: 'Introducing Probability',
      desc: '连续 5 次正面，第 6 次更可能是哪一面？抛硬币观察频率，再数一数两枚骰子掷出点数和 7 的组合。',
      tags: ['Unit 5 概率', '相对频率', '样本空间', 'Classnote 5.1'],
      path: 'simulators/introducing-probability.html',
      isNew: true,
      symbol: '½',
      svg: `<svg viewBox="0 0 260 112" aria-hidden="true" fill="none" stroke="#192339" stroke-linecap="round" stroke-linejoin="round" stroke-width="3">
        <circle cx="75" cy="60" r="43" fill="#eea13d"/>
        <circle cx="75" cy="54" r="43" fill="#ffdb64"/>
        <circle cx="75" cy="54" r="34" stroke="#c68628" stroke-width="2"/>
        <circle cx="75" cy="54" r="12" fill="#ed953b"/>
        <path d="M75 30v5m0 38v5M51 54h5m38 0h5M58 37l4 4m26 26 4 4m0-34-4 4M62 67l-4 4"/>
        <g transform="rotate(13 182 58)">
          <rect x="146" y="24" width="72" height="72" rx="15" fill="#78dfce"/>
          <rect x="146" y="18" width="72" height="72" rx="15" fill="#fff"/>
          <path stroke-width="11" d="M163 35h0m38 0h0m-19 19h0m-19 19h0m38 0h0"/>
        </g>
        <path d="m133 7 3 10 10 3-10 3-3 10-3-10-10-3 10-3Z" fill="#78dfce"/>
      </svg>`
    },
    {
      id: 'candy-match',
      unit: 'unit-5',
      unitNum: 5,
      unitLabel: 'Unit 5 · Lesson 5.3',
      titleZh: '糖果配对 · 概率基本法则',
      titleEn: 'Matching Starbursts',
      useEnglishLinkTitle: true,
      desc: '4 颗红糖、2 颗黄糖，放回再抽，两次同色就赢。先玩 10 局，再用 6 × 6 样本空间找出所有赢法，最后挑战家庭规模概率模型。',
      tags: ['Unit 5 概率', '样本空间', '补集与加法', 'Classnote 5.3'],
      path: 'simulators/rules-for-probability.html',
      isNew: false,
      symbol: '∩',
      svg: `<svg viewBox="0 0 260 112" aria-hidden="true" stroke="#18243d" stroke-linejoin="round" stroke-linecap="round" stroke-width="3">
        <g transform="rotate(-17 72 55)">
          <path d="M50 47 14 32l6 16-9 8 9 9-5 14 35-13m45-20 35-15-7 17 9 7-8 9 5 14-35-12" fill="#ff4765"/>
          <rect x="39" y="24" width="66" height="64" rx="19" fill="#ff4765"/>
          <path d="M48 44q2-12 15-12" fill="none" stroke="white" stroke-width="5"/>
          <path d="M59 51v7m25-7v7m-19 6q6 8 13 0" fill="none" stroke-width="4"/>
        </g>
        <g transform="rotate(14 191 59)">
          <path d="M171 51 138 38l5 14-8 8 8 8-5 13 34-12m40-18 33-14-4 14 7 8-7 9 5 13-33-12" fill="#ffda4d"/>
          <rect x="161" y="30" width="60" height="59" rx="18" fill="#ffda4d"/>
          <path d="M169 47q2-9 14-10" fill="none" stroke="white" stroke-width="5"/>
          <path d="M180 55v6m23-6v6m-18 6q6 7 12 0" fill="none" stroke-width="4"/>
        </g>
        <path d="m139 6 4 13 12 4-12 4-4 13-4-13-12-4 12-4Z" fill="#82e4cf"/>
      </svg>`
    },
    {
      id: 'chance-arcade',
      unit: 'unit-5',
      unitNum: 5,
      unitLabel: 'Unit 5 · Lesson 5.2',
      titleZh: '概率游戏厅 · 开汽水与转盘挑战',
      titleEn: 'Chance Arcade — Simulation',
      desc: '30 瓶汽水只中 2 瓶，算倒霉吗？亲手开瓶、转动九格转盘，再模拟上千轮，用点图判断结果有多罕见。',
      tags: ['Unit 5 概率', 'Simulation', '点图 Dotplot', 'Classnote 5.2'],
      path: 'simulators/simulation.html',
      isNew: false,
      symbol: 'P',
      svg: `<svg viewBox="0 0 260 112" aria-hidden="true" fill="none" stroke="#192339" stroke-width="3">
        <g transform="rotate(-12 68 55)">
          <rect x="36" y="23" width="64" height="64" rx="13" fill="#ffdb57"/>
          <path stroke-width="11" stroke-linecap="round" d="M52 39h0m32 0h0M68 55h0M52 71h0m32 0h0"/>
        </g>
        <circle cx="178" cy="56" r="43" fill="#78dfce"/>
        <path d="M178 56l-16-40a43 43 0 0 1 32 0Z" fill="#ff6660"/>
        <path d="M135 56h86M178 56l-30 30m30-30v43m0-43 30 30M170 6h16l-8 22Z" fill="#ffdb57"/>
        <circle cx="178" cy="56" r="10" fill="#fff"/>
      </svg>`
    },
    {
      id: 'lsrl-residual-plots',
      unit: 'unit-3',
      unitNum: 3,
      unitLabel: 'Unit 3 · Lesson 3.4',
      titleZh: '最小二乘回归与残差图模拟',
      titleEn: 'LSRL & Residual Plots — Monster Energy',
      desc: 'Lesson 3.4 互动模拟器：用 Monster Energy 股价数据计算预测值与残差、动态生成残差图，动手体验最小二乘平方和，并结合 Fuel Economy 练习判断线性模型是否合适。',
      tags: ['Unit 3 双变量数据', '最小二乘 LSRL', '残差图 Residual Plot', 'Classnote 3.4', '含 Fuel Economy 练习'],
      path: 'simulators/lsrl-residual-plots.html?v=20261208-2',
      isNew: false,
      symbol: 'e',
      svg: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="24" y1="56" x2="236" y2="56" stroke="#21242C" stroke-width="1.6" stroke-opacity="0.45"/>
        <path d="M 38 24 Q 130 118 222 30" stroke="#C75000" stroke-width="1.8" stroke-dasharray="5 4" fill="none"/>
        <line x1="42" y1="56" x2="42" y2="24" stroke="#008A6E" stroke-width="1.6" stroke-opacity="0.65"/>
        <circle cx="42" cy="24" r="4.5" fill="#008A6E"/>
        <line x1="66" y1="56" x2="66" y2="48" stroke="#008A6E" stroke-width="1.6" stroke-opacity="0.65"/>
        <circle cx="66" cy="48" r="4.5" fill="#008A6E"/>
        <line x1="90" y1="56" x2="90" y2="76" stroke="#C5221F" stroke-width="1.6" stroke-opacity="0.65"/>
        <circle cx="90" cy="76" r="4.5" fill="#C5221F"/>
        <line x1="114" y1="56" x2="114" y2="72" stroke="#C5221F" stroke-width="1.6" stroke-opacity="0.65"/>
        <circle cx="114" cy="72" r="4.5" fill="#C5221F"/>
        <line x1="138" y1="56" x2="138" y2="84" stroke="#C5221F" stroke-width="1.6" stroke-opacity="0.65"/>
        <circle cx="138" cy="84" r="4.5" fill="#C5221F"/>
        <line x1="162" y1="56" x2="162" y2="62" stroke="#C5221F" stroke-width="1.6" stroke-opacity="0.65"/>
        <circle cx="162" cy="62" r="4.5" fill="#C5221F"/>
        <line x1="186" y1="56" x2="186" y2="64" stroke="#C5221F" stroke-width="1.6" stroke-opacity="0.65"/>
        <circle cx="186" cy="64" r="4.5" fill="#C5221F"/>
        <line x1="210" y1="56" x2="210" y2="44" stroke="#008A6E" stroke-width="1.6" stroke-opacity="0.65"/>
        <circle cx="210" cy="44" r="4.5" fill="#008A6E"/>
        <line x1="230" y1="56" x2="230" y2="30" stroke="#008A6E" stroke-width="1.6" stroke-opacity="0.65"/>
        <circle cx="230" cy="30" r="4.5" fill="#008A6E"/>
      </svg>`
    },
    {
      id: 'barbie-bungee',
      unit: 'unit-3',
      unitNum: 3,
      unitLabel: 'Unit 3 · Lesson 3.1',
      titleZh: '芭比蹦极模拟器',
      titleEn: 'Barbie Bungee — Scatterplots',
      desc: '给芭比绑上不同数量的橡皮筋从高台跳下，亲手收集下落距离数据并实时绘制散点图，用方向、形式、强度与异常点描述双变量关系。',
      tags: ['Unit 3 双变量数据', '散点图 Scatterplot', 'Classnote 3.1', '含 Star Wars 练习'],
      path: 'simulators/barbie-bungee.html?v=20261201-barbie',
      isNew: false,
      symbol: 'r',
      svg: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="28" y1="94" x2="232" y2="94" stroke="#21242C" stroke-width="1.4" stroke-opacity="0.28"/>
        <line x1="28" y1="16" x2="28" y2="94" stroke="#21242C" stroke-width="1.4" stroke-opacity="0.28"/>
        <line x1="28" y1="24" x2="232" y2="24" stroke="#C5221F" stroke-width="1.4" stroke-dasharray="5 4" stroke-opacity="0.72"/>
        <line x1="36" y1="86" x2="216" y2="26" stroke="#008A6E" stroke-width="2" stroke-dasharray="4 3" stroke-opacity="0.58"/>
        <circle cx="48" cy="82" r="4.5" fill="#008A6E"/>
        <circle cx="72" cy="73" r="4.5" fill="#008A6E"/>
        <circle cx="96" cy="67" r="4.5" fill="#008A6E"/>
        <circle cx="120" cy="57" r="4.5" fill="#008A6E"/>
        <circle cx="144" cy="51" r="4.5" fill="#008A6E"/>
        <circle cx="168" cy="40" r="4.5" fill="#008A6E"/>
        <circle cx="192" cy="34" r="4.5" fill="#008A6E"/>
        <circle cx="212" cy="24" r="4.8" fill="#C5221F" stroke="#FFFFFF" stroke-width="1.4"/>
      </svg>`
    },
    {
      id: 'die-roll',
      unit: 'unit-2',
      unitNum: 2,
      unitLabel: 'Unit 2 · Lesson 2.4',
      titleZh: '掷骰子分布模拟',
      titleEn: 'Die Roll Simulation — Uniform',
      desc: '模拟投掷均匀六面骰子并记录点数频数：滚几千次后直方图趋于平坦（均匀分布），样本均值趋近理论期望 3.5。',
      tags: ['Unit 2 数据建模', '均匀分布 Uniform', 'Classnote 2.4'],
      path: 'simulators/die-roll.html?v=20261127-cn3',
      isNew: false,
      symbol: 'U',
      svg: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="28" y1="94" x2="232" y2="94" stroke="#21242C" stroke-width="1.4" stroke-opacity="0.28"/>
        <line x1="28" y1="42" x2="232" y2="42" stroke="#1865F2" stroke-width="1.6" stroke-dasharray="5 4"/>
        <rect x="38" y="40" width="24" height="54" rx="3" fill="#008A6E" fill-opacity="0.72"/>
        <rect x="70" y="45" width="24" height="49" rx="3" fill="#008A6E" fill-opacity="0.58"/>
        <rect x="102" y="38" width="24" height="56" rx="3" fill="#008A6E" fill-opacity="0.76"/>
        <rect x="134" y="43" width="24" height="51" rx="3" fill="#008A6E" fill-opacity="0.6"/>
        <rect x="166" y="41" width="24" height="53" rx="3" fill="#C5221F" fill-opacity="0.78"/>
        <rect x="198" y="44" width="24" height="50" rx="3" fill="#008A6E" fill-opacity="0.62"/>
      </svg>`
    },
    {
      id: 'penny-toss',
      unit: 'unit-2',
      unitNum: 2,
      unitLabel: 'Unit 2 · Lesson 2.4',
      titleZh: '投币打靶分布模拟',
      titleEn: 'Penny Toss Simulation — Right-Skewed',
      desc: '向靶心投掷硬币并记录落点到圆心的直线距离（cm），可切换投掷精准度，观察典型的单峰右偏分布形态。',
      tags: ['Unit 2 数据建模', '右偏分布 Right-Skewed', 'Classnote 2.4'],
      path: 'simulators/penny-toss.html?v=20261127-cn3',
      isNew: false,
      symbol: 'Sk',
      svg: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="26" y1="94" x2="234" y2="94" stroke="#21242C" stroke-width="1.4" stroke-opacity="0.28"/>
        <rect x="36" y="58" width="18" height="36" rx="2" fill="#008A6E" fill-opacity="0.45"/>
        <rect x="58" y="26" width="18" height="68" rx="2" fill="#008A6E" fill-opacity="0.78"/>
        <rect x="80" y="32" width="18" height="62" rx="2" fill="#008A6E" fill-opacity="0.68"/>
        <rect x="102" y="48" width="18" height="46" rx="2" fill="#008A6E" fill-opacity="0.54"/>
        <rect x="124" y="66" width="18" height="28" rx="2" fill="#008A6E" fill-opacity="0.42"/>
        <rect x="146" y="77" width="18" height="17" rx="2" fill="#C75000" fill-opacity="0.58"/>
        <rect x="168" y="84" width="18" height="10" rx="2" fill="#C75000" fill-opacity="0.72"/>
        <rect x="190" y="88" width="18" height="6" rx="2" fill="#C75000" fill-opacity="0.82"/>
        <path d="M36 58 C 56 18, 86 24, 126 62 C 154 84, 186 90, 224 92" stroke="#1865F2" stroke-width="2" fill="none"/>
      </svg>`
    },
    {
      id: 'stopwatch',
      unit: 'unit-2',
      unitNum: 2,
      unitLabel: 'Unit 2 · Lesson 2.4',
      titleZh: '5 秒秒表挑战模拟',
      titleEn: 'Stopwatch Simulation — Normal & 68-95-99.7',
      desc: '亲手启停秒表挑战精准停在 5.000 秒（支持盲按模式与空格快捷键），实时绘制分布并检验 68-95-99.7 经验法则。',
      tags: ['Unit 2 数据建模', '正态分布 Normal', '68-95-99.7', 'Classnote 2.4'],
      path: 'simulators/stopwatch.html?v=20261127-cn3',
      isNew: false,
      symbol: 'N',
      svg: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="26" y1="94" x2="234" y2="94" stroke="#21242C" stroke-width="1.4" stroke-opacity="0.28"/>
        <rect x="86" y="42" width="16" height="52" rx="2" fill="#008A6E" fill-opacity="0.45"/>
        <rect x="106" y="28" width="16" height="66" rx="2" fill="#008A6E" fill-opacity="0.65"/>
        <rect x="126" y="22" width="16" height="72" rx="2" fill="#008A6E" fill-opacity="0.82"/>
        <rect x="146" y="34" width="16" height="60" rx="2" fill="#008A6E" fill-opacity="0.62"/>
        <rect x="166" y="54" width="16" height="40" rx="2" fill="#008A6E" fill-opacity="0.42"/>
        <path d="M 34 92 C 74 91, 98 20, 130 20 S 186 91, 226 92" stroke="#1865F2" stroke-width="2.2" fill="none"/>
        <line x1="130" y1="16" x2="130" y2="96" stroke="#C5221F" stroke-width="1.8" stroke-dasharray="4 3"/>
      </svg>`
    },
    {
      id: 'normal-linear-transformation',
      unit: 'unit-2',
      unitNum: 2,
      unitLabel: 'Unit 2 · Lessons 2.3 & 2.5',
      titleZh: '正态曲线与线性变换模拟',
      titleEn: 'Normal Curve & Linear Transformation',
      desc: '调节均值 μ、标准差 σ 与线性变换 Y = aX + b，直观观察正态密度曲线平移伸缩、68-95-99.7 区间与面积 / z 分数计算。',
      tags: ['Unit 2 数据建模', '线性变换 Linear Transformation', '正态曲线 Normal Curve'],
      path: 'simulators/normal-linear-transformation.html?v=20261127-cn4',
      isNew: false,
      symbol: 'z',
      svg: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="20" y1="94" x2="240" y2="94" stroke="#21242C" stroke-width="1.4" stroke-opacity="0.28"/>
        <path d="M 26 92 C 58 90, 74 28, 96 28 S 134 90, 166 92" stroke="#1865F2" stroke-width="2" stroke-dasharray="4 3" fill="#EBF3FF" fill-opacity="0.55"/>
        <path d="M 94 92 C 122 90, 144 40, 174 40 S 214 90, 238 92" stroke="#008A6E" stroke-width="2.4" fill="#E6F7F2" fill-opacity="0.65"/>
        <path d="M 102 34 H 164" stroke="#C75000" stroke-width="2" stroke-linecap="round"/>
        <path d="M 159 29 L 165 34 L 159 39" stroke="#C75000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    }
  ],

  /**
   * 课程资料清单（每节课 2×2 网格：Classnotes + 课堂答案 + Homework + 作业答案）
   *
   * 同一课号只建一张 classwork 卡。Classnotes 与同课「课堂答案」必须同次发布，排在第一行。
   * 第二行的 Homework 与作业答案按各自发布安排更新。
   * 【如何上传 Homework 作业与答案】
   * 上传时将该课 uploadedOn 更新为 YYYY-MM-DD。只有最近上传日期的课程标新。
   * 1. 将 PDF 放入 regular/materials/（建议命名：homework-3-1.pdf、homework-3-1-ak.pdf）
   * 2. 在下方对应课时的 files 数组中，把 Homework / 作业答案 两项的 href 从 '' 填为对应路径即可：
   *    { label: 'Homework', href: 'materials/homework-3-1.pdf', download: 'Homework 3.1 Scatterplots.pdf', isHw: true, isAk: false },
   *    { label: '作业答案', href: 'materials/homework-3-1-ak.pdf', download: 'Homework 3.1 Scatterplots AK.pdf', isHw: true, isAk: true }
   * 3. 留空（href: ''）会自动显示「待上传」占位；填入路径后自动切换为「预览 / 下载」并点亮 Homework 标识。
   */
  materials: [
    {
      id: 'u5-5-classnotes',
      unit: 'unit-5',
      unitNum: 5,
      date: '5.5',
      kind: 'classwork',
      titleEn: 'Conditional Probability and Independence',
      titleZh: '条件概率与事件独立性',
      desc: '用双向表计算条件概率，判断两个事件是否独立。',
      uploadedOn: '2026-12-29',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-5-5.pdf', version: 'a5c8fc1aef1b', download: 'Classnote 5.5 Conditional Probability and Independence.pdf', isHw: false, isAk: false },
        { label: 'Homework', href: 'materials/homework-5-5.pdf', version: '2b847f8a0f80', download: 'HW 5.5 Conditional Probability and Independence.pdf', isHw: true, isAk: false }
      ]
    },
    {
      id: 'u5-4-classnotes',
      unit: 'unit-5',
      unitNum: 5,
      date: '5.4',
      kind: 'classwork',
      titleEn: 'The Addition Rule',
      titleZh: '概率加法公式',
      desc: '课堂笔记与练习 · 用双向表与维恩图计算并集概率',
      uploadedOn: '2026-12-26',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-5-4.pdf', version: 'df5a0388eb72', download: 'Classnote 5.4 The Addition Rule.pdf', isHw: false, isAk: false },
        { label: '课堂答案', href: 'materials/classnote-5-4-ak.pdf', version: '36055048801b', download: 'Classnote 5.4 The Addition Rule AK.pdf', isHw: false, isAk: true },
        { label: 'Homework', href: 'materials/homework-5-4.pdf', version: 'deb2b25fb4fb', download: 'HW 5.4 The Addition Rule.pdf', isHw: true, isAk: false },
        { label: '作业答案', href: 'materials/homework-5-4-ak.pdf', version: '851770a274d6', download: 'HW 5.4 The Addition Rule AK.pdf', isHw: true, isAk: true }
      ]
    },
    {
      id: 'u5-3-homework',
      simulatorId: 'candy-match',
      unit: 'unit-5',
      unitNum: 5,
      date: '5.3',
      kind: 'classwork',
      titleEn: 'Rules for Probability',
      titleZh: '概率基本法则',
      desc: '课堂笔记与练习 · 样本空间、概率模型与补集',
      uploadedOn: '2026-12-26',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-5-3.pdf', version: '702c96de3738', download: 'Classnote 5.3 Rules for Probability.pdf', isHw: false, isAk: false },
        { label: '课堂答案', href: 'materials/classnote-5-3-ak.pdf', version: '045936a63361', download: 'Classnote 5.3 Rules for Probability AK.pdf', isHw: false, isAk: true },
        { label: 'Homework', href: 'materials/homework-5-3.pdf', version: '68c42e9817e6', download: 'Homework 5.3 Rules for Probability.pdf', isHw: true, isAk: false },
        { label: '作业答案', href: 'materials/homework-5-3-ak.pdf', version: '9b94c68939db', download: 'Homework 5.3 Rules for Probability AK.pdf', isHw: true, isAk: true }
      ]
    },
    {
      id: 'u5-2-classwork',
      unit: 'unit-5',
      unitNum: 5,
      date: '5.2',
      kind: 'classwork',
      titleEn: 'Simulation',
      titleZh: '用模拟实验估计概率',
      desc: '课堂笔记与练习 · 含配套模拟器',
      uploadedOn: '2026-12-26',
      simulatorId: 'chance-arcade',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-5-2.pdf', version: '21ce5fba6b22', download: 'Classnotes 5.2 Simulation.pdf', isHw: false, isAk: false },
        { label: '课堂答案', href: 'materials/classnote-5-2-ak.pdf', version: 'f5ffe8f7de27', download: 'Classnote 5.2 Simulation AK.pdf', isHw: false, isAk: true },
        { label: 'Homework', href: 'materials/homework-5-2.pdf', version: '6daa30afd508', download: 'Homework 5.2 Simulation.pdf', isHw: true, isAk: false },
        { label: '作业答案', href: 'materials/homework-5-2-ak.pdf', version: '12b942a8a305', download: 'Homework 5.2 Simulation AK.pdf', isHw: true, isAk: true }
      ]
    },
    {
      id: 'u5-1-classwork',
      unit: 'unit-5',
      unitNum: 5,
      date: '5.1',
      kind: 'classwork',
      titleEn: 'Introducing Probability',
      titleZh: '概率入门',
      desc: '课堂笔记与练习',
      uploadedOn: '2026-12-26',
      simulatorId: 'introducing-probability',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-5-1.pdf', version: 'fb0976605b44', download: 'Classnotes 5.1 Introducing Probability.pdf', isHw: false, isAk: false },
        { label: '课堂答案', href: 'materials/classnote-5-1-ak.pdf', version: '2d3d1cf97ca1', download: 'Classnote 5.1 Introducing Probability AK.pdf', isHw: false, isAk: true },
        { label: 'Homework', href: 'materials/homework-5-1.pdf', version: '8d33b7e684ea', download: 'Homework 5.1 Introducing Probability.pdf', isHw: true, isAk: false },
        { label: '作业答案', href: 'materials/homework-5-1-ak.pdf', version: '7aaecb7f76b1', download: 'Homework 5.1 Introducing Probability AK.pdf', isHw: true, isAk: true }
      ]
    },
    // Unit 3（当前进度：3.4）
    {
      id: 'u3-review',
      unit: 'unit-3',
      unitNum: 3,
      date: '3.1–3.4',
      kind: 'review',
      titleEn: 'Unit 3 Review',
      titleZh: 'Unit 3 复习资料',
      desc: '3.1–3.4 双语知识点：散点图、相关性、回归预测与残差图',
      uploadedOn: '2026-12-09',
      files: [
        { label: '复习资料', href: 'materials/unit-3-review.pdf', version: '20261209', download: 'MG Statistics Unit 3 Review.pdf', isAk: false }
      ]
    },
    {
      id: 'u3-4-classwork',
      unit: 'unit-3',
      unitNum: 3,
      date: '3.4',
      kind: 'classwork',
      titleEn: 'Residual Plots',
      titleZh: '残差与残差图分析',
      desc: '课堂笔记与练习 · 含课堂答案（AK）与配套模拟器',
      uploadedOn: '2026-12-11',
      simulatorId: 'lsrl-residual-plots',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-3-4.pdf', version: '20261208-clean', download: 'Classnote 3.4 Residual Plots.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-3-4-ak.pdf', version: '20261208', download: 'Classnote 3.4 Residual Plots AK.pdf', isAk: true },
        { label: 'Homework', href: 'materials/homework-3-4.pdf', version: '20261208', download: 'Homework 3.4 Residual Plots.pdf', isHw: true, isAk: false },
        { label: '作业答案', href: 'materials/homework-3-4-ak.pdf', version: '03ecfffcdacd', download: 'Homework 3.4 Residual Plots AK.pdf', isHw: true, isAk: true }
      ]
    },
    {
      id: 'u3-3-classwork',
      unit: 'unit-3',
      unitNum: 3,
      date: '3.3',
      kind: 'classwork',
      titleEn: 'Making Predictions',
      titleZh: '回归直线与预测',
      desc: '课堂笔记与练习 · 含课堂答案（AK）',
      uploadedOn: '2026-12-11',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-3-3.pdf', version: '20261207-clean', download: 'Classnote 3.3 Making Predictions.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-3-3-ak.pdf', download: 'Classnote 3.3 Making Predictions AK.pdf', isAk: true },
        { label: 'Homework', href: 'materials/homework-3-3.pdf', download: 'Homework 3.3 Making Predictions.pdf', isHw: true, isAk: false },
        { label: '作业答案', href: 'materials/homework-3-3-ak.pdf', version: '7250e5a6c7a6', download: 'Homework 3.3 Making Predictions AK.pdf', isHw: true, isAk: true }
      ]
    },
    {
      id: 'u3-2-classwork',
      unit: 'unit-3',
      unitNum: 3,
      date: '3.2',
      kind: 'classwork',
      titleEn: 'Correlation',
      titleZh: '相关系数 r 的含义与性质',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      uploadedOn: '2026-12-03',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-3-2.pdf', download: 'Classnote 3.2 Correlation.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-3-2-ak.pdf', download: 'Classnote 3.2 Correlation AK.pdf', isAk: true },
        { label: 'Homework', href: 'materials/homework-3-2.pdf', download: 'Homework 3.2 Correlation.pdf', isHw: true, isAk: false },
        { label: '作业答案', href: 'materials/homework-3-2-ak.pdf', download: 'Homework 3.2 Correlation AK.pdf', isHw: true, isAk: true }
      ]
    },
    {
      id: 'u3-1-classwork',
      unit: 'unit-3',
      unitNum: 3,
      date: '3.1',
      kind: 'classwork',
      titleEn: 'Scatterplots',
      titleZh: '散点图与双变量关系描述',
      desc: '课堂笔记与练习',
      simulatorId: 'barbie-bungee',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-3-1.pdf', download: 'Classnote 3.1 Scatterplots.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-3-1-ak.pdf', download: 'Classnote 3.1 Scatterplots AK.pdf', isAk: true },
        { label: 'Homework', href: 'materials/homework-3-1.pdf?v=20261129', download: 'Homework 3.1 Scatterplots.pdf', isHw: true, isAk: false },
        { label: '作业答案', href: 'materials/homework-3-1-ak.pdf', download: 'Homework 3.1 Scatterplots AK.pdf', isHw: true, isAk: true }
      ]
    },

    // Unit 2 · Modeling Data（2.5 → 2.1）
    {
      id: 'u2-5-classwork',
      unit: 'unit-2',
      unitNum: 2,
      date: '2.5',
      kind: 'classwork',
      titleEn: 'Normal Distribution Calculations',
      titleZh: '正态分布概率与分位数计算',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-2-5.pdf', download: 'Classnote 2.5 Normal Distribution Calculations.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-2-5-ak.pdf', download: 'Classnote 2.5 Normal Distribution Calculations AK.pdf', isAk: true },
        { label: 'Homework', href: 'materials/homework-2-5.pdf', download: 'Homework 2.5 Normal Distribution Calculations.pdf', isHw: true, isAk: false },
        { label: '作业答案', href: 'materials/homework-2-5-ak.pdf', download: 'Homework 2.5 Normal Distribution Calculations AK.pdf', isHw: true, isAk: true }
      ]
    },
    {
      id: 'u2-4-classwork',
      unit: 'unit-2',
      unitNum: 2,
      date: '2.4',
      kind: 'classwork',
      titleEn: 'Normal Distributions and the Empirical Rule',
      titleZh: '正态分布与经验法则（68-95-99.7）',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-2-4.pdf', download: 'Classnote 2.4 Normal Distributions and the Empirical Rule.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-2-4-ak.pdf', download: 'Classnote 2.4 Normal Distributions and the Empirical Rule AK.pdf', isAk: true },
        { label: 'Homework', href: 'materials/homework-2-4.pdf', download: 'Homework 2.4 Normal Distributions and the Empirical Rule.pdf', isHw: true, isAk: false },
        { label: '作业答案', href: 'materials/homework-2-4-ak.pdf', download: 'Homework 2.4 Normal Distributions and the Empirical Rule AK.pdf', isHw: true, isAk: true }
      ]
    },
    {
      id: 'u2-3-classwork',
      unit: 'unit-2',
      unitNum: 2,
      date: '2.3',
      kind: 'classwork',
      titleEn: 'Linear Transformations of Quantitative Data',
      titleZh: '定量数据的线性变换',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-2-3.pdf', download: 'Classnote 2.3 Linear Transformations of Quantitative Data.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-2-3-ak.pdf', download: 'Classnote 2.3 Linear Transformations of Quantitative Data AK.pdf', isAk: true },
        { label: 'Homework', href: 'materials/homework-2-3.pdf?v=20261130', download: 'Homework 2.3 Linear Transformations of Quantitative Data.pdf', isHw: true, isAk: false },
        { label: '作业答案', href: 'materials/homework-2-3-ak.pdf?v=20261130', download: 'Homework 2.3 Linear Transformations of Quantitative Data AK.pdf', isHw: true, isAk: true }
      ]
    },
    {
      id: 'u2-2-classwork',
      unit: 'unit-2',
      unitNum: 2,
      date: '2.2',
      kind: 'classwork',
      titleEn: 'Location in a Distribution',
      titleZh: '分布中的相对位置与 z 分数',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-2-2.pdf', download: 'Classnote 2.2 Location in a Distribution.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-2-2-ak.pdf', download: 'Classnote 2.2 Location in a Distribution AK.pdf', isAk: true },
        { label: 'Homework', href: 'materials/homework-2-2.pdf?v=20261130', download: 'Homework 2.2 Location in a Distribution.pdf', isHw: true, isAk: false },
        { label: '作业答案', href: 'materials/homework-2-2-ak.pdf?v=20261130', download: 'Homework 2.2 Location in a Distribution AK.pdf', isHw: true, isAk: true }
      ]
    },
    {
      id: 'u2-1-classwork',
      unit: 'unit-2',
      unitNum: 2,
      date: '2.1',
      kind: 'classwork',
      titleEn: 'Percentile',
      titleZh: '百分位数',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-2-1.pdf', download: 'Classnote 2.1 Percentile.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-2-1-ak.pdf', download: 'Classnote 2.1 Percentile AK.pdf', isAk: true },
        { label: 'Homework', href: 'materials/homework-2-1.pdf?v=20261130', download: 'Homework 2.1 Percentile.pdf', isHw: true, isAk: false },
        { label: '作业答案', href: 'materials/homework-2-1-ak.pdf?v=20261130', download: 'Homework 2.1 Percentile AK.pdf', isHw: true, isAk: true }
      ]
    },

    // Unit 1 · Analyzing Data（1.5 → 1.1）
    {
      id: 'u1-5-classwork',
      unit: 'unit-1',
      unitNum: 1,
      date: '1.5',
      kind: 'classwork',
      titleEn: 'Comparing Quantitative Data',
      titleZh: '多组定量数据分布比较与箱线图',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-1-5.pdf', download: 'Classnote 1.5 Comparing Quantitative Data.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-1-5-ak.pdf', download: 'Classnote 1.5 Comparing Quantitative Data AK.pdf', isAk: true }
      ]
    },
    {
      id: 'u1-4-classwork',
      unit: 'unit-1',
      unitNum: 1,
      date: '1.4',
      kind: 'classwork',
      titleEn: 'Measuring Variability',
      titleZh: '离散程度的度量（标准差与四分位距）',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-1-4.pdf', download: 'Classnote 1.4 Measuring Variability.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-1-4-ak.pdf', download: 'Classnote 1.4 Measuring Variability AK.pdf', isAk: true }
      ]
    },
    {
      id: 'u1-3-classwork',
      unit: 'unit-1',
      unitNum: 1,
      date: '1.3',
      kind: 'classwork',
      titleEn: 'Describing Quantitative Data',
      titleZh: '定量数据的分布描述',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-1-3.pdf', download: 'Classnote 1.3 Describing Quantitative Data.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-1-3-ak.pdf', download: 'Classnote 1.3 Describing Quantitative Data AK.pdf', isAk: true }
      ]
    },
    {
      id: 'u1-2-classwork',
      unit: 'unit-1',
      unitNum: 1,
      date: '1.2',
      kind: 'classwork',
      titleEn: 'Representing Categorical Data',
      titleZh: '分类数据的图表展示',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-1-2.pdf', download: 'Classnote 1.2 Representing Categorical Data.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-1-2-ak.pdf', download: 'Classnote 1.2 Representing Categorical Data AK.pdf', isAk: true }
      ]
    },
    {
      id: 'u1-1-classwork',
      unit: 'unit-1',
      unitNum: 1,
      date: '1.1',
      kind: 'classwork',
      titleEn: 'Analyzing Categorical Data',
      titleZh: '分类数据分析',
      desc: '课堂笔记与补充练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-1-1.pdf', download: 'Classnote 1.1 Analyzing Categorical Data Extra 2.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-1-1-ak.pdf', download: 'Classnote 1.1 Analyzing Categorical Data AK.pdf', isAk: true }
      ]
    },

    // Unit 4 · Collecting Data（4.9 → 4.1，第一阶段授课单元）
    {
      id: 'u4-9-classwork',
      unit: 'unit-4',
      unitNum: 4,
      date: '4.9',
      kind: 'classwork',
      titleEn: 'Scope of Inference',
      titleZh: '统计推断的适用范围（推广与因果）',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-4-9.pdf', download: 'Classnote 4.9 Scope of Inference.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-4-9-ak.pdf', download: 'Classnote 4.9 Scope of Inference AK.pdf', isAk: true }
      ]
    },
    {
      id: 'u4-8-classwork',
      unit: 'unit-4',
      unitNum: 4,
      date: '4.8',
      kind: 'classwork',
      titleEn: 'Inference and Experiments',
      titleZh: '实验结果与统计显著性初步推断',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-4-8.pdf', download: 'Classnote 4.8 Inference and Experiments.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-4-8-ak.pdf', download: 'Classnote 4.8 Inference and Experiments AK.pdf', isAk: true }
      ]
    },
    {
      id: 'u4-7-classwork',
      unit: 'unit-4',
      unitNum: 4,
      date: '4.7',
      kind: 'classwork',
      titleEn: 'Selecting an Experimental Design',
      titleZh: '完全随机、区组与配对实验设计',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-4-7.pdf', download: 'Classnote 4.7 Selecting an Experimental Design.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-4-7-ak.pdf', download: 'Classnote 4.7 Selecting an Experimental Design AK.pdf', isAk: true }
      ]
    },
    {
      id: 'u4-6-classwork',
      unit: 'unit-4',
      unitNum: 4,
      date: '4.6',
      kind: 'classwork',
      titleEn: 'Designing Experiments',
      titleZh: '实验设计基本原则（对照、随机、重复）',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-4-6.pdf', download: 'Classnote 4.6 Designing Experiments.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-4-6-ak.pdf', download: 'Classnote 4.6 Designing Experiments AK.pdf', isAk: true }
      ]
    },
    {
      id: 'u4-5-classwork',
      unit: 'unit-4',
      unitNum: 4,
      date: '4.5',
      kind: 'classwork',
      titleEn: 'Observational Studies and Experiments',
      titleZh: '观察性研究与控制实验',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-4-5.pdf', download: 'Classnote 4.5 Observational Studies and Experiments.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-4-5-ak.pdf', download: 'Classnote 4.5 Observational Studies and Experiments AK.pdf', isAk: true }
      ]
    },
    {
      id: 'u4-4-classwork',
      unit: 'unit-4',
      unitNum: 4,
      date: '4.4',
      kind: 'classwork',
      titleEn: 'Potential Problems with Sampling',
      titleZh: '抽样中的潜在偏差与问题',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-4-4.pdf', download: 'Classnote 4.4 Potential Problems with Sampling.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-4-4-ak.pdf', download: 'Classnote 4.4 Potential Problems with Sampling AK.pdf', isAk: true }
      ]
    },
    {
      id: 'u4-3-classwork',
      unit: 'unit-4',
      unitNum: 4,
      date: '4.3',
      kind: 'classwork',
      titleEn: 'Cluster and Systematic Samples',
      titleZh: '整群抽样与系统抽样',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-4-3.pdf', download: 'Classnote 4.3 Cluster and Systematic Samples.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-4-3-ak.pdf', download: 'Classnote 4.3 Cluster and Systematic Samples AK.pdf', isAk: true }
      ]
    },
    {
      id: 'u4-2-classwork',
      unit: 'unit-4',
      unitNum: 4,
      date: '4.2',
      kind: 'classwork',
      titleEn: 'Stratified Random Samples',
      titleZh: '分层随机抽样',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-4-2.pdf', download: 'Classnote 4.2 Stratified Random Samples.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-4-2-ak.pdf', download: 'Classnote 4.2 Stratified Random Samples AK.pdf', isAk: true }
      ]
    },
    {
      id: 'u4-1-classwork',
      unit: 'unit-4',
      unitNum: 4,
      date: '4.1',
      kind: 'classwork',
      titleEn: 'Simple Random Sample',
      titleZh: '简单随机抽样（SRS）',
      desc: '课堂笔记与练习 · 含完整答案（AK）',
      files: [
        { label: 'Classnotes', href: 'materials/classnote-4-1.pdf', download: 'Classnote 4.1 Simple Random Sample.pdf', isAk: false },
        { label: '课堂答案', href: 'materials/classnote-4-1-ak.pdf', download: 'Classnote 4.1 Simple Random Sample AK.pdf', isAk: true }
      ]
    }
  ],

  /**
   * 普通统计课程大纲（13 个教学单元，与课堂笔记与作业编号完全一致）
   */
  syllabus: [
    {
      unit: 'unit-1',
      unitNum: 1,
      title: 'Unit 1 · Analyzing Data',
      sub: '单变量数据分析与图形展示',
      lessons: [
        { code: '1.1', en: 'Analyzing Categorical Data', zh: '分类数据分析' },
        { code: '1.2', en: 'Representing Categorical Data', zh: '分类数据的图表展示' },
        { code: '1.3', en: 'Describing Quantitative Data', zh: '定量数据的分布描述' },
        { code: '1.4', en: 'Measuring Variability', zh: '离散程度的度量（标准差与四分位距）' },
        { code: '1.5', en: 'Comparing Quantitative Data', zh: '多组定量数据分布比较与箱线图' }
      ]
    },
    {
      unit: 'unit-2',
      unitNum: 2,
      title: 'Unit 2 · Modeling Data',
      sub: '数据位置、线性变换与正态分布建模',
      lessons: [
        { code: '2.1', en: 'Percentile', zh: '百分位数' },
        { code: '2.2', en: 'Location in a Distribution', zh: '分布中的相对位置与 z 分数' },
        { code: '2.3', en: 'Linear Transformations of Quantitative Data', zh: '定量数据的线性变换', simulatorId: 'normal-linear-transformation' },
        { code: '2.4', en: 'Normal Distributions and the Empirical Rule', zh: '正态分布与经验法则（68-95-99.7）', simulatorIds: ['die-roll', 'penny-toss', 'stopwatch'] },
        { code: '2.5', en: 'Normal Distribution Calculations', zh: '正态分布概率与分位数计算', simulatorId: 'normal-linear-transformation' }
      ]
    },
    {
      unit: 'unit-3',
      unitNum: 3,
      title: 'Unit 3 · Two-Variable Data',
      sub: '双变量数据、相关性与最小二乘回归',
      lessons: [
        { code: '3.1', en: 'Scatterplots', zh: '散点图与双变量关系描述', simulatorId: 'barbie-bungee' },
        { code: '3.2', en: 'Correlation', zh: '相关系数 r 的含义与性质' },
        { code: '3.3', en: 'Making Predictions', zh: '回归直线与预测' },
        { code: '3.4', en: 'Residual Plots', zh: '残差与残差图分析', simulatorId: 'lsrl-residual-plots' },
        { code: '3.5', en: 'Outliers, High-Leverage, and Influential Points', zh: '异常点、高杠杆点与强影响点' },
        { code: '3.6', en: 'Transforming Non-linear Data', zh: '非线性数据的变量变换' },
        { code: '3.7', en: 'Choosing the Best Model', zh: '模型拟合优度评估与最佳模型选择' }
      ]
    },
    {
      unit: 'unit-4',
      unitNum: 4,
      title: 'Unit 4 · Collecting Data',
      sub: '抽样方法、调查偏差与实验设计',
      lessons: [
        { code: '4.1', en: 'Simple Random Sample', zh: '简单随机抽样（SRS）' },
        { code: '4.2', en: 'Stratified Random Samples', zh: '分层随机抽样' },
        { code: '4.3', en: 'Cluster and Systematic Samples', zh: '整群抽样与系统抽样' },
        { code: '4.4', en: 'Potential Problems with Sampling', zh: '抽样中的潜在偏差与问题' },
        { code: '4.5', en: 'Observational Studies and Experiments', zh: '观察性研究与控制实验' },
        { code: '4.6', en: 'Designing Experiments', zh: '实验设计基本原则（对照、随机、重复）' },
        { code: '4.7', en: 'Selecting an Experimental Design', zh: '完全随机、区组与配对实验设计' },
        { code: '4.8', en: 'Inference and Experiments', zh: '实验结果与统计显著性初步推断' },
        { code: '4.9', en: 'Scope of Inference', zh: '统计推断的适用范围（推广与因果）' }
      ]
    },
    {
      unit: 'unit-5',
      unitNum: 5,
      title: 'Unit 5 · Probability',
      sub: '随机现象、模拟与概率运算规则',
      lessons: [
        { code: '5.1', en: 'Introducing Probability', zh: '随机性与概率入门', simulatorId: 'introducing-probability' },
        { code: '5.2', en: 'Simulation', zh: '用模拟实验估计概率', simulatorId: 'chance-arcade' },
        { code: '5.3', en: 'Rules for Probability', zh: '概率基本法则', simulatorId: 'candy-match' },
        { code: '5.4', en: 'The Addition Rule', zh: '概率加法公式与互斥事件' },
        { code: '5.5', en: 'Conditional Probability and Independence', zh: '条件概率与事件独立性' },
        { code: '5.6', en: 'Tree Diagrams', zh: '树状图与多阶段概率计算' }
      ]
    },
    {
      unit: 'unit-6',
      unitNum: 6,
      title: 'Unit 6 · Random Variables',
      sub: '离散/连续随机变量、二项分布与几何分布',
      lessons: [
        { code: '6.1', en: 'Discrete Random Variables', zh: '离散型随机变量及其期望、方差' },
        { code: '6.2', en: 'Continuous Random Variables', zh: '连续型随机变量与密度曲线' },
        { code: '6.3', en: 'Transforming Random Variables', zh: '随机变量的线性变换' },
        { code: '6.4', en: 'Combining Random Variables', zh: '随机变量的和与差运算' },
        { code: '6.5', en: 'Introduction to the Binomial Distribution', zh: '二项分布入门（BINS 条件）' },
        { code: '6.6', en: 'Parameters for Binomial Distributions', zh: '二项分布的均值与标准差' },
        { code: '6.7', en: 'Conditions for Inference', zh: '大样本正态近似条件' },
        { code: '6.8', en: 'The Geometric Distribution', zh: '几何分布' }
      ]
    },
    {
      unit: 'unit-7',
      unitNum: 7,
      title: 'Unit 7 · Sampling Distributions',
      sub: '抽样分布与中心极限定理',
      lessons: [
        { code: '7.1', en: 'Sampling Distributions', zh: '抽样分布的概念' },
        { code: '7.2', en: 'Bias and Variability', zh: '估计量的偏差与变异性' },
        { code: '7.3', en: 'Sample Proportions', zh: '样本比例的抽样分布' },
        { code: '7.4', en: 'Differences in Sample Proportions', zh: '两样本比例之差的抽样分布' },
        { code: '7.5', en: 'Sample Mean', zh: '样本均值的抽样分布' },
        { code: '7.6', en: 'The Central Limit Theorem', zh: '中心极限定理（CLT）' },
        { code: '7.7', en: 'Differences in Sample Means', zh: '两样本均值之差的抽样分布' }
      ]
    },
    {
      unit: 'unit-8',
      unitNum: 8,
      title: 'Unit 8 · Confidence Intervals for Proportions',
      sub: '总体比例的置信区间估计',
      lessons: [
        { code: '8.1', en: 'Interpreting a Confidence Interval', zh: '置信区间的解释' },
        { code: '8.2', en: 'Interpreting a Confidence Level', zh: '置信水平的含义' },
        { code: '8.3', en: 'Constructing a Confidence Interval for a Proportion', zh: '单样本比例置信区间的构造与条件' },
        { code: '8.4', en: 'Confidence Intervals for a Proportion', zh: '单样本比例置信区间应用与样本量计算' },
        { code: '8.5', en: 'Confidence Intervals for a Difference of Proportions', zh: '两总体比例之差的置信区间' }
      ]
    },
    {
      unit: 'unit-9',
      unitNum: 9,
      title: 'Unit 9 · Significance Tests for Proportions',
      sub: '总体比例的显著性检验与两类错误',
      lessons: [
        { code: '9.1', en: 'Introduction to Significance Tests', zh: '显著性检验与 p 值入门' },
        { code: '9.2', en: 'Significance and Type I Error', zh: '显著性水平 α 与第一类错误' },
        { code: '9.3', en: 'Significance Tests for a Proportion', zh: '单样本比例显著性检验' },
        { code: '9.4', en: 'Introduction to Significance Tests for a Difference of Proportions', zh: '两比例差检验的条件与假设设定' },
        { code: '9.5', en: 'Significance Tests for a Difference of Proportions', zh: '两样本比例之差显著性检验' },
        { code: '9.6', en: 'Type I and Type II Errors', zh: '第一类错误与第二类错误对比' },
        { code: '9.7', en: 'Power of a Test', zh: '检验功效（Power）及其影响因素' }
      ]
    },
    {
      unit: 'unit-10',
      unitNum: 10,
      title: 'Unit 10 · Confidence Intervals for Means',
      sub: '总体均值的 t 置信区间与配对估计',
      lessons: [
        { code: '10.1', en: 'Constructing a Confidence Interval for a Mean', zh: 't 分布与单样本均值置信区间构造' },
        { code: '10.2', en: 'Confidence Intervals for a Mean', zh: '单样本均值置信区间完整流程' },
        { code: '10.3', en: 'Confidence Intervals for a Difference of Means', zh: '两独立样本均值差置信区间' },
        { code: '10.4', en: 'Confidence Intervals for a Mean Difference', zh: '配对数据均值差的置信区间' }
      ]
    },
    {
      unit: 'unit-11',
      unitNum: 11,
      title: 'Unit 11 · Significance Tests for Means',
      sub: '总体均值的 t 检验与配对检验',
      lessons: [
        { code: '11.1', en: 'Introduction to Significance Tests for a Mean', zh: '单样本均值检验的条件与原理' },
        { code: '11.2', en: 'Significance Tests for a Mean', zh: '单样本均值显著性检验完整流程' },
        { code: '11.3', en: 'Introduction to Significance Tests for a Difference of Means', zh: '两独立样本均值差检验入门' },
        { code: '11.4', en: 'Significance Tests for a Difference of Means', zh: '两独立样本均值差显著性检验' },
        { code: '11.5', en: 'Significance Tests for a Mean Difference', zh: '配对数据均值差显著性检验' }
      ]
    },
    {
      unit: 'unit-12',
      unitNum: 12,
      title: 'Unit 12 · Chi-Square Tests',
      sub: '分类变量的卡方检验',
      lessons: [
        { code: '12.1', en: 'Introduction to Chi-Square Tests', zh: '卡方分布与期望频数入门' },
        { code: '12.2', en: 'Chi-Square Test for Goodness of Fit', zh: '卡方拟合优度检验' },
        { code: '12.3', en: 'Chi-Square Test for Homogeneity', zh: '卡方同质性检验' },
        { code: '12.4', en: 'Chi-Square Test for Independence', zh: '卡方独立性检验' }
      ]
    },
    {
      unit: 'unit-13',
      unitNum: 13,
      title: 'Unit 13 · Inference for Slope',
      sub: '线性回归斜率的置信区间与检验',
      lessons: [
        { code: '13.1', en: 'Sampling Distribution of Slope', zh: '回归斜率 b 的抽样分布与条件' },
        { code: '13.2', en: 'Confidence Intervals for Slope', zh: '回归斜率的置信区间' },
        { code: '13.3', en: 'Significance Tests for Slope', zh: '回归斜率的显著性检验' }
      ]
    }
  ]
};
