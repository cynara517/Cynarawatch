# CynaraWatch · 陈诗凡

[English](README.md) | **简体中文**

陈诗凡的中英文研究主页，包含 **我的评测、我的论文与会议、我的比赛和化学观测站**。现有仓库地址、数据接口、CLI 和监测技能继续可用。

[访问总站](https://cynara517.github.io/Cynarawatch/?lang=zh) · [我的评测](https://cynara517.github.io/Cynarawatch/benchmarks/index.html?lang=zh) · [我的论文与会议](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh) · [我的比赛](https://cynara517.github.io/Cynarawatch/competitions/index.html?lang=zh) · [化学观测站](https://cynara517.github.io/Cynarawatch/chemwatch.html?lang=zh)

运行 `python3 scripts/build_site.py` 生成共享导航与中英文页面。论文译文位于 `content/papers-translations.json`，中文叙述位于 `dist/papers/app.js`。论文图片保留各自来源许可，见 `dist/papers/assets/ATTRIBUTION.md`。

## 我的评测

在 DeltaScience v1.1 中，我在周庆国指导下设计的四道新题被正式收录。这一阶段，我将关注点从有机反应与分子设计进一步拓展至材料科学，探索科研智能体能否从有限的实验观测中反演三维晶体结构，并对不同候选结构作出可靠的科学判断。

| DeltaScience v1.1 收录 | 题目 | 模型表现 |
| --- | --- | --- |
| [CHEM-011](https://deltascience.bohrium.com/questions/CHEM-011) · CSF-4 | 双底物手性配体设计与构型反转对照的进攻偏好预测 | [查看成绩](https://cynara517.github.io/Cynarawatch/benchmarks/chem-011.html?lang=zh) |
| [MAT-006](https://deltascience.bohrium.com/questions/MAT-006) · CSF-6 | 从粉末 X 射线衍射图求解同一有机分子的两种无水晶型 | [查看成绩](https://cynara517.github.io/Cynarawatch/benchmarks/mat-006.html?lang=zh) |
| [MAT-007](https://deltascience.bohrium.com/questions/MAT-007) · CSF-7 | 由单条粉末衍射谱重建分子晶体的三维堆积结构 | [查看成绩](https://cynara517.github.io/Cynarawatch/benchmarks/mat-007.html?lang=zh) |
| [MAT-008](https://deltascience.bohrium.com/questions/MAT-008) · CSF-8 | 分子晶体候选结构排序与实验多晶型识别 | [查看成绩](https://cynara517.github.io/Cynarawatch/benchmarks/mat-008.html?lang=zh) |

[DeltaScience v1.1 官方报告](https://deltascience.bohrium.com/report) · [成绩快照](dist/benchmarks/archive/2026-12-24-v1.1-model-scores.json) · 每题 13 组模型与 Harness，每组 5 轮。

<details>
<summary>DeltaScience v1.0 · 化学题设计笔记与聚变物理合作</summary>

[我的评测](https://cynara517.github.io/Cynarawatch/benchmarks/index.html?lang=zh) 保留了 C-01、CSF-1、CSF-2、CSF-3 四篇化学题设计笔记，记录科研灵感、工具、验收标准和模型表现。[我参与的四道聚变物理题](https://cynara517.github.io/Cynarawatch/benchmarks/index.html?lang=zh#collaborations) 为 B01、LH-1、LH-2、LH-3。我的工作包括适配 Harbor 任务结构、完善评分器、核验真值与满分参考解，以及参照 Terminal-Bench-Science 设计防作弊检查。

v1.0 化学题沿用 [2026-11-25 的原站成绩](dist/benchmarks/archive/2026-11-27-model-scores.json)，保存于 2026-11-27。未出分轮次不计入均分。

</details>

## 我的论文与会议

| 期刊 | 年份 | 论文 |
| --- | --- | --- |
| Information Fusion | 2026 | [融合 ODE 动力学的生物制药过程预测](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#work/ode) |
| IEEE Transactions on Instrumentation and Measurement | 2026 | [复杂批次生化过程的 AI 研究与数据共享](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#work/accessible) |
| Expert Systems with Applications | 2026 | [PALM · 工业发酵时间序列的阶段感知建模](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#work/palm) · **已录用** |
| Expert Systems with Applications | 2025 | [门控 GWNet 与过程质量预测](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#work/gwnet) |
| Applied Soft Computing | 2025 | [生物制药过程软测量网络](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#work/softsensor) |
| IEEE Internet of Things Journal | 2025 | [多智能体强化学习与任务卸载](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#work/multiagent) |
| 自动化应用 | 2021 | [基于织物传感器的睡眠检测系统](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#undergraduate/sleep) |
| Frontiers in Psychology | 2021 | [退役运动员的运动干预与运动恐惧](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#undergraduate/exercise) |
| Mathematical Problems in Engineering | 2021 | [重庆国际马拉松赛事评价指标体系](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#undergraduate/marathon) |

| 会议或暑校 | 年份 | 参与情况 |
| --- | --- | --- |
| IEEE ICPADS | 2026 | 会议论文 · [Bio-Process Safeguard](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#work/safeguard) |
| [IEEE BIBM](https://biod.whu.edu.cn/bibm2025/) | 2025 | [参会听讲](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#conferences) · 武汉 · 生物信息学与生物医学专题报告 |
| [慕尼黑大学 MDA](https://www.lmu.de/en/study/all-degrees-and-programs/programs-for-international-visiting-students/munich-international-summer-university/summer-academies/artificial-intelligence-ai-and-machine-learning/) | 2024 | [暑期学习](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#conferences) · 慕尼黑 · 巩固机器学习基础，参与金融项目 |
| CAMMIC | 2022 | 会议论文 · [基于 SVM 和 BA-SVM 的亚洲大黄蜂轨迹追踪](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#undergraduate/hornets) |
| ISPP | 2022 | 会议论文 · [开运算与 Softmax-BP 人脸识别](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=zh#undergraduate/face) |

## 我的比赛

玻尔三场比赛的榜单截图摄于 2026 年 12 月 4 日。点击各项参赛作品，可查看设计流程和原始界面。

| 比赛 | 成绩 | 参赛作品 |
| --- | --- | --- |
| [科学场景 Harness 优化赛 · 第二阶段](https://play.bohrium.com/competition/harness) | **第 5 名**，共 42 人上榜，平均得分 0.467369 / 1 | [Chem harness · C15](https://cynara517.github.io/Cynarawatch/competitions/index.html?lang=zh#chem-harness) |
| [科学领航大师赛 · 内部出题赛](https://play.bohrium.com/questions/authoring-competition) | **第 20 名**，共 31 人上榜，综合质量分 67.8714 / 100 | [多尺度非晶硅构型生成题](https://cynara517.github.io/Cynarawatch/competitions/index.html?lang=zh#science-pilot) |
| [科研 Agent Harness 优化赛 · 文献研撰第一期](https://play.bohrium.com/competition/science-reliability) | 暂无个人排名 | [文献检索、证据记录与引用核对](https://cynara517.github.io/Cynarawatch/competitions/index.html?lang=zh#literature-harness) |
| [科学数据标注大赛](https://www.bohrium.com/competitions/53854561357?tab=introduce) | **铜奖** | [RXNParadigm 参赛设计](https://cynara517.github.io/Cynarawatch/competitions/index.html?lang=zh#rxnparadigm) · [在线应用](https://rxnparadigm-7m55hf6bdtp8ufctedt9po.streamlit.app/) · [源码](https://github.com/cynara517/RXNParadigm) |
| [2025 中国高校计算机大赛—智能交互创新赛](https://www.sc.sdu.edu.cn/info/1033/5243.htm) | 参赛作品 | [SCI 大救星 · 科研智能体设计](https://cynara517.github.io/Cynarawatch/competitions/index.html?lang=zh#sci-rescue) · [扣子作品页](https://www.coze.cn/store/agent/7500567196163702795?bot_id=true) |

<details>
<summary>查看 Chem harness 的第 5 名榜单截图与架构</summary>

![玻尔第二阶段官方榜单，陈诗凡第 5 名](dist/competitions/assets/harness-2026-12-04.png)

```mermaid
flowchart TD
    A["Harbor 适配器 · 读取题目与交付要求"] --> B["离线经验库 · 匹配方法和脚本"]
    B --> C["智能体执行循环"]
    C <-->|选择工具并返回结果| D["模型网关 · DeepSeek V4.1 Flash"]
    C <-->|运行计算并读回日志| E["任务工作环境"]
    C --> F["核对答案与交付文件"]
    F -->|缺项| C
    F -->|完成| G["平台独立评分"]
```

[查看官方排行榜](https://play.bohrium.com/leaderboard?c=harness&ch=harness-45c4688b)

</details>

## ChemWatch 工具与数据

**公开的化学数据集与 benchmark 目录，以及可嵌入你自己 AI 的监测 skill。**

[打开网页](https://cynara517.github.io/Cynarawatch/?lang=zh) · [公开目录 JSON](https://cynara517.github.io/Cynarawatch/data/catalog.json) · [智能体技能](skills/chemwatch-monitor/SKILL.md)

浏览网页、安装工具、读取目录都无需 ChatGPT 或 GitHub 登录。CLI只依赖Python 3.10+标准库；你的AI负责理解报告，运行和调度由你选择的harness或本地watcher承担。

## 一行安装 CLI + skill

macOS / Linux，安装到当前用户，不需要sudo：

```sh
curl -fsSL https://cynara517.github.io/Cynarawatch/install.sh | sh -s -- --agent codex
```

安装内容：`~/.local/bin/chemwatch` CLI、`~/.local/share/chemwatch/chemwatch-monitor`运行时，以及`~/.agents/skills/chemwatch-monitor` skill链接。Codex可发现标准SKILL.md；若未显示，请刷新skills或重启客户端。[Codex skills文档](https://learn.chatgpt.com/docs/build-skills)

对于DeepSeek Harness或其他支持Agent Skills的AI，把实际加载的skills根目录传给安装器。例如使用项目级标准目录：

```sh
curl -fsSL https://cynara517.github.io/Cynarawatch/install.sh | sh -s -- --skill-dir ./.agents/skills
```

不同harness的技能目录与调度能力可能不同；使用该harness实际支持的目录。安装器不会更改模型提供商、API key或无关配置。它验证技能包SHA-256，并拒绝覆盖不属于它的同名skill或CLI。

安装后，在AI里说：

> 使用 chemwatch-monitor，每天监测逆合成、偶联与杂环、青霉素和红霉素生产相关的数据集与benchmark。有新条目、来源变化或检查失败时报告并附原始来源，无变化保持安静。

也可以让AI先读取本仓库的`skills/chemwatch-monitor/SKILL.md`，识别自己支持的skills路径，再执行安装命令。

## 直接用CLI监测

如果`~/.local/bin`已在PATH上，下面可以省略该前缀。

```sh
~/.local/bin/chemwatch list --topic retrosynthesis --json
~/.local/bin/chemwatch follow --topic retrosynthesis --topic coupling --topic bioprocess
~/.local/bin/chemwatch check --json
~/.local/bin/chemwatch watch --background --interval 86400
~/.local/bin/chemwatch watch --status
~/.local/bin/chemwatch watch --stop
```

`follow`保存订阅并建立首次基线；`check`检查一次；`watch`是实际的本地后台进程。仅安装skill或保存网页偏好不会启动监测。watcher需要电脑开机，未注册开机服务；要在关机时继续监测，可使用harness云端调度或自己的GitHub Actions订阅工作流。

多个topic按“或”匹配：`chemistry-ai`, `retrosynthesis`, `coupling`, `materials`, `yield`, `free-energy`, `selectivity`, `bioactivity`, `bioprocess`, `penicillin`, `erythromycin`。

默认公开源来自本GitHub仓库，包含新增目录条目。也可指定自己的JSON源：

```sh
~/.local/bin/chemwatch sync --source https://cynara517.github.io/Cynarawatch/data/catalog.json --topic yield --probe --json
```

状态、订阅、待发邮件和JSON/Markdown报告保存在`${XDG_STATE_HOME:-~/.local/state}/chemwatch/`，与工作目录无关。使用`follow --config /absolute/path/subscription.json`可管理独立订阅；check/watch使用同一`--config`。

第一次只建立基线，不把所有历史条目当作新发现。没有变化不创建新报告、默认不输出；带`--json`始终返回结构化状态。目录新增、元数据变化、移出订阅范围、上游revision变化分别报告。仓库提交变化不自动等于数据记录增长。API失败保留上次成功版本。

退出码：0成功；1目录/配置读取失败；2部分探测或邮件失败。GitHub匿名API有额度，可选`GITHUB_TOKEN`提高额度。HTTPS失败应修复本机证书或正确设置SSL_CERT_FILE，不应关闭验证。

## 可选邮件

在订阅者的运行环境设置`CHEMWATCH_SMTP_HOST`、`CHEMWATCH_SMTP_FROM`，必要时设置`CHEMWATCH_SMTP_USER`、`CHEMWATCH_SMTP_PASSWORD`。默认STARTTLS/587；可用`CHEMWATCH_SMTP_MODE=ssl`与`CHEMWATCH_SMTP_PORT=465`。

```sh
~/.local/bin/chemwatch follow --topic erythromycin --email you@example.com
~/.local/bin/chemwatch watch --background
```

只有显式指定邮箱才会发变化邮件。初始基线不发；失败报告保留待重试。SMTP响应丢失仍可能重复投递，Message-ID保持稳定。

云端个人订阅见`templates/subscribe.yml`：复制到你自己仓库的`.github/workflows/subscribe.yml`，修改主题和公开源，配置自己的SMTP Secrets，再启用其schedule。状态通过Actions cache保存。安装者无需向本项目提供邮箱密码。

## 公开站点如何更新

`.github/workflows/refresh-and-publish.yml`在main推送、手动运行，以及每天02:00 UTC（北京时间10:00）执行：测试 → 来源探测 → 保存真实快照 → 打包skill → 发布GitHub Pages。

已登记的来源分别监测 DeltaScience 公开化学题单、GitHub 数据路径或仓库提交、Hugging Face 数据集修订，以及 Zenodo 存档版本与校验和。新资源收录仍需人工核验；编辑`scripts/build_catalog.py`并运行它。目录按family_id统计数据集家族，benchmark套件与持续数据库单列；保留记录的原单位。

在新fork中使用时，在Settings → Pages选择GitHub Actions。将公开源与安装器地址改为自己的仓库；此项目没有网站账户系统，也没有私有平台托管依赖。

### 本次目录补充（2026-11-27）

新增 `chemistry-ai`（化学推理与智能体）专题，支持网页筛选、CLI订阅和每日发现检索。补入 ChemBench、ChemIQ、ChemToolBench、CompChemBench、OPRD-target、ChemInsight，以及 [DeltaScience](https://deltascience.bohrium.com/)。每项的年份依据、版本口径与原始来源均保存在目录中；ChemInsight目前仅核实论文，独立数据下载和许可待确认。

DeltaScience按一个套件统计。每天读取官方公开页面的题单，按主分类“化学”筛选，发布 [逐题快照](dist/data/deltascience.json)，并监测题号、标题、方向等元数据变化。该口径不覆盖所有跨学科化学标签；不会把一道题算成一个数据集或benchmark。页面解析失败时保留上次成功快照并标记错误。任务数据下载和许可需逐题核实。

自动刷新不等于自动收录所有新benchmark：每日任务更新来源观测和待审核线索，正式目录仍由原始论文/作者资源核验后加入。发现检索有关键词和取样限制，不保证全领域无遗漏。

## 本地开发与验证

编辑 `content/benchmarks.json` 后运行 `python3 scripts/build_site.py` 生成静态页面。页面引用本地 `dist/i18n.js`，支持离线浏览；论文外链需要联网。对 TBS 的描述是方法和标准上的参照，不代表官方收录或认证。不会分发题包、隐藏答案、原始轨迹或内部审查材料。

```sh
python3 scripts/build_catalog.py
python3 scripts/refresh.py
python3 scripts/package.py
python3 -m unittest discover -s tests -v
python3 -m http.server 8888 --directory dist
```

打开http://localhost:8888。网页静态，无前端构建依赖。`scripts/package.py`将根目录CLI复制进自包含skill，生成技能ZIP、SHA-256清单、完整源码包与站点安装器。根目录`chemwatch.py`是运行时源码。

当前计数与逐项证据见 [公开目录](dist/data/catalog.json)。已覆盖逆合成、C–C/C–N/C–H与杂环实验、材料评估、自由能、选择性、药物活性及工业青霉素/红霉素。IndPenSim是100批工业规模模拟；EFP是406批真实工业生产数据。C–O/C–S/C–B专用集和分离纯化等数据待补，不将覆盖缺口伪装成全领域数量。

### 历史时间线

首页可按指标与专题切换累计、年度和对数视图。每个点可查数值与来源。[历史序列 JSON](dist/data/timeseries.json) 与建站以来的 [收录快照](dist/data/history.json) 分开发布。

| 指标 | 日期及计量方式 |
| --- | --- |
| 数据集家族、benchmark 套件 | 据本目录最早已核实的论文或公开版本年份回溯，家族或套件计一次。尚未收录的资源不会出现在曲线上。 |
| Materials Cloud 数据集 DOI | 按 DataCite 仓库标识 ethz.marvel 和 Dataset 类型统计每年发表的 DOI，逐年相加与整库总数核对。一个研究的不同版本可能分别有 DOI。[仓库说明](https://archive.materialscloud.org/about) |
| CSD 晶体结构 | 按 CCDC 统计表中的文献发表年。1965 年前的 4,045 条为合并基数，年度图从 1965 年开始。末两年带部分数据标记。[官方统计表](https://www.ccdc.cam.ac.uk/media/CSD-Publication-Year-Statistics-2026.pdf) |
| ChEMBL 活性记录 | 从 release notes 取准备日期、activities 总数，逐年选择最后版本。只计算相邻年份的净差，缺测保持空值，订正可带来负值。[EMBL-EBI 版本档案](https://ftp.ebi.ac.uk/pub/databases/chembl/ChEMBLdb/releases/) |

每日发布任务重新统计 Materials Cloud 的各年份，扫描 ChEMBL 新版本并校验当年 CSD 统计文件。更换 CSD 版本时使用 pdftotext 或 pypdf 解析表格。采集异常会在历史 JSON 中标记，同时保留上次成功观测。论文版及镜像可提供年代或修订证据，一个来源对应的候选数不作为新增资源数。

### OpenReview 公开投稿

每天通过 OpenReview API 2 与旧会场使用的 API 1 按题名检索，分页读取全部命中，核对主帖身份与投稿邀请，去除审稿、评论和外部文献导入；自由能及抗生素生产等主题另查化学或发酵上下文。每个公开投稿 forum ID 在总量中计一次，主题之间允许重叠。曲线按投稿记录创建日期 cdate（UTC）归年，odate 单列为首次公开日期；无创建日期的记录只保留在明细。场次文字按来源照录，同一作品跨会场投稿可有多个主帖。API 或分页异常时保留上次完整快照。读者可逐条复核 [检索词、查询与投稿明细](dist/data/openreview.json)。投稿不会自动改变资源家族数、评估套件数或实验记录数。

### 新资源线索

每日对 10 个专题分别查询 OpenReview、Europe PMC、Crossref、GitHub 和 Hugging Face，发布每个平台各专题最近一批待审核线索。Europe PMC 与 Crossref 查询限近 365 天。Europe PMC 按发表日期排序，Crossref 从相关度前 30 条中筛选题名再按日期排序；仓库和数据卡按更新时间取样，按关键词筛选后每组最多展示 5 项。每组附实际查询、最后成功时间与失败状态。完整查询与结果见 [发现记录](dist/data/discovery.json)，已核验资源另存入目录。论文检索覆盖受 Europe PMC 学科范围影响，历史盘点还使用出版社、作者与数据存档。

本目录提供资源元数据与链接，不分发原始化学实验数据；各来源许可独立核实，软件许可不自动用于数据。

代码MIT许可。设计受[Scaling Biology](https://wconnell.github.io/scaling-bio/)启发，独立实现。
