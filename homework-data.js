/* AP Statistics 作业与小测清单（Single Source of Truth）
 *
 * 【如何新增或更新 AP 作业（无需修改 homework.html 或 styles.css）】
 * 1. 将 PDF 放进 materials/homework/（建议小写连字符命名，如 1201-u3-ci-mean.pdf、1201-u3-ci-mean_AK.pdf）
 * 2. 在下方 items 数组最前面（或对应单元位置）添加/修改一条对象即可；
 *    顶部总数、单元筛选计数、单元份数、搜索索引全部自动生成。
 *
 * 字段说明：
 *   unit:         所属单元 id（需匹配上方 units 数组，如 "unit-3"；新单元先在 units 顶部加一条）
 *   date:         日期徽章，如 "11/29"
 *   kind:         "ap"（AP Classroom） | "extra"（补充练习） | "quiz"（小测）
 *   titleEn:      英文标题
 *   titleZh:      中文标题
 *   desc:         副标题/说明
 *   updated:      仅最新一批设为 true。发布时清除旧批次的 updated 和 updatedLabel。
 *   updatedLabel: （可选）高亮徽章文案，如 "新作业 · 11/29" 或 "答案更新 · 12/01"
 *   files:        文件数组，每项 { label, href, download, isAk? }
 *                 - 作业/练习/试卷不写 isAk（或 isAk: false）
 *                 - 答案/评分标准加 isAk: true（自动排右侧答案列）
 *   sim:          （可选）配套在线工具 { label, primary: { text, href }, secondary?: { text, href, download } }
 */

