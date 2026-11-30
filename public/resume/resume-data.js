/* ============================================================================
   ★ 简历内容配置（修改文本请直接编辑本文件）★
   ----------------------------------------------------------------------------
   1. zh = 中文版（默认），en = English 版，结构完全一致；
   2. links = 中英文共用外链；
   3. 邮箱与手机号以 XOR + Base64 密文存储（emailCipher / phoneCipher），
      仅在点击「联系我」或打印导出 PDF 时于浏览器端解密，源码中无明文。
   ============================================================================ */

window.RESUME_DATA = {
  "links": {
    "github": "https://github.com/eJayYoung",
    "autoTranslateConverter": "https://github.com/eJayYoung/auto-translate-converter",
    "dshSight": "https://github.com/ericfetch/dsh-sight",
    "vux": "https://github.com/airyland/vux",
    "uxcore": "https://github.com/uxcore/uxcore",
    "saltUi": "https://github.com/salt-ui/saltui"
  },
  "contactKey": [
    101,
    74,
    97,
    121,
    82,
    101,
    115,
    117,
    109,
    101,
    50,
    48,
    50,
    54,
    33
  ],
  "emailCipher": "ACAAAA0cHAADAnIBBAUPBiUM",
  "phoneCipher": "VH1SVGJVSk1AVAUDAQ==",
  "zh": {
    "htmlLang": "zh-CN",
    "title": "杨逸杰 · 资深全栈开发工程师 · 个人简历",
    "metaDesc": "杨逸杰的个人简历：10 年开发经验的资深全栈开发工程师（前端 / AI 应用方向），具备多端应用、Node.js BFF、Python AI 服务与 Java 后端全栈交付能力。",
    "ui": {
      "langSwitch": "EN",
      "githubBtn": "GitHub",
      "contactBtn": "联系我",
      "contactTitle": "联系我",
      "modalHint": "为防止联系方式被爬虫抓取，点击眼睛图标可随时解密查看或重新隐藏：",
      "emailLabel": "电子邮箱",
      "phoneLabel": "联系电话",
      "showContact": "点击解密显示",
      "hideContact": "点击加密隐藏",
      "copyBtn": "复制",
      "mailBtn": "发邮件",
      "callBtn": "拨打",
      "copiedEmail": "邮箱已复制到剪贴板",
      "copiedPhone": "手机号已复制到剪贴板",
      "printBtn": "导出 PDF",
      "featuredBadge": "代表项目"
    },
    "header": {
      "name": "杨逸杰",
      "role": "资深全栈开发工程师 · 前端 / AI 应用方向",
      "tagline": "以业务约束划清系统边界，用全栈工程交付可靠 AI 应用。",
      "summary": "10 年互联网研发经验，前端出身，具备多端应用、Node.js BFF、Java 业务后端与 Python AI 服务研发经验。擅长结合业务约束划分客户端、业务服务与模型的职责，处理复杂交互、流程编排、模型输出约束与状态一致性等工程问题；有组件复用、性能优化及自动化测试体系建设经验。",
      "meta": [
        "10 年开发经验",
        "杭州",
        "Web / 小程序 / Flutter / AI 全栈"
      ]
    },
    "about": {
      "title": "核心优势",
      "cards": [
        {
          "icon": "layers",
          "title": "多端与全栈闭环交付",
          "desc": "前端出身，贯通 Web / 小程序 / Flutter、Node.js BFF、Python AI 服务与 Java 业务后端，能独立推进复杂系统落地。"
        },
        {
          "icon": "cpu",
          "title": "AI 系统边界与防幻觉",
          "desc": "明确模型生成、业务规则与人工审核职责，在医疗问诊与 AIGC 创作中落地受控词表、RAG 提取、断点恢复与计费保护。"
        },
        {
          "icon": "zap",
          "title": "高可靠架构与稳定性",
          "desc": "落地 5+ BFF 减少前端请求 60%、首屏耗时降 30%；搭建 10+ 应用 E2E 体系使 P1 故障率同比降 50%，重构上线零故障。"
        },
        {
          "icon": "lightbulb",
          "title": "AI 研发提效与工程规范",
          "desc": "将部署、打包、DDD 基线沉淀为跨仓复用 Agent Skill，结合 Spec-Driven / OpenSpec 规格与自动化测试约束 AI 产出。"
        }
      ]
    },
    "skills": {
      "title": "技术能力",
      "groups": [
        {
          "name": "前端与多端",
          "items": [
            "TypeScript",
            "React / Vue 3",
            "微信小程序",
            "Flutter",
            "具备通用组件库与复杂交互工作台研发经验"
          ]
        },
        {
          "name": "AI 应用工程",
          "items": [
            "Agent 编排与工具调用",
            "长会话状态管理与中断恢复",
            "RAG 检索增强",
            "结构化输出约束",
            "多模态模型统一接入",
            "MCP 协议集成与工具扩展"
          ]
        },
        {
          "name": "后端与数据",
          "items": [
            "Node.js / NestJS / Koa",
            "Python / FastAPI",
            "Java / Spring Boot / MyBatis",
            "MySQL / PostgreSQL / Redis",
            "具备 BFF 接口聚合",
            "服务分层",
            "状态持久化",
            "分布式锁与幂等控制等研发经验"
          ]
        },
        {
          "name": "工程化与 AI 研发提效",
          "items": [
            "Coding Agent 与 Skill 扩展",
            "规格驱动开发（Spec-Driven / OpenSpec）",
            "E2E（CodeceptJS / BDD）/ CI/CD",
            "Docker",
            "Prometheus / Grafana"
          ]
        }
      ]
    },
    "projects": {
      "title": "重点项目",
      "items": [
        {
          "name": "AI 问诊｜中医智能问诊平台",
          "period": "2026.01 - 至今",
          "role": "核心全栈开发 · 合偶平方",
          "featured": true,
          "desc": "负责患者端（微信小程序）、医生端（Flutter）、运营后台及 Java / Python 服务的核心研发。覆盖信息采集、智能问诊、舌面照望诊、AI 处方草稿生成与医生审核、医生直接开方，以及微信支付、药房分发与物流推送等问诊与购药履约全流程。",
          "bullets": [
            "AI 处方草稿约束：针对模型自由生成处方的风险，通过知识库检索与模型选案匹配参考案例，由代码提取药味与剂量组装草稿；无匹配或解析失败时转医生填写，草稿经医生审核后发布。",
            "问诊流程与工具控制：将信息采集、症状问诊、深入问诊与辨证答疑收敛至统一工具调用循环；按会话状态动态开放工具并校验执行前置条件，防止模型跳过采集、提前辨证或重复开方。",
            "人机协同与业务校验：Java 后端维护支付、就诊人归属与处方审核状态，支持 AI 草稿审核与医生直接开方；以草稿版本校验防止旧内容覆盖，发布前核验审核状态、医生签名与药房信息，明确模型辅助与医生确认边界。"
          ],
          "tags": [
            "微信小程序",
            "Flutter",
            "Java / Spring Boot",
            "Python / FastAPI",
            "Agent Runtime",
            "RAG",
            "VLM / ASR"
          ]
        },
        {
          "name": "framecore｜AIGC 影视创作平台",
          "period": "2026.06 - 至今",
          "role": "全栈研发 · 合偶平方",
          "featured": false,
          "desc": "参与 AIGC 影视创作平台研发，负责无限画布、多模型接入与节点串联生成能力，支持通过节点连线组织文本、图像等素材并生成视频。",
          "bullets": [
            "节点串联与视频生成：按连线提取上游文本与图像，作为下游提示词上下文与参考素材，串联文本、图像至视频的生成链路；通过实时事件回写节点进度、生成结果与失败信息。",
            "多模型接入与参数适配：对接不同供应商生成模型，按模型能力动态适配可用选项、生成参数、参考素材与输入校验，支持在节点内切换模型并发起生成。",
            "无限画布与节点交互：基于 React Flow 与 Zustand 实现节点创建、拖拽布局、画布缩放及撤销重做；统一维护节点与连线状态，校验连接方向与重复连线等规则。"
          ],
          "tags": [
            "React",
            "React Flow",
            "NestJS",
            "PostgreSQL",
            "Redis",
            "Agent Harness",
            "AIGC"
          ]
        },
        {
          "name": "dsh-sight｜Figma MCP 开源插件",
          "period": "2026.08 - 至今",
          "role": "核心开发 · 合偶平方",
          "featured": false,
          "desc": "面向 DeepSeek Harness 开发 Figma MCP 扩展，集成 figma-ui-mcp 与 Figwright，通过本地桥接让模型读取设计稿、获取代码生成上下文，并创建或修改 Figma 画布节点。",
          "bullets": [
            "读写权限隔离：将只读入口 figma-read 与可写入口 figma-ui 拆为独立 MCP 服务；读取侧通过工具白名单限制画布写操作，写入侧基于 figma-ui-mcp 提供改稿能力。",
            "读取双引擎：支持 figma-ui-mcp 的设计结构、样式与 SVG 读取，以及 Figwright 面向本地代码仓的组件、设计变量和图标映射，满足读取设计与复用工程实现两类需求；切换读取引擎后通过 MCP 通知刷新工具列表。",
            "多文件写入路由：补充文件会话标识透传与目标文件绑定，修复代理模式下路由标识丢失的问题；多文件未指定目标、目标失联或文件名有歧义时拒绝写入，降低跨文件误写风险。"
          ],
          "tags": [
            "TypeScript",
            "MCP SDK",
            "Figma Desktop",
            "Figwright",
            "D2C"
          ]
        }
      ]
    },
    "experience": {
      "title": "工作经历",
      "items": [
        {
          "period": "2026.01 - 2026.12",
          "company": "合偶平方（北京）科技有限公司",
          "role": "全栈开发工程师",
          "bullets": [
            "AI 应用与工具研发：负责 AI 问诊多端应用、业务后端与 AI 服务的核心研发，以及 dsh-sight 的 Figma MCP 工具扩展；参与 framecore 平台研发，承担无限画布、多模型接入与节点串联生成模块的开发和集成。",
            "AI 辅助研发与工程自动化：将部署、打包、数据库同步及 DDD 开发约定沉淀为跨仓复用的 Agent Skill，结合 OpenSpec 规格文档与自动化测试，规范 AI 辅助研发中的功能开发、验证与集成流程。"
          ],
          "highlights": []
        },
        {
          "period": "2021.04 - 2025.11",
          "company": "杭州友电科技有限公司",
          "role": "资深前端 / 全栈工程师",
          "bullets": [
            "BFF 架构与性能优化：基于 Koa + TypeScript 落地 5+ 业务 BFF，覆盖销售 Mobile/PC 及商家域；沉淀用户权限、参数校验、统一响应与微服务调用等通用中间件与脚手架；通过接口聚合与并行编排，典型页面请求数降低 60%，核心首屏耗时降低约 30%。",
            "质量体系与线上稳定性：基于 CodeceptJS + BDD + GitLab CI 搭建 E2E 回归体系，覆盖 10+ 应用核心链路，P1 故障率同比下降 50%；接入 Prometheus/Grafana 与应用日志完善告警响应，保障 P1 问题 5 分钟内响应。",
            "业务全栈交付：负责共享储物柜小程序、H5 及管理后台全栈研发，覆盖前端交互、BFF 聚合与接口联调，支撑设备租借、支付、订单等线下交易与运营闭环。",
            "合同域系统重构：主导合同域前后端协同重构，拆解并统一 100+ 核心流程、接口契约与状态模型；依托 E2E 回归与线上监控保障平滑切换，上线后无重大故障。"
          ],
          "highlights": [
            "前端请求量 -60% · 首屏耗时 -30%",
            "P1 故障率同比 -50% · 5 分钟响应",
            "100+ 核心流程重构上线零故障"
          ]
        },
        {
          "period": "2018.06 - 2021.03",
          "company": "杭州铭师堂教育科技有限公司",
          "role": "前端开发工程师",
          "bullets": [
            "负责公司 OA 系统 PC 端与移动 H5 端的前端开发及功能迭代。",
            "开发表单与上传通用组件并参与 vux 开源维护，组件被多个项目复用，开发效率提升约 30%。"
          ],
          "highlights": [
            "通用组件多项目复用 · 开发效率 +30%"
          ]
        },
        {
          "period": "2016.11 - 2018.06",
          "company": "文思海辉技术有限公司",
          "role": "前端开发工程师",
          "bullets": [
            "参与阿里巴巴招聘、OD、CB 平台及 uxcore / salt-ui 组件库开发。",
            "开发国际化转换工具，将相关工作量从 15 人日缩减至 5 人日。"
          ],
          "highlights": [
            "国际化转换工具提效：15 → 5 人日"
          ]
        },
        {
          "period": "2016.06 - 2016.11",
          "company": "北京极欧科技有限公司",
          "role": "Web 前端工程师",
          "bullets": [
            "负责极盟自媒体广告平台前端开发与维护。"
          ],
          "highlights": []
        }
      ]
    },
    "education": {
      "title": "教育背景",
      "items": [
        {
          "period": "2008 - 2012",
          "school": "华东交通大学理工学院",
          "degree": "本科 · 电气工程及其自动化"
        }
      ]
    },
    "openSource": {
      "title": "开源与社区参与",
      "items": [
        {
          "name": "auto-translate-converter",
          "desc": "前端国际化自动转换 CLI 工具（GitHub 19 Stars）",
          "urlKey": "autoTranslateConverter"
        },
        {
          "name": "dsh-sight",
          "desc": "Figma Desktop 免 Token 读写桥接 MCP 开源插件",
          "urlKey": "dshSight"
        },
        {
          "links": [
            {
              "name": "vux",
              "urlKey": "vux"
            },
            {
              "name": "uxcore",
              "urlKey": "uxcore"
            },
            {
              "name": "salt-ui",
              "urlKey": "saltUi"
            }
          ],
          "desc": "参与开源及企业级前端组件库维护与开发"
        }
      ]
    }
  },
  "en": {
    "htmlLang": "en",
    "title": "Yijie Yang (eJay) · Senior Full-Stack Engineer · Resume",
    "metaDesc": "Resume of Yijie Yang (eJay): Senior Full-Stack Engineer with 10 years of experience in Frontend, Multi-Platform Apps, Node.js BFF, Python AI Services, and Java Backends.",
    "ui": {
      "langSwitch": "中文",
      "githubBtn": "GitHub",
      "contactBtn": "Contact",
      "contactTitle": "Contact",
      "modalHint": "To protect against scrapers, toggle the eye icon to decrypt or hide:",
      "emailLabel": "Email",
      "phoneLabel": "Phone",
      "showContact": "Decrypt & show",
      "hideContact": "Encrypt & hide",
      "copyBtn": "Copy",
      "mailBtn": "Email",
      "callBtn": "Call",
      "copiedEmail": "Email copied to clipboard",
      "copiedPhone": "Phone copied to clipboard",
      "printBtn": "Export PDF",
      "featuredBadge": "Featured"
    },
    "header": {
      "name": "Yijie Yang",
      "role": "Senior Full-Stack Engineer · Frontend & AI Applications",
      "tagline": "Defining clear system boundaries to ship reliable, full-stack AI applications.",
      "summary": "10 years of software engineering experience rooted in frontend, spanning multi-platform apps (Web / WeChat Mini Program / Flutter), Node.js BFF, Python AI services, and Java backends. Currently focused on full-stack AI engineering—delineating model generation, business rules, and human review to ensure workflow reliability, state consistency, and cost control while driving delivery efficiency with engineering standards and AI-assisted development.",
      "meta": [
        "10 Years Experience",
        "Hangzhou, China",
        "Web / Mini Program / Flutter / AI Full-Stack"
      ]
    },
    "about": {
      "title": "Core Strengths",
      "cards": [
        {
          "icon": "layers",
          "title": "End-to-End Full-Stack Delivery",
          "desc": "Frontend-grounded full-stack delivery across Web, Mini Programs, Flutter, Node.js BFF, Python AI services, and Java backends."
        },
        {
          "icon": "cpu",
          "title": "AI Boundaries & Guardrails",
          "desc": "Separates model output, deterministic rules, and human review—shipping controlled vocabularies, RAG extraction, session recovery, and billing protection."
        },
        {
          "icon": "zap",
          "title": "Performance & Reliability",
          "desc": "Built 5+ BFFs cutting client requests by 60% and FCP by 30%; established 10+ app E2E suites reducing P1 incidents by 50% YoY."
        },
        {
          "icon": "lightbulb",
          "title": "AI Engineering Automation",
          "desc": "Codified deployment, packaging, and DDD baselines into reusable Agent Skills paired with Spec-Driven / OpenSpec workflows and automated tests."
        }
      ]
    },
    "skills": {
      "title": "Technical Skills",
      "groups": [
        {
          "name": "Frontend & Multi-Platform",
          "items": [
            "TypeScript",
            "React",
            "Vue 3",
            "React Flow",
            "WeChat Mini Program",
            "Flutter",
            "UI Component Libraries",
            "Canvas Workbenches"
          ]
        },
        {
          "name": "AI Application Engineering",
          "items": [
            "Agent Runtime / Tool Calling",
            "RAG & Anti-Hallucination",
            "Pydantic Structured Output",
            "VLM / ASR Multimodal",
            "MCP Protocol & Plugins"
          ]
        },
        {
          "name": "Backend & Data",
          "items": [
            "Node.js",
            "NestJS",
            "Koa (BFF)",
            "Python / FastAPI",
            "Java / Spring Boot",
            "MyBatis",
            "MySQL",
            "PostgreSQL",
            "Redis"
          ]
        },
        {
          "name": "DevOps & AI Tooling",
          "items": [
            "Coding Agent / Skills",
            "Spec-Driven / OpenSpec",
            "CodeceptJS / BDD",
            "GitLab CI/CD",
            "Docker",
            "Prometheus / Grafana"
          ]
        }
      ]
    },
    "projects": {
      "title": "Featured Projects",
      "items": [
        {
          "name": "AI TCM Consultation Platform",
          "period": "Jan 2026 - Present",
          "role": "Full-Stack Lead · Heou Pingfang",
          "featured": true,
          "desc": "Led full-stack development across the patient Mini Program, doctor Flutter App, ops console, Java backend, and Python AI services, connecting intake, AI consultation, tongue/face inspection, prescription drafting, and doctor review.",
          "bullets": [
            "Medical anti-hallucination guardrails: Restricted diagnosis and syndrome differentiation to controlled vocabularies with schema validation; matched clinical cases via RAG where the LLM only selects cases while code extracts herbs and dosages verbatim—falling back to physicians on no match.",
            "Multi-mode Agent orchestration: Unified four consultation modes into a model-driven Agent runtime that dynamically exposes tools by session state; enforced identity/payment checks on the backend and delegated prescription signing to licensed doctors.",
            "Decoupled multi-client AI services: Encapsulated triage recommendations, ASR transcription, and VLM inspection image checks in standalone FastAPI services orchestrated by the Java backend, eliminating duplicated client integrations."
          ],
          "tags": [
            "Mini Program",
            "Flutter",
            "Java / Spring Boot",
            "Python / FastAPI",
            "Agent Runtime",
            "RAG",
            "VLM / ASR"
          ]
        },
        {
          "name": "framecore｜AIGC Video Creation Platform",
          "period": "Jan 2026 - Present",
          "role": "Full-Stack Engineer · Heou Pingfang",
          "featured": false,
          "desc": "Built the React / React Flow infinite canvas, Agent creation workbench, and NestJS backend covering ideation, scripting, storyboarding, and audio/video generation with real-time collaboration, workflow publishing, and asset versioning.",
          "bullets": [
            "Agent orchestration & unified model layer: Loaded Roadmap Skills on demand via a Harness loop and bound Task Skills and models to business tools; unified text/image/audio/video generation and capability validation for both canvas and Agent.",
            "Session recovery & concurrency control: Persisted messages and tool outputs in PostgreSQL for checkpoint reconstruction and mid-session model switching; guarded sessions with Redis locks and lease renewal, aborting on lock loss.",
            "Long-running job & billing protection: Persisted vendor video job IDs to resume polling after failures; paired high-cost approvals with idempotent per-tool billing to prevent duplicate generation and charges on retries."
          ],
          "tags": [
            "React",
            "React Flow",
            "NestJS",
            "PostgreSQL",
            "Redis",
            "Agent Harness",
            "AIGC"
          ]
        },
        {
          "name": "dsh-sight｜Open-Source Figma MCP Plugin",
          "period": "Jan 2026 - Present",
          "role": "Core Developer · Heou Pingfang",
          "featured": false,
          "desc": "Bridged Coding Agents (DeepSeek Harness and compatible MCP clients) with Figma Desktop using TypeScript and the MCP SDK for token-free canvas reading and writing in D2C and AI-driven design workflows.",
          "bullets": [
            "Token-free bridge & read/write isolation: Connected directly to Figma Desktop via a local plugin bridge, bypassing REST API tokens and rate limits; split read and write into separate MCP proxy endpoints with a strict read-only allowlist.",
            "Dual-engine selection & hot reload: Used figma-ui-mcp for AI canvas writes and integrated Figwright to map local repo components and design tokens for D2C codegen, supporting live updates via tools/list_changed.",
            "Deterministic multi-file routing: Patched plugin-side file-level sessionId reporting and proxy pass-through to prevent cross-file overwrites on shared queues; supported target file locking and fail-fast rejection on disconnects or ambiguity."
          ],
          "tags": [
            "TypeScript",
            "MCP SDK",
            "Figma Desktop",
            "Figwright",
            "D2C"
          ]
        }
      ]
    },
    "experience": {
      "title": "Work Experience",
      "items": [
        {
          "period": "Jan 2026 - Present",
          "company": "Heou Pingfang (Beijing) Technology Co., Ltd.",
          "role": "AI Application Full-Stack Engineer",
          "bullets": [
            "Full-stack architecture & delivery: Owned requirement breakdown, architecture, and implementation for AI TCM Consultation, framecore, and dsh-sight, defining clear boundaries across clients, business backends, and AI services.",
            "AI Coding standards & automation: Captured deployment, packaging, DB sync, and DDD baselines as cross-repo Agent Skills paired with Spec-Driven / OpenSpec docs and automated tests to constrain AI code generation."
          ],
          "highlights": []
        },
        {
          "period": "Apr 2021 - Nov 2025",
          "company": "Hangzhou Youdian Technology Co., Ltd.",
          "role": "Senior Frontend / Full-Stack Engineer",
          "bullets": [
            "BFF & performance optimization: Delivered 5+ Koa + TypeScript BFF services unifying microservice aggregation and middleware, cutting frontend requests by 60% and first-screen load time by ~30%.",
            "Testing & reliability: Built a CodeceptJS + BDD + GitLab CI E2E suite covering 10+ apps, reducing P1 incident rate by 50% YoY; deployed Prometheus / Grafana monitoring for <5-minute incident response.",
            "Business delivery: Delivered the shared smart-locker Mini Program, H5, and admin console end-to-end; led the contract-domain platform refactor covering 100+ core workflows with zero launch incidents."
          ],
          "highlights": [
            "Client Requests -60% · FCP -30%",
            "P1 Incidents -50% YoY · <5m Response",
            "100+ Core Workflows Refactored · 0 Incidents"
          ]
        },
        {
          "period": "Jun 2018 - Mar 2021",
          "company": "Hangzhou Mingshitang Education Technology Co., Ltd.",
          "role": "Frontend Engineer",
          "bullets": [
            "Developed and iterated on the company OA system across desktop web and mobile H5.",
            "Built reusable form and upload components and contributed to open-source vux maintenance, boosting team delivery efficiency by ~30%."
          ],
          "highlights": [
            "Shared Components · Dev Efficiency +30%"
          ]
        },
        {
          "period": "Nov 2016 - Jun 2018",
          "company": "Pactera Technology International Ltd.",
          "role": "Frontend Engineer",
          "bullets": [
            "Contributed to Alibaba Recruitment, OD, and CB platforms as well as uxcore / salt-ui component libraries.",
            "Built an i18n conversion CLI tool that cut manual localization effort from 15 to 5 person-days."
          ],
          "highlights": [
            "i18n Tooling: 15 → 5 Person-Days"
          ]
        },
        {
          "period": "Jun 2016 - Nov 2016",
          "company": "Beijing Jiou Technology Co., Ltd.",
          "role": "Web Frontend Engineer",
          "bullets": [
            "Developed and maintained the Jimeng self-media advertising platform frontend."
          ],
          "highlights": []
        }
      ]
    },
    "education": {
      "title": "Education",
      "items": [
        {
          "period": "2008 - 2012",
          "school": "Institute of Technology, East China Jiaotong University",
          "degree": "BEng in Electrical Engineering & Automation"
        }
      ]
    },
    "openSource": {
      "title": "Open Source & Community",
      "items": [
        {
          "name": "auto-translate-converter",
          "desc": "CLI tool for frontend i18n conversion (19 Stars on GitHub)",
          "urlKey": "autoTranslateConverter"
        },
        {
          "name": "dsh-sight",
          "desc": "Token-free Figma Desktop read/write MCP bridge plugin",
          "urlKey": "dshSight"
        },
        {
          "links": [
            {
              "name": "vux",
              "urlKey": "vux"
            },
            {
              "name": "uxcore",
              "urlKey": "uxcore"
            },
            {
              "name": "salt-ui",
              "urlKey": "saltUi"
            }
          ],
          "desc": "Contributed to open-source and enterprise UI component libraries"
        }
      ]
    }
  }
};
