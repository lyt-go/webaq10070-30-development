# 构建溯源审查台

登记构建产物溯源，核对编译版本中的依赖列表与签名摘要。

界面使用 Vue 3 + Vite + TypeScript。业务数据由
`frontend/src/data/` 下的本地数据层提供：首次打开用示例数据播种，之后的登记、筛选与状态流转
结果都持久化在浏览器 `localStorage` 里，刷新或重开浏览器都还在。dev server 已关掉自动打开页面，
启动后按终端打印的地址手工打开。

## 目录结构

```text
.
├── frontend/                 Vue 3 + Vite + TypeScript 前端（唯一运行单元）
│   ├── src/views/WorkbenchView.vue|tsx  全部模块共享工作台
│   ├── src/views/ReleaseConsole.vue     公开发布确认专用控制台（/release）
│   ├── src/release/                     冻结构建、发布审批、范围核对、站点交付领域
│   ├── src/domain/           每个模块独立数据计算与状态逻辑
│   ├── src/api/local-service.ts   本地数据服务：列表、筛选、动作流转、导出
│   ├── src/data/             模块元数据 / 示例数据 / localStorage 持久化
│   └── vite.config.ts        dev server 配置（open: false，无 /api 代理）
├── .gitignore
└── docker-compose.yml
```

## 启动

```bash
cd frontend
npm ci
npm run dev
```

前端默认监听 `http://127.0.0.1:5173/`，dev server 不会自动打开浏览器，需要自己访问。

生产构建：

```bash
cd frontend
npm run build
```

## 业务模块

| 模块 | 目录 | 业务对象 | 主要字段 |
| --- | --- | --- | --- |
| 构建产物 | `artifact` | 构建产物 | 产物路径、编译版本、签名摘要 |
| 依赖清单 | `dep` | 依赖清单 | 包名、安装版本、许可类型 |
| 锁定文件 | `lock` | 锁定文件 | 文件路径、锁定算法、锁定版本 |
| 许可证审计 | `license` | 许可证审计 | 许可名称、使用范围、合规判定 |
| 漏洞记录 | `vuln` | 漏洞记录 | 漏洞编号、受影响包、严重等级 |
| 补丁管理 | `patch` | 补丁管理 | 补丁编号、目标版本、应用时刻 |
| 构建配置 | `config` | 构建配置 | 配置键、配置值、生效环境 |
| 流水线记录 | `pipeline` | 流水线记录 | 运行编号、触发人、执行时长 |
| 签名验证 | `sign` | 签名验证 | 签名对象、签名算法、验证结果 |
| 环境变量 | `env_var` | 环境变量 | 变量键、脱敏值、注入方式 |
| 镜像层 | `docker` | 镜像层 | 层摘要、创建指令、层体积 |
| 构建缓存 | `cache2` | 构建缓存 | 缓存键、命中次数、失效规则 |
| 回滚记录 | `rollback` | 回滚记录 | 回滚版本、原版本号、回滚原因 |
| 构建标签 | `tag` | 构建标签 | 标签名称、绑定提交、创建时刻 |
| 构建监控 | `monitor` | 构建监控 | 监控项、阈值、当前值 |
| 审计日志 | `audit` | 审计日志 | 操作人、操作名称、操作时刻 |
| 密钥扫描 | `secrets` | 密钥扫描 | 扫描对象、命中规则、处理方式 |
| 部署验证 | `deploy` | 部署验证 | 部署环境、验证脚本、通过标记 |
| 公开发布确认 | `release` | 公开发布确认 | 发布批次、冻结版本、站点名称、页面入口、审批编号 |

## 公开发布确认

入口在侧边栏「发布管控 → 公开发布确认」（路由 `/release`，对应
`frontend/src/views/ReleaseConsole.vue`），用来在 Vite 构建产物可直接部署的前提下，
补上「这一轮到底能上线哪些文件」的核对入口：

1. **冻结构建与页面资源**：登记冻结的 Vite 构建版本（含每个文件的路径、类型、公开/内部
   可见性、哈希、体积），以及工作台 `index.html` 与现场简报 `desk.html` 各自实际引用的
   脚本和样式。`INTERNAL_DEBUG=1` 产出的 sourcemap 标记为「内部」调试资料。
2. **发布审批**：部署人员从冻结版本打开两个页面，勾选实际要对访客发布的公开文件后批准，
   审批把每个文件的「路径 + 哈希」固化下来；调试资料禁止纳入公开范围。
3. **发布任务与范围核对**：发布人员提交申请时按审批逐文件核对——
   - 审批必须是「已批准」，草稿/驳回/作废不能作为发布依据；
   - 审批绑定它当时针对的冻结版本，换构建后旧审批不自动延伸，新入口、新增脚本/样式或
     哈希变化的文件一律判为越界；
   - 内部调试资料即便夹带在申请里也会被拦截，整单驳回且不写入任何站点文件。
4. **重试与站点交付**：重试只重放原审批固化的范围（自动剔除越界文件），只作用于目标
   站点，不影响另一个已经成功交付的站点。「站点交付」页以访客视角列出正式页面实际能
   加载到的资源，内部留存的调试资料单独展示、不会出现在站点公开清单里。
5. **审计时间线**：审批、交付、驳回、重试均留痕。

该控制台的数据独立持久化在浏览器 `build-trace-desk:release-state`；通用条目视角的发布
批次记录仍走 `build-trace-desk:entries`（路由 `/release-records`），领域逻辑在
`frontend/src/release/`，条目级校验在 `frontend/src/domain/release.ts`。

## 约定

- 所有模块共享 `frontend/src/views/WorkbenchView.vue|tsx`，读写统一走
  `frontend/src/api/local-service.ts`。
- 字段、状态、动作与流转目标集中在 `frontend/src/data/modules.ts`；示例数据在
  `frontend/src/data/seed.ts`。
- 状态流转由 `local-service.ts` 统一落盘，模块级字段校验和动作规则在
  `frontend/src/domain/<模块>.ts`，共享页面不写业务判断。
- 想回到初始数据：清掉浏览器里 `build-trace-desk:entries` 这一项，或调用 `resetModule(模块)`。
- 公开发布确认控制台使用独立存储 `build-trace-desk:release-state`，控制台内「恢复示例数据」
  可一键回到种子状态，不影响其它业务模块的数据。