window.MG_AP_HOMEWORK = {
  updatedAt: "2026-12-30",

  units: [
    { id: "unit-3", title: "Unit 3", sub: "抽样分布与比例推断" },
    { id: "unit-2", title: "Unit 2", sub: "概率、随机变量与分布" },
    { id: "unit-1", title: "Unit 1", sub: "单变量数据探索与实验设计" }
  ],

  items: [
    // Unit 3 · 抽样分布与比例推断
    {
      unit: "unit-3",
      date: "12/30",
      kind: "ap",
      titleEn: "1230 U3-4 New Year Homework",
      titleZh: "Unit 3–4 元旦作业",
      desc: "25 道选择题 · 请于 1 月 3 日 23:55 前将答卷上传至 ManageBac",
      updated: true,
      updatedLabel: "新作业 · 12/30",
      files: [
        { label: "作业", href: "materials/homework/1230-u3-4-new-year-homework.pdf?v=a7c57ca13caf", download: "1230 U3-4 New Year Homework.pdf" }
      ]
    },
    {
      unit: "unit-3",
      date: "12/30",
      kind: "quiz",
      titleEn: "Quiz 4 Part 1",
      titleZh: "Unit 3–4 第四次小测 · 在线部分",
      desc: "按老师通知输入姓名和班级码。点击「进入考试」后立即开始计时。",
      updated: true,
      updatedLabel: "在线小测 · 12/30",
      files: [],
      sim: {
        label: "在线小测",
        primary: { text: "打开小测", href: "extras/ap-quiz.html" }
      }
    },
    {
      unit: "unit-3",
      date: "12/29",
      kind: "extra",
      titleEn: "Which Inference Procedure? Online Practice",
      titleZh: "Unit 3–4 推断方法选择 · 在线作业",
      desc: "输入姓名和班级码，连续答对 10 题即完成。成绩会自动上传，上传失败时可导出 PDF 交给老师。",
      updated: true,
      updatedLabel: "在线作业 · 12/29",
      files: [],
      sim: {
        label: "在线练习",
        primary: { text: "开始作业", href: "extras/inference-procedure-quiz.html" }
      }
    },
    {
      unit: "unit-3",
      date: "12/28",
      kind: "extra",
      titleEn: "Which Inference Procedure?",
      titleZh: "Unit 3–4 推断方法选择",
      desc: "10 道练习 · 5 道置信区间与 5 道假设检验",
      files: [
        { label: "练习", href: "materials/homework/1228-u3-4-choosing-the-inference-procedure.pdf", download: "1228 U3-4 choosing the inference procedure.pdf" },
        { label: "答案（AK）", href: "materials/homework/1228-u3-4-choosing-the-inference-procedure-ak.pdf", download: "1228 U3-4 choosing the inference procedure_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-3",
      date: "12/25",
      kind: "ap",
      titleEn: "1225 U3 Test for sample mean",
      titleZh: "总体均值假设检验",
      desc: "单样本、双样本与配对 t 检验 · 25 道选择题",
      files: [
        { label: "作业", href: "materials/homework/1225-u3-test-for-sample-mean.pdf", download: "1225 U3 Test for sample mean.pdf" },
        { label: "答案（AK）", href: "materials/homework/1225-u3-test-for-sample-mean-ak.pdf?v=7cdf4c93f483", download: "1225 U3 Test for sample mean_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-3",
      date: "12/23",
      kind: "ap",
      titleEn: "1223 U3 CI for sample mean",
      titleZh: "总体均值置信区间",
      desc: "均值估计、抽样分布与区间解释 · 22 道选择题",
      files: [
        { label: "作业", href: "materials/homework/1223-u3-ci-for-sample-mean.pdf", download: "1223 U3 CI for sample mean.pdf" }
      ]
    },
    {
      unit: "unit-3",
      date: "12/18",
      kind: "ap",
      titleEn: "1218 U3 Test Summary",
      titleZh: "比例假设检验综合练习",
      desc: "单总体与双总体比例检验、两类错误与检验功效 · 20 道选择题",
      files: [
        { label: "作业", href: "materials/homework/1218-u3-test-summary.pdf", download: "1218 U3 Test Summary.pdf" },
        { label: "答案（AK）", href: "materials/homework/1218-u3-test-summary-ak.pdf?v=50a39946", download: "1218 U3 Test Summary_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-3",
      date: "12/16",
      kind: "quiz",
      titleEn: "Quiz 3 · Make-up",
      titleZh: "第三次小测补考",
      desc: "20 道选择题（MCQ）与 3 道自由回答题（FRQ）合卷 · 90 分钟",
      updated: true,
      updatedLabel: "补考卷 · 12/29",
      files: [
        { label: "补考试卷", href: "materials/homework/1216-quiz3-makeup.pdf", download: "AP Statistics Quiz 3 Make-up 2026-12-16.pdf" }
      ]
    },
    {
      unit: "unit-3",
      date: "12/11",
      kind: "ap",
      titleEn: "1211 U3 Significance Test + Errors",
      titleZh: "显著性检验与两类错误",
      desc: "单总体比例检验、第一类与第二类错误、检验功效 · 20 道选择题",
      files: [
        { label: "作业", href: "materials/homework/1211-u3-significance-test-errors.pdf", download: "1211 U3 Significance Test + Errors.pdf" },
        { label: "答案（AK）", href: "materials/homework/1211-u3-significance-test-errors-ak.pdf?v=1acb20b0", download: "1211 U3 Significance Test + Errors_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-3",
      date: "12/04",
      kind: "quiz",
      titleEn: "Quiz 3",
      titleZh: "第三次小测",
      desc: "选择题与自由回答题",
      files: [
        { label: "MCQ 试卷", href: "materials/homework/1204-quiz3-mcq.pdf", download: "AP_Stat_Quiz3_MC_Booklet_2026-12-04.pdf" },
        { label: "MCQ 答案", href: "materials/homework/1204-quiz3-mcq-key.pdf", download: "AP_Stat_Quiz3_MC_Answer_Key_2026-12-04.pdf", isAk: true },
        { label: "FRQ 试卷", href: "materials/homework/1204-quiz3-frq.pdf", download: "AP_Stat_Quiz3_FRQ_Booklet_2026-12-03.pdf" },
        { label: "FRQ 答案与解析", href: "materials/homework/1204-quiz3-frq-solutions.pdf", download: "AP_Stat_Quiz3_FRQ_Solution_Manual_2026-12-03.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-3",
      date: "12/02",
      kind: "ap",
      titleEn: "Significance Test for a Population Proportion",
      titleZh: "总体比例的显著性检验",
      desc: "单总体比例的假设检验",
      files: [
        { label: "作业", href: "materials/homework/1202-u3-significance-test-for-population-proportion.pdf", download: "1202 U3 significance test for population proportion.pdf" },
        { label: "答案（AK）", href: "materials/homework/1202-u3-significance-test-for-population-proportion-ak.pdf", download: "1202 U3 significance test for population proportion_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-3",
      date: "11/29",
      kind: "ap",
      titleEn: "Confidence Interval for a Sample Proportion",
      titleZh: "样本比例的置信区间",
      desc: "AP Classroom 作业 · 样本比例的置信区间 · MCQ",
      files: [
        { label: "作业", href: "materials/homework/1127-u3-ci-of-sample-proportion.pdf", download: "1127 U3 CI of sample proportion.pdf" },
        { label: "答案（AK）", href: "materials/homework/1127-u3-ci-of-sample-proportion-ak.pdf", download: "1127 U3 CI of sample proportion_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-3",
      date: "11/25",
      kind: "extra",
      titleEn: "Sampling Distributions FRQ 2",
      titleZh: "抽样分布自由作答题（二）",
      desc: "补充练习 · 抽样分布 · FRQ · 课堂练习",
      files: [
        { label: "练习", href: "materials/homework/1125-frq-practice-sampling-distributions-2.pdf", download: "1125 U2 FRQ practice_sampling distributions 2.pdf" },
        { label: "答案（AK）", href: "materials/homework/1125-frq-practice-sampling-distributions-2_AK.pdf", download: "1125 U2 FRQ practice_sampling distributions 2_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-3",
      date: "11/23",
      kind: "extra",
      titleEn: "Sampling Distributions FRQ",
      titleZh: "抽样分布自由作答题",
      desc: "补充练习 · 抽样分布 · FRQ",
      files: [
        { label: "练习", href: "materials/homework/1123-frq-practice-sampling-distributions.pdf", download: "1123 U2 FRQ practice_sampling distributions.pdf" },
        { label: "答案（AK）", href: "materials/homework/1123-frq-practice-sampling-distributions_AK.pdf", download: "1123 U2 FRQ practice_sampling distributions_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-3",
      date: "11/20",
      kind: "extra",
      titleEn: "Sample Proportions FRQ",
      titleZh: "样本比例自由作答题",
      desc: "补充练习 · 单个样本比例与两个样本比例之差",
      files: [
        { label: "练习", href: "materials/homework/1120-sample-proportions-frq.pdf", download: "AP统计样本比例FRQ练习_2026-11-20.pdf" },
        { label: "答案（AK）", href: "materials/homework/1120-sample-proportions-frq_AK.pdf", download: "1120 U2 FRQ practice_sample proportions_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-3",
      date: "11/20",
      kind: "extra",
      titleEn: "Sampling Simulator Workbook",
      titleZh: "抽样分布模拟器练习册",
      desc: "补充练习 · 用四个模拟器探索比例、均值及其差的抽样分布",
      files: [
        { label: "练习", href: "materials/homework/1120-sampling-simulator-workbook.pdf", download: "抽样分布模拟器练习册_2026-11-20_学生版.pdf" },
        { label: "答案（AK）", href: "materials/homework/1120-sampling-simulator-workbook_AK.pdf", download: "1120 U2 sampling distribution simulator workbook_AK.pdf", isAk: true }
      ],
      sim: {
        label: "在线工具",
        primary: { text: "打开模拟器", href: "sampling/proportion.html?v=20261127-ka3" }
      }
    },
    {
      unit: "unit-3",
      date: "11/14",
      kind: "ap",
      titleEn: "Sampling Distributions",
      titleZh: "抽样分布",
      desc: "AP Classroom 作业 · 抽样分布、中心极限定理与概率模型 · MCQ",
      files: [
        { label: "作业", href: "materials/homework/1114-u2-sampling-distribution.pdf", download: "1114_U2_sampling_distribution_TB_papersaver.pdf" },
        { label: "答案（AK）", href: "materials/homework/1114-u2-sampling-distribution-ak.pdf", download: "1114 U2 sampling distribution_AK.pdf", isAk: true }
      ]
    },

    // Unit 2 · 概率、随机变量与分布
    {
      unit: "unit-2",
      date: "11/16",
      kind: "extra",
      titleEn: "2019 FRQ 6: Sampling Distribution",
      titleZh: "2019 年第 6 题 · 抽样分布",
      desc: "补充练习 · 历年 AP FRQ（2019 FRQ6）· 抽样分布 · (a)–(e)",
      files: [
        { label: "练习", href: "materials/homework/1116-2019-frq6-sampling-distribution.pdf", download: "1116 U2 2019 FRQ6 sampling distribution.pdf" },
        { label: "答案（AK）", href: "materials/homework/1116-2019-frq6-sampling-distribution_AK.pdf", download: "1116 U2 2019 FRQ6 sampling distribution_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-2",
      date: "10/30",
      kind: "ap",
      titleEn: "Random Variables & the Binomial Distribution",
      titleZh: "随机变量与二项分布",
      desc: "AP Classroom 作业 · 随机变量与二项分布",
      files: [
        { label: "作业", href: "materials/homework/1030-random-variable-binomial-distribution.pdf", download: "1030 U2 random variable+binomial distribution.pdf" },
        { label: "答案（AK）", href: "materials/homework/1030-random-variable-binomial-distribution_AK.pdf", download: "1030 U2 random variable+binomial distribution_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-2",
      date: "10/23",
      kind: "quiz",
      titleEn: "Quiz 2",
      titleZh: "第二次小测",
      desc: "第二次小测 · MCQ & FRQ",
      files: [
        { label: "MCQ 试卷", href: "materials/homework/1023-quiz2_MCQ.pdf", download: "AP_Stat_Quiz2_MCQ_2026-10-23.pdf" },
        { label: "MCQ 答案", href: "materials/homework/1023-quiz2_MCQ_AK.pdf", download: "1023 Quiz2_MCQ_AK.pdf", isAk: true },
        { label: "FRQ 试卷", href: "materials/homework/1023-quiz2_FRQ.pdf", download: "AP_Stat_Quiz2_FRQ_Booklet_2026-10-22.pdf" },
        { label: "FRQ 评分标准", href: "materials/homework/1023-quiz2_FRQ_SG.pdf", download: "AP_Stat_Quiz2_FRQ_Scoring_Guide_2026-10-22.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-2",
      date: "10/21",
      kind: "extra",
      titleEn: "Probability FRQ",
      titleZh: "概率自由作答题",
      desc: "补充练习 · 概率 · FRQ",
      files: [
        { label: "练习", href: "materials/homework/1021-frq-probability.pdf", download: "1021 FRQ practice_prabability.pdf" },
        { label: "答案（AK）", href: "materials/homework/1021-frq-probability_AK.pdf", download: "1021 FRQ practice_prabability_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-2",
      date: "10/20",
      kind: "ap",
      titleEn: "Mutually Exclusive & Independent Events",
      titleZh: "互斥事件与独立事件",
      desc: "AP Classroom 作业 · 互斥与独立事件 · MCQ",
      files: [
        { label: "作业", href: "materials/homework/1020-mutually-exclusive-independence.pdf", download: "1020 U2 mutually exclusive and indep.pdf" },
        { label: "答案（AK）", href: "materials/homework/1020-mutually-exclusive-independence_AK.pdf", download: "1020 U2 mutually exclusive and indep._AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-2",
      date: "10/14",
      kind: "ap",
      titleEn: "Intro to Probability",
      titleZh: "概率入门",
      desc: "AP Classroom 作业 · 概率入门",
      files: [
        { label: "作业", href: "materials/homework/1014-intro-to-probability.pdf", download: "1014 U2 intro to probability.pdf" },
        { label: "答案（AK）", href: "materials/homework/1014-intro-to-probability_AK.pdf", download: "1014 U2 intro to probability_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-2",
      date: "10/09",
      kind: "ap",
      titleEn: "Normal Distribution",
      titleZh: "正态分布",
      desc: "AP Classroom 作业 · 正态分布",
      files: [
        { label: "作业", href: "materials/homework/1009-normal-distribution.pdf", download: "1009 U2 normal distribution.pdf" },
        { label: "答案（AK）", href: "materials/homework/1009-normal-distribution_AK.pdf", download: "1009 U2 normal distribution_AK.pdf", isAk: true }
      ]
    },

    // Unit 1 · 单变量数据探索与实验设计
    {
      unit: "unit-1",
      date: "10/10",
      kind: "quiz",
      titleEn: "Quiz 1",
      titleZh: "第一次小测",
      desc: "第一次小测 · MCQ & FRQ",
      files: [
        { label: "试卷", href: "materials/homework/1010-quiz1.pdf", download: "1010 quiz1.pdf" },
        { label: "MCQ 答案", href: "materials/homework/1010-quiz1_MCQ_AK.pdf", download: "1010 quiz1_MCQ_AK.pdf", isAk: true },
        { label: "FRQ 评分标准", href: "materials/homework/1010-quiz1_FRQ_SG.pdf", download: "1010 quiz1_FRQ_SG.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-1",
      date: "10/01",
      kind: "extra",
      titleEn: "National Day FRQ",
      titleZh: "国庆自由作答题练习",
      desc: "补充练习 · FRQ",
      files: [
        { label: "练习", href: "materials/homework/1001-frq-practice.pdf", download: "1001 国庆🇨🇳 FRQ practice.pdf" },
        { label: "答案（AK）", href: "materials/homework/1001-frq-practice_AK.pdf", download: "1001 国庆🇨🇳 FRQ practice_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-1",
      date: "09/30",
      kind: "extra",
      titleEn: "Quantitative Data & Experiments",
      titleZh: "定量数据与实验设计",
      desc: "补充练习 · 定量数据与实验设计",
      files: [
        { label: "练习", href: "materials/homework/0930-practice.pdf", download: "0930 quantitative data and experiment practicedf.pdf" },
        { label: "答案（AK）", href: "materials/homework/0930-practice_AK.pdf", download: "0930 quantitative data and experiment practicedf_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-1",
      date: "09/28",
      kind: "extra",
      titleEn: "Boeing 757: Experiment Design",
      titleZh: "波音 757 实验设计练习",
      desc: "补充练习 · 实验设计 · 课堂练习",
      files: [
        { label: "练习", href: "materials/homework/0928-boeing-757.pdf", download: "0928 practice ✈️ Boeing 757.pdf" },
        { label: "答案（AK）", href: "materials/homework/0928-boeing-757_AK.pdf", download: "0928 practice ✈️ Boeing 757_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-1",
      date: "09/23",
      kind: "extra",
      titleEn: "Magic6 Class Practice",
      titleZh: "Magic6 课堂练习",
      desc: "补充练习 · Magic6 · 课堂练习",
      files: [
        { label: "练习", href: "materials/homework/0923-magic6.pdf", download: "0923 Magic6 class practice.pdf" },
        { label: "答案（AK）", href: "materials/homework/0923-magic6_AK.pdf", download: "0923 Magic6 class practice_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-1",
      date: "09/23",
      kind: "ap",
      titleEn: "Mid-Autumn Experiment MCQ",
      titleZh: "中秋实验设计选择题",
      desc: "AP Classroom 作业 · 实验设计 · MCQ",
      files: [
        { label: "作业", href: "materials/homework/0923.pdf", download: "0923 中秋 🥮U1 experiment MCQ.pdf" },
        { label: "答案（AK）", href: "materials/homework/0923_AK.pdf", download: "0923 中秋 🥮U1 experiment MCQ_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-1",
      date: "09/18",
      kind: "extra",
      titleEn: "Exploring Data FRQ",
      titleZh: "探索数据自由作答题",
      desc: "补充练习 · 探索数据 · FRQ 练习",
      files: [
        { label: "练习", href: "materials/homework/0918-practice.pdf", download: "0918 exploring data FRQ practice.pdf" },
        { label: "答案（AK）", href: "materials/homework/0918-practice_AK.pdf", download: "0918 exploring data FRQ practice_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-1",
      date: "09/16",
      kind: "ap",
      titleEn: "Sampling & Surveys MCQ",
      titleZh: "抽样与调查选择题",
      desc: "AP Classroom 作业 · 抽样与调查 · MCQ",
      files: [
        { label: "作业", href: "materials/homework/0916.pdf", download: "0916 U1 sampling and surveys MCQ.pdf" },
        { label: "答案（AK）", href: "materials/homework/0916_AK.pdf", download: "0916 U1 sampling and surveys MCQ_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-1",
      date: "09/09",
      kind: "ap",
      titleEn: "Quantitative Variables MCQ",
      titleZh: "定量变量选择题",
      desc: "AP Classroom 作业 · 定量变量 · MCQ",
      files: [
        { label: "作业", href: "materials/homework/0909.pdf", download: "0909 U1 quantitative variable MCQ.pdf" },
        { label: "答案（AK）", href: "materials/homework/0909_AK.pdf", download: "0909 U1 quantitative variable MCQ_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-1",
      date: "09/07",
      kind: "ap",
      titleEn: "Quantitative Data FRQ",
      titleZh: "定量数据自由作答题",
      desc: "AP Classroom 作业 · 定量数据 · FRQ",
      files: [
        { label: "作业", href: "materials/homework/0907.pdf", download: "0907 U1 quantitative data FRQ.pdf" },
        { label: "答案（AK）", href: "materials/homework/0907_AK.pdf", download: "0907 U1 quantitative data FRQ_AK.pdf", isAk: true }
      ]
    },
    {
      unit: "unit-1",
      date: "09/04",
      kind: "ap",
      titleEn: "Categorical Data",
      titleZh: "分类数据",
      desc: "AP Classroom 作业 · 分类数据",
      files: [
        { label: "作业", href: "materials/homework/0904.pdf", download: "0904 U1 categorical data.pdf" },
        { label: "答案（AK）", href: "materials/homework/0904_AK.pdf", download: "0904 U1 categorical data_AK.pdf", isAk: true }
      ]
    }
  ]
};
