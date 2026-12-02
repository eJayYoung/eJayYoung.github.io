window.RESUME_DATA = {
  "links": {
    "github": "https://github.com/eJayYoung"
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
    "title": "杨逸杰 · 资深全栈开发工程师（前端 / AI 应用方向） · 个人简历",
    "metaDesc": "10 年互联网研发经验，前端出身，具备多端应用、Node.js BFF、Java 业务后端与 Python AI 服务研发经验。 擅长结合业务约束划分客户端、业务服务与模型的职责，处理复杂交互、流程编排、模型输出约束与状态一致性等工程问题；有组件复用、性能优化及自动化测试体系建设经验。",
    "ui": {
      "modalHint": "联系方式仅作隐藏展示，点击眼睛图标可随时显示或重新隐藏：",
      "showContact": "点击显示",
      "hideContact": "点击隐藏",
      "langSwitch": "EN",
      "githubBtn": "GitHub",
      "contactBtn": "联系我",
      "contactTitle": "联系我",
      "emailLabel": "电子邮箱",
      "phoneLabel": "联系电话",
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
      "tagline": "",
      "summary": "10 年互联网研发经验，前端出身，具备多端应用、Node.js BFF、Java 业务后端与 Python AI 服务研发经验。 擅长结合业务约束划分客户端、业务服务与模型的职责，处理复杂交互、流程编排、模型输出约束与状态一致性等工程问题；有组件复用、性能优化及自动化测试体系建设经验。",
      "meta": [
        "10 年开发经验",
        "杭州"
      ]
    },
    "about": {
      "title": "核心优势",
      "cards": []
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
            "运行时监控与链路诊断等研发经验"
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
          "period": "2026.01 - 2026.11",
          "role": "核心全栈开发 · 合偶平方",
          "featured": true,
          "desc": "负责患者端（微信小程序）、医生端（Flutter）、运营后台及 Java / Python 服务的核心研发。覆盖信息采集、智能问诊、舌面照望诊、AI 处方草稿生成与医生审核、医生直接开方，以及微信支付、药房分发与物流推送等问诊与购药履约全流程。",
          "bullets": [
            "AI 处方草稿约束：针对模型自由生成处方的风险，通过知识库检索与模型选案匹配参考案例，由代码提取药味与剂量组装草稿；无匹配或解析失败时转医生填写，草稿经医生审核后发布。",
            "问诊流程与工具控制：将信息采集、症状问诊、深入问诊与辨证答疑收敛至统一工具调用循环；按会话状态动态开放工具并校验执行前置条件，防止模型跳过采集、提前辨证或重复开方。",
            "人机协同与业务校验：Java 后端维护支付、就诊人归属与处方审核状态，支持 AI 草稿审核与医生直接开方；以草稿版本校验防止旧内容覆盖，发布前核验审核状态、医生签名与药房信息，明确模型辅助与医生确认边界。"
          ],
          "tags": []
        },
        {
          "name": "dsh-sight｜Figma MCP 开源插件",
          "period": "2026.08 - 2026.08",
          "role": "核心开发 · 合偶平方",
          "featured": false,
          "desc": "面向 DeepSeek Harness 开发 Figma MCP 扩展，集成 figma-ui-mcp 与 Figwright，提供画布读写能力：写侧支持模型操控 Figma 画布，读侧支持解析设计稿并复用项目已有组件实现页面。",
          "bullets": [
            "读写权限隔离：将只读入口 figma-read 与可写入口 figma-ui 拆为独立 MCP 服务；读取侧通过工具白名单限制画布写操作，写入侧基于 figma-ui-mcp 提供改稿能力。",
            "读取双引擎：支持 figma-ui-mcp 的设计结构、样式与 SVG 读取，以及 Figwright 面向本地代码仓的组件、设计变量和图标映射，满足读取设计与复用工程实现两类需求；切换读取引擎后通过 MCP 通知刷新工具列表。",
            "多文件写入路由：补充文件会话标识透传与目标文件绑定，修复代理模式下路由标识丢失的问题；多文件未指定目标、目标失联或文件名有歧义时拒绝写入，降低跨文件误写风险。"
          ],
          "tags": []
        },
        {
          "name": "多端 BFF 平台与脚手架体系｜核心开发",
          "period": "2022.03 - 2023.9",
          "role": "杭州友电科技有限公司",
          "featured": false,
          "desc": "面向销售 Mobile/PC 及商家等多端业务域，基于 Koa + TypeScript 落地 5+ BFF 服务，解决前端直连微服务导致的接口碎片化、跨端重复编排与链路治理分散问题；典型页面请求数降低 60%，核心页面首屏耗时降低约 30%。",
          "bullets": [
            "通用底座与分层规范：基于 Koa 与装饰器路由沉淀标准脚手架及 Controller / Service / Repo 分层规范；统一封装鉴权解析、Swagger 运行时校验、服务发现及基于 Nacos 的链路/灰度 Header 动态透传，支持新服务快速接入并按请求头透明代理老服务。",
            "并行聚合与局部降级：面向需并行聚合 5–7 个微服务（门店、权限、合同、HR 等）的复杂页面，按业务优先级拆分核心与非核心调用，结合 Promise.allSettled 与单路兜底防止非核心下游异常拖垮首屏；同步基于权限中心在服务端裁剪商户联系方式等敏感字段。",
            "运行时监控与链路诊断：通过独立探针端口接入 Prometheus / Grafana，采集堆内存、GC 与 EventLoop Lag 指标定位 Node.js 运行时瓶颈；集成 SkyWalking 追踪跨微服务调用耗时，结合 SLS 日志分级（将参数错误与上游业务失败降级为 warn）收敛告警噪音。"
          ],
          "tags": []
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
            "AI 应用与工具研发：负责 AI 问诊多端应用、业务后端与 AI 服务的核心研发，并在此过程中衍生产出 dsh-sight 的 Figma MCP 工具扩展；参与 framecore 平台研发，承担无限画布、多模型接入与节点串联生成模块的开发和集成。",
            "AI 辅助研发与工程自动化：将部署、打包、数据库同步及 DDD 开发约定沉淀为跨仓复用的 Agent Skill，结合 OpenSpec 规格文档与自动化测试，规范 AI 辅助研发中的功能开发、验证与集成流程。"
          ],
          "highlights": []
        },
        {
          "period": "2021.04 - 2025.11",
          "company": "杭州友电科技有限公司",
          "role": "资深前端 / 全栈工程师",
          "bullets": [
            "业务研发与重构：负责共享储物柜小程序、H5 及管理后台全栈研发，支撑设备租借、支付与订单业务闭环；主导合同域前后端重构，统一 100+ 核心流程、接口契约与状态模型，保障平滑切换且上线无重大故障。",
            "质量体系建设：基于 CodeceptJS + BDD + GitLab CI 搭建 E2E 自动化测试体系，将 10+ 应用核心链路回归融入持续集成，P1 故障率同比下降 50%。",
            "BFF 架构与监控：负责销售与商家域多端 BFF 架构及线上监控体系建设，保障 P1 问题 5 分钟内响应。"
          ],
          "highlights": []
        },
        {
          "period": "2018.06 - 2021.03",
          "company": "杭州铭师堂教育科技有限公司",
          "role": "前端开发工程师",
          "bullets": [
            "负责公司 OA 系统 PC 端与移动 H5 端的前端开发及功能迭代。",
            "开发表单与上传通用组件并参与 vux 开源维护，组件被多个项目复用，开发效率提升约 30%。"
          ],
          "highlights": []
        },
        {
          "period": "2016.11 - 2018.06",
          "company": "文思海辉技术有限公司",
          "role": "前端开发工程师",
          "bullets": [
            "参与阿里巴巴招聘、OD、CB 平台及 uxcore / salt-ui 组件库开发。",
            "基于AST开发自动化国际化转换工具，将相关工作量从 15 人日缩减至 5 人日。"
          ],
          "highlights": []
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
      "title": "开源参与",
      "items": []
    },
    "extraSections": []
  }
};
