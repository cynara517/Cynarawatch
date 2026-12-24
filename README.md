# CynaraWatch · Shifan Chen

**English** | [简体中文](README.zh-CN.md)

A bilingual home for **My Benchmarks**, **My Papers and Conferences**, **My Competitions** and **ChemWatch**. The existing repository URL, data feeds, CLI and monitoring skill remain available.

[Visit CynaraWatch](https://cynara517.github.io/Cynarawatch/?lang=en) · [My Benchmarks](https://cynara517.github.io/Cynarawatch/benchmarks/index.html?lang=en) · [My Papers and Conferences](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en) · [My Competitions](https://cynara517.github.io/Cynarawatch/competitions/index.html?lang=en) · [ChemWatch](https://cynara517.github.io/Cynarawatch/chemwatch.html?lang=en)

Build the shared navigation and bilingual pages with `python3 scripts/build_site.py`. Paper translations are maintained in `content/papers-translations.json`; Chinese stories live in `dist/papers/app.js`. Third-party paper figures retain their source licenses; see `dist/papers/assets/ATTRIBUTION.md`.

## My Benchmarks

DeltaScience v1.1 includes four new tasks I designed under the guidance of Qingguo Zhou. I expanded my focus from organic reactions and molecular design to materials science, exploring whether scientific agents can reconstruct three-dimensional crystal structures from limited experimental observations and reliably assess competing candidate structures.

| DeltaScience v1.1 | Task | Model scores |
| --- | --- | --- |
| [CHEM-011](https://deltascience.bohrium.com/questions/CHEM-011) · CSF-4 | Chiral ligand design for two substrates and prediction of attack preferences under configuration inversion | [View scores](https://cynara517.github.io/Cynarawatch/benchmarks/chem-011.html?lang=en) |
| [MAT-006](https://deltascience.bohrium.com/questions/MAT-006) · CSF-6 | Solving two anhydrous polymorphs of one organic molecule from powder X-ray diffraction patterns | [View scores](https://cynara517.github.io/Cynarawatch/benchmarks/mat-006.html?lang=en) |
| [MAT-007](https://deltascience.bohrium.com/questions/MAT-007) · CSF-7 | Reconstructing three-dimensional molecular crystal packing from a single powder diffraction pattern | [View scores](https://cynara517.github.io/Cynarawatch/benchmarks/mat-007.html?lang=en) |
| [MAT-008](https://deltascience.bohrium.com/questions/MAT-008) · CSF-8 | Ranking molecular crystal structures and identifying experimentally observed polymorphs | [View scores](https://cynara517.github.io/Cynarawatch/benchmarks/mat-008.html?lang=en) |

[DeltaScience v1.1 report](https://deltascience.bohrium.com/report) · [Score snapshot](dist/benchmarks/archive/2026-12-24-v1.1-model-scores.json) · 13 model and harness combinations, five runs per task.

<details>
<summary>DeltaScience v1.0 · Chemistry notes and fusion physics contributions</summary>

[My benchmarks](https://cynara517.github.io/Cynarawatch/benchmarks/index.html?lang=en) includes four chemistry design notes (C-01, CSF-1, CSF-2 and CSF-3) covering research inspiration, tools, verification and model performance. I also contributed to [four fusion physics tasks](https://cynara517.github.io/Cynarawatch/benchmarks/index.html?lang=en#collaborations) (B01, LH-1, LH-2 and LH-3). I adapted them to Harbor, refined the verifiers, checked the ground truth and full-reward reference solutions, and designed anti-cheating checks using the Terminal-Bench-Science rubric.

The v1.0 chemistry tables retain the [25 November 2026 scores](dist/benchmarks/archive/2026-11-27-model-scores.json), archived on 27 November. Pending rounds are excluded from the mean.

</details>

## My Papers and Conferences

| Journal | Year | Paper |
| --- | --- | --- |
| Information Fusion | 2026 | [ODE-aware learning for biopharmaceutical forecasting](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#work/ode) |
| IEEE Transactions on Instrumentation and Measurement | 2026 | [Accessible AI for batch biochemical processes](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#work/accessible) |
| Expert Systems with Applications | 2026 | [PALM · Phase-aware time series modeling for fermentation](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#work/palm) · **Accepted** |
| Expert Systems with Applications | 2025 | [Gate-based GWNet for process quality prediction](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#work/gwnet) |
| Applied Soft Computing | 2025 | [Soft sensing for biopharmaceutical processes](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#work/softsensor) |
| IEEE Internet of Things Journal | 2025 | [Multiagent reinforcement learning for task offloading](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#work/multiagent) |
| Automation Application | 2021 | [Sleep monitoring with textile sensors](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#undergraduate/sleep) |
| Frontiers in Psychology | 2021 | [Exercise and kinesiophobia in a retired athlete](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#undergraduate/exercise) |
| Mathematical Problems in Engineering | 2021 | [Evaluating the Chongqing International Marathon](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#undergraduate/marathon) |

| Conference or summer school | Year | My participation |
| --- | --- | --- |
| IEEE ICPADS | 2026 | Conference paper · [Bio-Process Safeguard](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#work/safeguard) |
| [IEEE BIBM](https://biod.whu.edu.cn/bibm2025/) | 2025 | [Attendee](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#conferences) · Wuhan · Talks on bioinformatics and biomedicine |
| [LMU Munich · MDA](https://www.lmu.de/en/study/all-degrees-and-programs/programs-for-international-visiting-students/munich-international-summer-university/summer-academies/artificial-intelligence-ai-and-machine-learning/) | 2024 | [Summer school](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#conferences) · Munich · Applied machine learning to finance projects |
| CAMMIC | 2022 | Conference paper · [Tracking Asian giant hornets with SVM and BA-SVM](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#undergraduate/hornets) |
| ISPP | 2022 | Conference paper · [Face recognition with Softmax-BP](https://cynara517.github.io/Cynarawatch/papers/index.html?lang=en#undergraduate/face) |

## My Competitions

The three Bohrium leaderboards were captured on 4 December 2026. Each competition entry links to its design and original screenshots.

| Competition | Result | My entry |
| --- | --- | --- |
| [Scientific Harness Optimization · Phase 2](https://play.bohrium.com/competition/harness) | **5th of 42**, mean reward 0.467369 / 1 | [Chem harness · C15](https://cynara517.github.io/Cynarawatch/competitions/index.html?lang=en#chem-harness) |
| [Science Pilot · Internal task-authoring competition](https://play.bohrium.com/questions/authoring-competition) | **20th of 31**, task quality 67.8714 / 100 | [Multiscale amorphous-silicon benchmark](https://cynara517.github.io/Cynarawatch/competitions/index.html?lang=en#science-pilot) |
| [Research Agent Harness Optimization · Literature track, round 1](https://play.bohrium.com/competition/science-reliability) | No published rank | [Literature retrieval, evidence and citation checks](https://cynara517.github.io/Cynarawatch/competitions/index.html?lang=en#literature-harness) |
| [Scientific Data Annotation Competition](https://www.bohrium.com/competitions/53854561357?tab=introduce) | **Bronze award** | [RXNParadigm design](https://cynara517.github.io/Cynarawatch/competitions/index.html?lang=en#rxnparadigm) · [Live app](https://rxnparadigm-7m55hf6bdtp8ufctedt9po.streamlit.app/) · [Source](https://github.com/cynara517/RXNParadigm) |
| [2025 China Collegiate Computing Contest · Intelligent Interaction Innovation](https://www.sc.sdu.edu.cn/info/1033/5243.htm) | Competition entry | [SCI Research Assistant · Agent design](https://cynara517.github.io/Cynarawatch/competitions/index.html?lang=en#sci-rescue) · [Project on Coze (Chinese)](https://www.coze.cn/store/agent/7500567196163702795?bot_id=true) |

<details>
<summary>See the fifth-place Chem harness result and architecture</summary>

![Official phase 2 leaderboard with Shifan Chen in fifth place](dist/competitions/assets/harness-2026-12-04.png)

```mermaid
flowchart TD
    A["Harbor adapter · Read task and deliverables"] --> B["Offline library · Retrieve methods and scripts"]
    B --> C["Agent execution loop"]
    C <-->|Request next tool action| D["Model gateway · DeepSeek V4.1 Flash"]
    C <-->|Run computations and read logs| E["Task workspace"]
    C --> F["Check answer and required files"]
    F -->|Missing items| C
    F -->|Complete| G["Independent platform scoring"]
```

[View the official leaderboard](https://play.bohrium.com/leaderboard?c=harness&ch=harness-45c4688b)

</details>

## ChemWatch tools and data

**A public catalog of chemical datasets and benchmarks, with a portable monitoring CLI and Agent Skill for your own AI.**

[Website](https://cynara517.github.io/Cynarawatch/?lang=en) · [Public catalog JSON](https://cynara517.github.io/Cynarawatch/data/catalog.json) · [Agent Skill](skills/chemwatch-monitor/SKILL.md)

Browsing the website, installing the tools and reading the catalog require no ChatGPT or GitHub account. The CLI uses only the Python 3.10+ standard library. Your AI interprets reports; your chosen harness or the local watcher handles execution and scheduling.

## Install the CLI and skill

On macOS / Linux, install for the current user without sudo:

```sh
curl -fsSL https://cynara517.github.io/Cynarawatch/install.sh | sh -s -- --agent codex
```

This installs the CLI at `~/.local/bin/chemwatch`, the runtime at `~/.local/share/chemwatch/chemwatch-monitor`, and a skill link at `~/.agents/skills/chemwatch-monitor`. If the skill does not appear in Codex, refresh skills or restart the client. See the [Codex skills documentation](https://learn.chatgpt.com/docs/build-skills).

For DeepSeek Harness or another Agent Skills-compatible AI, pass the skills directory actually used by that harness. For example, a project-level directory:

```sh
curl -fsSL https://cynara517.github.io/Cynarawatch/install.sh | sh -s -- --skill-dir ./.agents/skills
```

Skill paths and scheduling capabilities vary by harness. The installer does not change your model provider, API keys or unrelated configuration. It verifies the skill archive's SHA-256 checksum and refuses to overwrite an unrelated skill or CLI with the same name.

After installation, ask your AI:

> Use chemwatch-monitor to check chemistry reasoning benchmarks, retrosynthesis, coupling and heterocycles, and penicillin and erythromycin production datasets daily. Report new entries, source changes or failed checks with original-source links. Stay quiet when nothing changes.

You can also ask your AI to read `skills/chemwatch-monitor/SKILL.md`, identify its supported skill directory, and run the appropriate installation command.

## Monitor from the CLI

You can omit `~/.local/bin/` if it is already on your PATH.

```sh
~/.local/bin/chemwatch list --topic chemistry-ai --json
~/.local/bin/chemwatch follow --topic chemistry-ai --topic retrosynthesis --topic bioprocess
~/.local/bin/chemwatch check --json
~/.local/bin/chemwatch watch --background --interval 86400
~/.local/bin/chemwatch watch --status
~/.local/bin/chemwatch watch --stop
```

`follow` saves a subscription and establishes its first baseline; `check` runs once; `watch` starts a real local background process. Installing the skill or saving website preferences alone does not start monitoring. The watcher requires your computer to stay on and does not register a startup service. To monitor while your computer is off, use a harness's cloud scheduler or your own GitHub Actions subscription workflow.

Multiple topics match with OR: `chemistry-ai`, `retrosynthesis`, `coupling`, `materials`, `yield`, `free-energy`, `selectivity`, `bioactivity`, `bioprocess`, `penicillin`, `erythromycin`.

The default public source comes from this repository and includes newly reviewed catalog entries. You can also use another catalog JSON source:

```sh
~/.local/bin/chemwatch sync --source https://cynara517.github.io/Cynarawatch/data/catalog.json --topic yield --probe --json
```

State, subscriptions, pending emails and JSON/Markdown reports are stored under `${XDG_STATE_HOME:-~/.local/state}/chemwatch/`, independently of your working directory. Use `follow --config /absolute/path/subscription.json` for a separate subscription, and pass the same `--config` to `check` and `watch`.

The first run establishes a baseline without reporting every historical entry as new. Unchanged runs create no new report and are quiet by default; `--json` always returns structured status. New entries, metadata changes, entries leaving the subscription and upstream revisions are reported separately. Repository commits do not automatically mean more data records. API failures retain the last successful revision.

Exit codes: 0 for success, 1 for catalog/configuration failure, and 2 for partial probe or email failures. An optional `GITHUB_TOKEN` increases the GitHub API allowance. Fix your local certificates or set `SSL_CERT_FILE` correctly if HTTPS verification fails; do not disable verification.

## Optional email

Set `CHEMWATCH_SMTP_HOST` and `CHEMWATCH_SMTP_FROM` in the subscriber's environment, plus `CHEMWATCH_SMTP_USER` and `CHEMWATCH_SMTP_PASSWORD` if required. The default is STARTTLS on port 587; use `CHEMWATCH_SMTP_MODE=ssl` and `CHEMWATCH_SMTP_PORT=465` for implicit TLS.

```sh
~/.local/bin/chemwatch follow --topic erythromycin --email you@example.com
~/.local/bin/chemwatch watch --background
```

Change emails are sent only when an email address is explicitly configured. The initial baseline sends no email. Failed delivery remains pending for retry. A lost SMTP response can still cause a duplicate delivery; the Message-ID remains stable.

For personal cloud subscriptions, copy `templates/subscribe.yml` into your own repository's `.github/workflows/subscribe.yml`, set the topics and public source, configure your own SMTP Secrets, and enable its schedule. State is retained through Actions cache. You do not need to share email credentials with this project.

## How the public site updates

`.github/workflows/refresh-and-publish.yml` runs on pushes to `main`, manual dispatch and daily at 02:00 UTC (10:00 China Standard Time). It runs tests, probes sources, saves real observations, packages the skill and publishes GitHub Pages. Reviewed catalog changes are built locally and committed with their source. Scheduled runs may start later than the configured time.

Registered sources monitor DeltaScience's public chemistry task catalog, GitHub repository or data-path commits, Hugging Face dataset revisions, and Zenodo archive versions and checksums. New resources still require source review: edit `scripts/build_catalog.py` and run it. Dataset families are deduplicated by `family_id`; benchmark suites and ongoing databases are counted separately. Original record units are preserved.

For a fork, select GitHub Actions in Settings → Pages and update the public-source and installer URLs. The project has no website account system or private hosting dependency.

### Catalog additions — November 27, 2026

The new `chemistry-ai` topic covers chemistry reasoning and agents across website filters, CLI subscriptions and daily discovery searches. Additions include ChemBench, ChemIQ, ChemToolBench, CompChemBench, OPRD-target, ChemInsight and [DeltaScience](https://deltascience.bohrium.com/). Each catalog entry records its original sources, date evidence and version/count caveats. ChemInsight is currently verified from its paper; a separate data download and data license remain unconfirmed.

DeltaScience counts as one suite. Daily monitoring reads the official public task table, selects the primary Chemistry category, publishes a [per-task snapshot](dist/data/deltascience.json), and detects changes to task IDs, titles and research directions. This scope does not include every cross-disciplinary chemistry tag. Individual tasks are not counted as separate datasets or benchmark suites. Parsing failures retain the last successful snapshot and expose an error. Task downloads and licenses require per-task verification.

Automatic refresh does not automatically admit every new benchmark. Daily jobs refresh observations and discovery candidates; admission to the reviewed catalog requires checking original papers or author resources. Keyword searches and bounded sampling cannot guarantee complete coverage.

## Local development and validation

Edit `content/benchmarks.json` and run `python3 scripts/build_site.py` to regenerate the static pages. The portfolio shares the main site's language preference and can be read offline; external papers still require an internet connection. Only curated design notes and public metadata are included.

```sh
python3 scripts/build_catalog.py
python3 scripts/refresh.py
python3 scripts/package.py
python3 -m unittest discover -s tests -v
python3 -m http.server 8888 --directory dist
```

Open [localhost:8888](http://localhost:8888). The site is static, with no frontend build dependencies. `scripts/package.py` copies the root CLI into the self-contained skill and generates the skill ZIP, SHA-256 manifest, source toolkit and website installer. `chemwatch.py` at the repository root is the runtime source of truth.

See the [catalog](dist/data/catalog.json) for current counts and item-level evidence. Coverage includes chemistry reasoning and agents, retrosynthesis, C–C/C–N/C–H and heterocycle experiments, materials evaluation, free energy, selectivity, bioactivity and industrial penicillin/erythromycin production. IndPenSim contains 100 industrial-scale simulated batches; EFP contains 406 real industrial production batches. Dedicated C–O/C–S/C–B and separation/purification datasets remain coverage gaps.

### Historical timelines

The website supports cumulative, annual and logarithmic views by metric and topic, with values and sources for each point. [Historical series](dist/data/timeseries.json) and [catalog coverage snapshots](dist/data/history.json) are published separately.

| Metric | Dates and counting method |
| --- | --- |
| Dataset families and benchmark suites | Reconstructed from the earliest verified paper or public-release year in this catalog, counting each family or suite once. Resources not yet cataloged are absent. Entries with only a first-verification year explicitly state this limitation. |
| Materials Cloud dataset DOIs | Annual publication counts from DataCite for repository identifier `ethz.marvel` and type Dataset, reconciled against the repository total. Different versions can have separate DOIs. [Archive documentation](https://archive.materialscloud.org/about). |
| CSD crystal structures | Literature publication year from CCDC's statistics. The 4,045 pre-1965 entries form a combined baseline; annual views start in 1965. The final two years are marked partial. [Official statistics](https://www.ccdc.cam.ac.uk/media/CSD-Publication-Year-Statistics-2026.pdf). |
| ChEMBL activity records | Preparation dates and activity totals from release notes, using the final release per year. Annual changes use adjacent years only; gaps remain missing and corrections may be negative. [EMBL-EBI release archive](https://ftp.ebi.ac.uk/pub/databases/chembl/ChEMBLdb/releases/). |

Daily publishing refreshes Materials Cloud's annual counts, scans new ChEMBL releases and checks the current-year CSD statistics file. CSD PDF updates use `pdftotext` or `pypdf` to parse the table. Failures are recorded in the historical JSON while retaining the previous successful observation. Papers and mirrors may establish dates or revisions; search candidate counts do not represent new resources.

### Public OpenReview submissions

Daily title searches use OpenReview API 2 and API 1 for older venues, reading all result pages. Root-post and submission-invitation checks exclude reviews, comments and imported external references. Ambiguous topics also require chemistry or fermentation context. Each public forum ID counts once overall; topic memberships may overlap.

Curves use the submission record's creation date (`cdate`, UTC); `odate` is shown separately as the first-public date. Records without a creation date remain in the detailed list only. Venue text is preserved from the source. The same work submitted to different venues may have multiple forums. API or pagination failures retain the previous complete snapshot. Inspect [queries and submission records](dist/data/openreview.json) to audit the data. Submissions do not automatically increase dataset-family, benchmark-suite or experimental-record counts.

### Discovery candidates

Daily searches cover 10 topics across OpenReview, Europe PMC, Crossref, GitHub and Hugging Face. Europe PMC and Crossref searches cover the past 365 days. Europe PMC sorts by publication date; Crossref filters titles from the top 30 relevance results and then sorts by date. Repository and dataset-card searches sample recently updated results, apply keyword filters and show at most five candidates per group.

Each group includes its actual query, last successful timestamp and error status. [Discovery JSON](dist/data/discovery.json) contains full queries and results; reviewed resources belong in the catalog. Europe PMC coverage is constrained by its subject scope. Historical review also uses publishers, authors and data archives.

This catalog distributes resource metadata and links, not raw chemical experimental data. Verify each source's data license separately: a software license does not automatically cover its datasets.

Code is MIT-licensed. Design inspired by [Scaling Biology](https://wconnell.github.io/scaling-bio/), independently implemented.
