// ../.verify/release.test.ts
import assert from "node:assert/strict";

// src/release/seed.ts
function seedReleaseState() {
  return {
    builds: [
      {
        id: "B1",
        version: "2026.12.01-frozen",
        builtAt: "2026-12-01 09:30",
        source: "Vite \u6784\u5EFA\u8F93\u51FA\uFF08\u51BB\u7ED3\uFF09dist@2026.12.01",
        note: "\u672C\u8F6E\u51BB\u7ED3\u7248\u672C\uFF0C\u5DE5\u4F5C\u53F0 index.html \u4E0E\u7B80\u62A5 desk.html \u5171\u7528 shared chunk\u3002",
        pages: [
          {
            page: "\u5DE5\u4F5C\u53F0",
            entryPath: "/index.html",
            references: ["/assets/index-B1a1.js", "/assets/shared-B1c3.js", "/assets/index-B1d4.css"]
          },
          {
            page: "\u73B0\u573A\u7B80\u62A5",
            entryPath: "/desk.html",
            references: ["/assets/desk-B1b2.js", "/assets/shared-B1c3.js"]
          }
        ],
        files: [
          { path: "/index.html", kind: "\u9875\u9762\u5165\u53E3", visibility: "\u516C\u5F00", hash: "sha256:11aa", size: 612, usedBy: ["\u5DE5\u4F5C\u53F0"], note: "\u5DE5\u4F5C\u53F0 HTML \u5165\u53E3" },
          { path: "/desk.html", kind: "\u9875\u9762\u5165\u53E3", visibility: "\u516C\u5F00", hash: "sha256:11bb", size: 488, usedBy: ["\u73B0\u573A\u7B80\u62A5"], note: "\u7B80\u62A5 HTML \u5165\u53E3" },
          { path: "/assets/index-B1a1.js", kind: "\u811A\u672C", visibility: "\u516C\u5F00", hash: "sha256:b1a1", size: 48210, usedBy: ["\u5DE5\u4F5C\u53F0"], note: "\u5DE5\u4F5C\u53F0\u5165\u53E3\u811A\u672C" },
          { path: "/assets/desk-B1b2.js", kind: "\u811A\u672C", visibility: "\u516C\u5F00", hash: "sha256:b1b2", size: 12640, usedBy: ["\u73B0\u573A\u7B80\u62A5"], note: "\u7B80\u62A5\u5165\u53E3\u811A\u672C" },
          { path: "/assets/shared-B1c3.js", kind: "\u811A\u672C", visibility: "\u516C\u5F00", hash: "sha256:b1c3", size: 33890, usedBy: ["\u5DE5\u4F5C\u53F0", "\u73B0\u573A\u7B80\u62A5"], note: "\u4E24\u9875\u9762\u5171\u7528\u811A\u672C\uFF08\u4E00\u6B21\u5BA1\u67E5\u5DF2\u6279\u51C6\uFF09" },
          { path: "/assets/index-B1d4.css", kind: "\u6837\u5F0F", visibility: "\u516C\u5F00", hash: "sha256:b1d4", size: 9120, usedBy: ["\u5DE5\u4F5C\u53F0"], note: "\u5DE5\u4F5C\u53F0\u6837\u5F0F" },
          { path: "/assets/index-B1a1.js.map", kind: "\u8C03\u8BD5\u8D44\u6599", visibility: "\u5185\u90E8", hash: "sha256:b1e5", size: 120440, usedBy: ["\u5DE5\u4F5C\u53F0"], note: "INTERNAL_DEBUG=1 \u4EA7\u51FA\u7684 sourcemap\uFF0C\u4EC5\u9650\u5185\u90E8\u6392\u969C" },
          { path: "/assets/desk-B1b2.js.map", kind: "\u8C03\u8BD5\u8D44\u6599", visibility: "\u5185\u90E8", hash: "sha256:b1e6", size: 41230, usedBy: ["\u73B0\u573A\u7B80\u62A5"], note: "\u7B80\u62A5 sourcemap\uFF0C\u4E0D\u5411\u8BBF\u5BA2\u63D0\u4F9B" }
        ]
      },
      {
        id: "B2",
        version: "2026.12.08-candidate",
        builtAt: "2026-12-08 14:10",
        source: "Vite \u6784\u5EFA\u8F93\u51FA\uFF08\u5019\u9009\uFF09dist@2026.12.08",
        note: "\u4E0B\u4E00\u8F6E\u5019\u9009\u7AD9\u70B9\uFF1A\u5DE5\u4F5C\u53F0\u5165\u53E3\u4E0D\u53D8\uFF0C\u7B80\u62A5\u5165\u53E3\u88AB\u66FF\u6362\u5E76\u65B0\u589E\u7B80\u62A5\u811A\u672C\u4E0E\u8C03\u8BD5\u8D44\u6599\u3002",
        pages: [
          {
            page: "\u5DE5\u4F5C\u53F0",
            entryPath: "/index.html",
            references: ["/assets/index-B1a1.js", "/assets/shared-B1c3.js", "/assets/index-B1d4.css"]
          },
          {
            page: "\u73B0\u573A\u7B80\u62A5",
            entryPath: "/desk.html",
            references: ["/assets/desk-B2f7.js", "/assets/shared-B1c3.js", "/assets/bulletin-B2g8.css"]
          }
        ],
        files: [
          { path: "/index.html", kind: "\u9875\u9762\u5165\u53E3", visibility: "\u516C\u5F00", hash: "sha256:11aa", size: 612, usedBy: ["\u5DE5\u4F5C\u53F0"], note: "\u5DE5\u4F5C\u53F0\u5165\u53E3\u4E0E B1 \u4E00\u81F4" },
          { path: "/desk.html", kind: "\u9875\u9762\u5165\u53E3", visibility: "\u516C\u5F00", hash: "sha256:22bb", size: 502, usedBy: ["\u73B0\u573A\u7B80\u62A5"], note: "\u7B80\u62A5\u5165\u53E3\u5DF2\u66FF\u6362\uFF0C\u5F15\u7528\u5173\u7CFB\u53D8\u5316" },
          { path: "/assets/index-B1a1.js", kind: "\u811A\u672C", visibility: "\u516C\u5F00", hash: "sha256:b1a1", size: 48210, usedBy: ["\u5DE5\u4F5C\u53F0"], note: "\u6CBF\u7528 B1 \u5DE5\u4F5C\u53F0\u811A\u672C" },
          { path: "/assets/desk-B2f7.js", kind: "\u811A\u672C", visibility: "\u516C\u5F00", hash: "sha256:b2f7", size: 13880, usedBy: ["\u73B0\u573A\u7B80\u62A5"], note: "B2 \u65B0\u589E\uFF1A\u66FF\u6362 desk-B1b2 \u7684\u7B80\u62A5\u811A\u672C" },
          { path: "/assets/shared-B1c3.js", kind: "\u811A\u672C", visibility: "\u516C\u5F00", hash: "sha256:b1c3", size: 33890, usedBy: ["\u5DE5\u4F5C\u53F0", "\u73B0\u573A\u7B80\u62A5"], note: "\u5171\u7528\u811A\u672C\u672A\u53D8" },
          { path: "/assets/index-B1d4.css", kind: "\u6837\u5F0F", visibility: "\u516C\u5F00", hash: "sha256:b1d4", size: 9120, usedBy: ["\u5DE5\u4F5C\u53F0"], note: "\u6CBF\u7528 B1 \u5DE5\u4F5C\u53F0\u6837\u5F0F" },
          { path: "/assets/bulletin-B2g8.css", kind: "\u6837\u5F0F", visibility: "\u516C\u5F00", hash: "sha256:b2g8", size: 6240, usedBy: ["\u73B0\u573A\u7B80\u62A5"], note: "B2 \u65B0\u589E\uFF1A\u7B80\u62A5\u6837\u5F0F" },
          { path: "/assets/desk-B2f7.js.map", kind: "\u8C03\u8BD5\u8D44\u6599", visibility: "\u5185\u90E8", hash: "sha256:b2h9", size: 45670, usedBy: ["\u73B0\u573A\u7B80\u62A5"], note: "B2 \u65B0\u589E\u8C03\u8BD5\u8D44\u6599\uFF0C\u7559\u5728\u5185\u90E8" }
        ]
      }
    ],
    approvals: [
      {
        id: "A1",
        buildId: "B1",
        title: "2026.12.01 \u51BB\u7ED3\u7248\u672C\u516C\u5F00\u53D1\u5E03\u5BA1\u6279",
        requestedBy: "\u53D1\u5E03\u4EBA\u5458\xB7\u9648\u6668",
        reviewedBy: "\u90E8\u7F72\u4EBA\u5458\xB7\u5468\u5C9A",
        createdAt: "2026-12-01 10:05",
        decidedAt: "2026-12-01 10:40",
        status: "\u5DF2\u6279\u51C6",
        note: "\u4ECE\u51BB\u7ED3\u7248\u672C\u9010\u9879\u6838\u5BF9\u4E24\u9875\u9762\u5B9E\u9645\u52A0\u8F7D\u8D44\u6E90\uFF0C\u53EA\u6279\u51C6\u516C\u5F00\u811A\u672C/\u6837\u5F0F/\u5165\u53E3\uFF1B\u4E24\u4EFD sourcemap \u5C5E\u8C03\u8BD5\u8D44\u6599\uFF0C\u7559\u5185\u90E8\u4E0D\u53D1\u5E03\u3002",
        scope: [
          { path: "/index.html", hash: "sha256:11aa", kind: "\u9875\u9762\u5165\u53E3" },
          { path: "/desk.html", hash: "sha256:11bb", kind: "\u9875\u9762\u5165\u53E3" },
          { path: "/assets/index-B1a1.js", hash: "sha256:b1a1", kind: "\u811A\u672C" },
          { path: "/assets/desk-B1b2.js", hash: "sha256:b1b2", kind: "\u811A\u672C" },
          { path: "/assets/shared-B1c3.js", hash: "sha256:b1c3", kind: "\u811A\u672C" },
          { path: "/assets/index-B1d4.css", hash: "sha256:b1d4", kind: "\u6837\u5F0F" }
        ]
      },
      {
        id: "A2",
        buildId: "B2",
        title: "2026.12.08 \u5019\u9009\u7248\u672C\u516C\u5F00\u53D1\u5E03\u5BA1\u6279\uFF08\u5F85\u5BA1\uFF09",
        requestedBy: "\u53D1\u5E03\u4EBA\u5458\xB7\u9648\u6668",
        reviewedBy: "",
        createdAt: "2026-12-08 15:00",
        decidedAt: "",
        status: "\u8349\u7A3F",
        note: "\u5019\u9009\u7248\u672C\u66FF\u6362\u4E86\u7B80\u62A5\u5165\u53E3\u5E76\u5F15\u5165\u65B0\u811A\u672C/\u6837\u5F0F\uFF0C\u7B49\u5F85\u90E8\u7F72\u4EBA\u5458\u6309 B2 \u5B9E\u9645\u8D44\u6E90\u91CD\u65B0\u5BA1\u6279\u3002",
        scope: []
      }
    ],
    jobs: [
      {
        id: "J1",
        approvalId: "A1",
        buildId: "B1",
        site: "workbench.example.test",
        page: "\u5DE5\u4F5C\u53F0",
        requestedAt: "2026-12-01 11:00",
        requestedBy: "\u53D1\u5E03\u4EBA\u5458\xB7\u9648\u6668",
        status: "\u5DF2\u4EA4\u4ED8",
        requestedFiles: ["/index.html", "/assets/index-B1a1.js", "/assets/shared-B1c3.js", "/assets/index-B1d4.css"],
        checks: [
          { path: "/index.html", ok: true, reason: "\u5728 A1 \u6279\u51C6\u8303\u56F4\u5185\uFF0C\u54C8\u5E0C\u4E00\u81F4" },
          { path: "/assets/index-B1a1.js", ok: true, reason: "\u5728 A1 \u6279\u51C6\u8303\u56F4\u5185\uFF0C\u54C8\u5E0C\u4E00\u81F4" },
          { path: "/assets/shared-B1c3.js", ok: true, reason: "\u5171\u7528\u811A\u672C\u5DF2\u5728 A1 \u6279\u51C6" },
          { path: "/assets/index-B1d4.css", ok: true, reason: "\u5728 A1 \u6279\u51C6\u8303\u56F4\u5185\uFF0C\u54C8\u5E0C\u4E00\u81F4" }
        ],
        message: "\u5168\u90E8\u6587\u4EF6\u843D\u5728 A1 \u6279\u51C6\u8303\u56F4\u5185\uFF0C\u7AD9\u70B9\u5DF2\u5BF9\u8BBF\u5BA2\u4EA4\u4ED8\u3002",
        deliveredAt: "2026-12-01 11:08"
      },
      {
        id: "J2",
        approvalId: "A1",
        buildId: "B1",
        site: "bulletin.example.test",
        page: "\u73B0\u573A\u7B80\u62A5",
        requestedAt: "2026-12-01 11:20",
        requestedBy: "\u53D1\u5E03\u4EBA\u5458\xB7\u9648\u6668",
        status: "\u5DF2\u9A73\u56DE",
        requestedFiles: ["/desk.html", "/assets/desk-B1b2.js", "/assets/shared-B1c3.js", "/assets/desk-B1b2.js.map"],
        checks: [
          { path: "/desk.html", ok: true, reason: "\u5728 A1 \u6279\u51C6\u8303\u56F4\u5185\uFF0C\u54C8\u5E0C\u4E00\u81F4" },
          { path: "/assets/desk-B1b2.js", ok: true, reason: "\u5728 A1 \u6279\u51C6\u8303\u56F4\u5185\uFF0C\u54C8\u5E0C\u4E00\u81F4" },
          { path: "/assets/shared-B1c3.js", ok: true, reason: "\u5171\u7528\u811A\u672C\u5DF2\u5728 A1 \u6279\u51C6" },
          { path: "/assets/desk-B1b2.js.map", ok: false, reason: "\u8C03\u8BD5\u8D44\u6599\u672A\u5217\u5165 A1 \u516C\u5F00\u8303\u56F4\uFF0C\u7981\u6B62\u5BF9\u8BBF\u5BA2\u53D1\u5E03" }
        ],
        message: "\u7533\u8BF7\u5939\u5E26\u672A\u6279\u51C6\u7684\u8C03\u8BD5 sourcemap\uFF0C\u6574\u5355\u9A73\u56DE\uFF1B\u8C03\u8BD5\u8D44\u6599\u4FDD\u7559\u5728\u5185\u90E8\u3002",
        deliveredAt: ""
      },
      {
        id: "J3",
        approvalId: "A1",
        buildId: "B2",
        site: "bulletin.example.test",
        page: "\u73B0\u573A\u7B80\u62A5",
        requestedAt: "2026-12-09 09:15",
        requestedBy: "\u53D1\u5E03\u4EBA\u5458\xB7\u9648\u6668",
        status: "\u5DF2\u9A73\u56DE",
        requestedFiles: ["/desk.html", "/assets/desk-B2f7.js", "/assets/shared-B1c3.js", "/assets/bulletin-B2g8.css"],
        checks: [
          { path: "/desk.html", ok: false, reason: "B2 \u7684 /desk.html \u54C8\u5E0C(sha256:22bb)\u4E0E A1 \u56FA\u5316\u503C(sha256:11bb)\u4E0D\u4E00\u81F4\uFF0C\u65E7\u5BA1\u6279\u672A\u8986\u76D6" },
          { path: "/assets/desk-B2f7.js", ok: false, reason: "B2 \u65B0\u589E\u811A\u672C\uFF0C\u4E0D\u5728 A1 \u6279\u51C6\u8303\u56F4\uFF0C\u65E7\u5BA1\u6279\u4E0D\u4F1A\u81EA\u52A8\u653E\u884C" },
          { path: "/assets/shared-B1c3.js", ok: true, reason: "\u5171\u7528\u811A\u672C\u4E0E A1 \u6279\u51C6\u54C8\u5E0C\u4E00\u81F4" },
          { path: "/assets/bulletin-B2g8.css", ok: false, reason: "B2 \u65B0\u589E\u6837\u5F0F\uFF0C\u4E0D\u5728 A1 \u6279\u51C6\u8303\u56F4" }
        ],
        message: "A1 \u9488\u5BF9\u7684\u662F B1\uFF1B\u5019\u9009 B2 \u66FF\u6362\u5165\u53E3\u5E76\u65B0\u589E\u8D44\u6599\uFF0C\u5FC5\u987B\u7528 B2 \u7684\u65B0\u5BA1\u6279\uFF0C\u65E7\u5BA1\u6279\u4E0D\u653E\u884C\u3002",
        deliveredAt: ""
      },
      {
        id: "J4",
        approvalId: "A1",
        buildId: "B1",
        site: "bulletin.example.test",
        page: "\u73B0\u573A\u7B80\u62A5",
        requestedAt: "2026-12-09 10:02",
        requestedBy: "\u53D1\u5E03\u4EBA\u5458\xB7\u9648\u6668",
        status: "\u5DF2\u91CD\u8BD5",
        requestedFiles: ["/desk.html", "/assets/desk-B1b2.js", "/assets/shared-B1c3.js"],
        checks: [
          { path: "/desk.html", ok: true, reason: "\u91CD\u8BD5\u4EC5\u91CD\u653E A1 \u539F\u59CB\u6279\u51C6\u8303\u56F4\uFF08B1\uFF09\uFF0C\u54C8\u5E0C\u4E00\u81F4" },
          { path: "/assets/desk-B1b2.js", ok: true, reason: "\u5728 A1 \u6279\u51C6\u8303\u56F4\u5185\uFF0C\u54C8\u5E0C\u4E00\u81F4" },
          { path: "/assets/shared-B1c3.js", ok: true, reason: "\u5171\u7528\u811A\u672C\u5DF2\u5728 A1 \u6279\u51C6" }
        ],
        message: "\u6309 A1 \u539F\u59CB\u8303\u56F4\u91CD\u8BD5\u6210\u529F\uFF1B\u4EC5\u4F5C\u7528\u4E8E\u7B80\u62A5\u7AD9\u70B9\uFF0C\u5DF2\u4EA4\u4ED8\u7684\u5DE5\u4F5C\u53F0\u7AD9\u70B9\u4E0D\u53D7\u5F71\u54CD\u3002",
        deliveredAt: "2026-12-09 10:06"
      }
    ],
    siteFiles: [
      { site: "workbench.example.test", page: "\u5DE5\u4F5C\u53F0", path: "/index.html", kind: "\u9875\u9762\u5165\u53E3", hash: "sha256:11aa", deliveredBy: "J1", deliveredAt: "2026-12-01 11:08" },
      { site: "workbench.example.test", page: "\u5DE5\u4F5C\u53F0", path: "/assets/index-B1a1.js", kind: "\u811A\u672C", hash: "sha256:b1a1", deliveredBy: "J1", deliveredAt: "2026-12-01 11:08" },
      { site: "workbench.example.test", page: "\u5DE5\u4F5C\u53F0", path: "/assets/shared-B1c3.js", kind: "\u811A\u672C", hash: "sha256:b1c3", deliveredBy: "J1", deliveredAt: "2026-12-01 11:08" },
      { site: "workbench.example.test", page: "\u5DE5\u4F5C\u53F0", path: "/assets/index-B1d4.css", kind: "\u6837\u5F0F", hash: "sha256:b1d4", deliveredBy: "J1", deliveredAt: "2026-12-01 11:08" },
      { site: "bulletin.example.test", page: "\u73B0\u573A\u7B80\u62A5", path: "/desk.html", kind: "\u9875\u9762\u5165\u53E3", hash: "sha256:11bb", deliveredBy: "J4", deliveredAt: "2026-12-09 10:06" },
      { site: "bulletin.example.test", page: "\u73B0\u573A\u7B80\u62A5", path: "/assets/desk-B1b2.js", kind: "\u811A\u672C", hash: "sha256:b1b2", deliveredBy: "J4", deliveredAt: "2026-12-09 10:06" },
      { site: "bulletin.example.test", page: "\u73B0\u573A\u7B80\u62A5", path: "/assets/shared-B1c3.js", kind: "\u811A\u672C", hash: "sha256:b1c3", deliveredBy: "J4", deliveredAt: "2026-12-09 10:06" }
    ],
    events: [
      { id: 1, at: "2026-12-01 10:40", actor: "\u90E8\u7F72\u4EBA\u5458\xB7\u5468\u5C9A", action: "\u6279\u51C6\u53D1\u5E03", target: "A1", detail: "\u6279\u51C6 B1 \u7684 6 \u4E2A\u516C\u5F00\u6587\u4EF6\uFF0C2 \u4EFD sourcemap \u7559\u5185\u90E8" },
      { id: 2, at: "2026-12-01 11:08", actor: "\u7CFB\u7EDF", action: "\u7AD9\u70B9\u4EA4\u4ED8", target: "J1", detail: "workbench.example.test \u4EA4\u4ED8 4 \u4E2A\u6587\u4EF6" },
      { id: 3, at: "2026-12-01 11:20", actor: "\u7CFB\u7EDF", action: "\u9A73\u56DE\u53D1\u5E03", target: "J2", detail: "\u5939\u5E26\u672A\u6279\u51C6\u8C03\u8BD5\u8D44\u6599 desk-B1b2.js.map" },
      { id: 4, at: "2026-12-08 15:00", actor: "\u53D1\u5E03\u4EBA\u5458\xB7\u9648\u6668", action: "\u63D0\u4EA4\u5BA1\u6279", target: "A2", detail: "\u5019\u9009 B2 \u66FF\u6362\u7B80\u62A5\u5165\u53E3\uFF0C\u7B49\u5F85\u6309\u65B0\u8303\u56F4\u5BA1\u6279" },
      { id: 5, at: "2026-12-09 09:15", actor: "\u7CFB\u7EDF", action: "\u9A73\u56DE\u53D1\u5E03", target: "J3", detail: "\u65E7\u5BA1\u6279 A1 \u4E0D\u653E\u884C B2 \u65B0\u589E/\u53D8\u66F4\u8D44\u6599" },
      { id: 6, at: "2026-12-09 10:06", actor: "\u7CFB\u7EDF", action: "\u91CD\u8BD5\u4EA4\u4ED8", target: "J4", detail: "\u6309 A1 \u539F\u59CB\u8303\u56F4\u91CD\u8BD5\uFF0C\u4E0D\u5F71\u54CD\u5DF2\u4EA4\u4ED8\u7684\u5DE5\u4F5C\u53F0\u7AD9\u70B9" }
    ],
    seq: 7
  };
}

// src/release/store.ts
var STORAGE_KEY = "build-trace-desk:release-state";
function clone(value) {
  return JSON.parse(JSON.stringify(value));
}
function readStorage() {
  const fallback = seedReleaseState();
  if (typeof window === "undefined" || !window.localStorage) {
    return fallback;
  }
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    return fallback;
  }
  try {
    const parsed = JSON.parse(raw);
    return { ...fallback, ...parsed };
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    return fallback;
  }
}
var cache = null;
function releaseState() {
  if (cache === null) {
    cache = readStorage();
  }
  return cache;
}
function saveReleaseState(next) {
  cache = next;
  if (typeof window !== "undefined" && window.localStorage) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}
function updateReleaseState(mutate) {
  const next = clone(releaseState());
  mutate(next);
  return saveReleaseState(next);
}
function resetReleaseState() {
  cache = null;
  const fresh = seedReleaseState();
  if (typeof window !== "undefined" && window.localStorage) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  }
  cache = fresh;
  return fresh;
}

// src/release/domain.ts
function getBuild(buildId) {
  return releaseState().builds.find((b) => b.id === buildId);
}
function getApproval(approvalId) {
  return releaseState().approvals.find((a) => a.id === approvalId);
}
function getJob(jobId) {
  return releaseState().jobs.find((j) => j.id === jobId);
}
function buildFile(build, path) {
  return build.files.find((f) => f.path === path);
}
function pageReferences(build, page) {
  const entry = build.pages.find((p) => p.page === page);
  return entry ? [entry.entryPath, ...entry.references] : [];
}
function scopeCovers(approval, path, hash) {
  return approval.scope.some((f) => f.path === path && f.hash === hash);
}
function evaluateScope(approval, build, requestedFiles) {
  const checks = [];
  const covered = [];
  const rejected = [];
  if (approval.status !== "\u5DF2\u6279\u51C6") {
    for (const path of requestedFiles) {
      checks.push({ path, ok: false, reason: `\u5BA1\u6279 ${approval.id} \u5F53\u524D\u72B6\u6001\u4E3A\u300C${approval.status}\u300D\uFF0C\u4E0D\u80FD\u4F5C\u4E3A\u53D1\u5E03\u4F9D\u636E` });
      rejected.push(path);
    }
    return {
      ok: false,
      checks,
      covered,
      rejected,
      message: `\u5BA1\u6279 ${approval.id} \u5C1A\u672A\u6279\u51C6\uFF0C\u6CA1\u6709\u5408\u6CD5\u7684\u6587\u4EF6\u8303\u56F4\u53EF\u5F15\u7528\u3002`
    };
  }
  if (approval.buildId !== build.id) {
    for (const path of requestedFiles) {
      const file = buildFile(build, path);
      if (!file) {
        checks.push({ path, ok: false, reason: `\u6587\u4EF6\u4E0D\u5728\u51BB\u7ED3\u7248\u672C ${build.id} \u7684\u6784\u5EFA\u6E05\u5355\u4E2D` });
        rejected.push(path);
        continue;
      }
      if (file.visibility === "\u5185\u90E8") {
        checks.push({ path, ok: false, reason: "\u8C03\u8BD5\u8D44\u6599\u4EC5\u9650\u5185\u90E8\uFF0C\u4E0D\u7EB3\u5165\u516C\u5F00\u53D1\u5E03\u8303\u56F4" });
        rejected.push(path);
        continue;
      }
      const approved = approval.scope.find((f) => f.path === path);
      if (!approved) {
        checks.push({ path, ok: false, reason: `${build.id} \u7684\u65B0\u589E\u8D44\u6599\uFF0C\u4E0D\u5728\u5BA1\u6279 ${approval.id}\uFF08\u9488\u5BF9 ${approval.buildId}\uFF09\u8303\u56F4\u5185\uFF0C\u65E7\u5BA1\u6279\u4E0D\u4F1A\u81EA\u52A8\u653E\u884C` });
        rejected.push(path);
      } else if (approved.hash !== file.hash) {
        checks.push({ path, ok: false, reason: `\u6587\u4EF6\u54C8\u5E0C\u5DF2\u53D8\u5316\uFF1A\u5BA1\u6279\u56FA\u5316 ${approved.hash}\uFF0C\u5F53\u524D\u6784\u5EFA\u4E3A ${file.hash}\uFF0C\u5165\u53E3\u5DF2\u88AB\u66FF\u6362` });
        rejected.push(path);
      } else {
        checks.push({ path, ok: true, reason: `\u4E0E\u5BA1\u6279 ${approval.id} \u56FA\u5316\u7684\u8DEF\u5F84\u548C\u54C8\u5E0C\u4E00\u81F4` });
        covered.push(path);
      }
    }
    return {
      ok: rejected.length === 0,
      checks,
      covered,
      rejected,
      message: rejected.length ? `\u5BA1\u6279 ${approval.id} \u9488\u5BF9 ${approval.buildId}\uFF0C\u4E0D\u80FD\u653E\u884C ${build.id} \u7684 ${rejected.length} \u4E2A\u65B0\u589E/\u53D8\u66F4\u8D44\u6599\uFF0C\u8BF7\u4F7F\u7528\u8BE5\u6784\u5EFA\u7684\u65B0\u5BA1\u6279\u3002` : `\u7533\u8BF7\u6587\u4EF6\u5747\u4E0E\u5BA1\u6279 ${approval.id} \u56FA\u5316\u5185\u5BB9\u4E00\u81F4\u3002`
    };
  }
  for (const path of requestedFiles) {
    const file = buildFile(build, path);
    if (!file) {
      checks.push({ path, ok: false, reason: "\u6587\u4EF6\u4E0D\u5728\u51BB\u7ED3\u7248\u672C\u6784\u5EFA\u6E05\u5355\u4E2D" });
      rejected.push(path);
      continue;
    }
    if (file.visibility === "\u5185\u90E8") {
      checks.push({ path, ok: false, reason: "\u8C03\u8BD5\u8D44\u6599\u672A\u5217\u5165\u516C\u5F00\u5BA1\u6279\u8303\u56F4\uFF0C\u7981\u6B62\u5BF9\u8BBF\u5BA2\u53D1\u5E03" });
      rejected.push(path);
      continue;
    }
    if (scopeCovers(approval, path, file.hash)) {
      checks.push({ path, ok: true, reason: "\u5728\u5BA1\u6279\u8303\u56F4\u5185\uFF0C\u8DEF\u5F84\u4E0E\u54C8\u5E0C\u4E00\u81F4" });
      covered.push(path);
    } else {
      checks.push({ path, ok: false, reason: "\u4E0D\u5728\u5BA1\u6279\u6279\u51C6\u7684\u516C\u5F00\u6587\u4EF6\u8303\u56F4\u5185" });
      rejected.push(path);
    }
  }
  return {
    ok: rejected.length === 0,
    checks,
    covered,
    rejected,
    message: rejected.length ? `\u6709 ${rejected.length} \u4E2A\u6587\u4EF6\u8D85\u51FA\u5BA1\u6279\u8303\u56F4\uFF0C\u6574\u5355\u9A73\u56DE\uFF1B\u8C03\u8BD5\u8D44\u6599\u4FDD\u7559\u5728\u5185\u90E8\u3002` : `\u5168\u90E8 ${covered.length} \u4E2A\u6587\u4EF6\u843D\u5728\u5BA1\u6279 ${approval.id} \u8303\u56F4\u5185\uFF0C\u53EF\u4EA4\u4ED8\u7AD9\u70B9\u3002`
  };
}
function logEvent(draft, action, target, detail, actor = "\u7CFB\u7EDF") {
  draft.events.push({ id: draft.seq, at: (/* @__PURE__ */ new Date()).toLocaleString("zh-CN", { hour12: false }), actor, action, target, detail });
  draft.seq += 1;
}
function saveApproval(input) {
  const build = getBuild(input.buildId);
  if (!build) return { ok: false, message: `\u6CA1\u6709\u627E\u5230\u51BB\u7ED3\u7248\u672C ${input.buildId}` };
  const selected = build.files.filter((f) => input.selectedPaths.includes(f.path));
  const internal = selected.filter((f) => f.visibility === "\u5185\u90E8");
  if (internal.length) {
    return { ok: false, message: `\u8C03\u8BD5\u8D44\u6599\u4E0D\u80FD\u7EB3\u5165\u516C\u5F00\u53D1\u5E03\u5BA1\u6279\uFF1A${internal.map((f) => f.path).join("\u3001")}` };
  }
  if (input.decide && selected.length === 0) {
    return { ok: false, message: "\u6279\u51C6\u524D\u81F3\u5C11\u8981\u52FE\u9009\u4E00\u4E2A\u516C\u5F00\u6587\u4EF6" };
  }
  let approvalId = "";
  updateReleaseState((draft) => {
    const existing = draft.approvals.find((a) => a.buildId === input.buildId && a.status === "\u8349\u7A3F");
    const scope = selected.map((f) => ({ path: f.path, hash: f.hash, kind: f.kind }));
    if (existing) {
      existing.title = input.title;
      existing.requestedBy = input.requestedBy;
      existing.reviewedBy = input.reviewedBy;
      existing.scope = scope;
      existing.note = input.note;
      if (input.decide) {
        existing.status = "\u5DF2\u6279\u51C6";
        existing.decidedAt = (/* @__PURE__ */ new Date()).toLocaleString("zh-CN", { hour12: false });
      }
      approvalId = existing.id;
      logEvent(draft, input.decide ? "\u6279\u51C6\u53D1\u5E03" : "\u66F4\u65B0\u5BA1\u6279\u8349\u7A3F", existing.id, `\u56FA\u5316 ${scope.length} \u4E2A\u516C\u5F00\u6587\u4EF6\uFF08\u6784\u5EFA ${input.buildId}\uFF09`, input.reviewedBy || "\u53D1\u5E03\u4EBA\u5458");
    } else {
      approvalId = `A${draft.seq}`;
      const now = (/* @__PURE__ */ new Date()).toLocaleString("zh-CN", { hour12: false });
      draft.approvals.push({
        id: approvalId,
        buildId: input.buildId,
        title: input.title,
        requestedBy: input.requestedBy,
        reviewedBy: input.reviewedBy,
        createdAt: now,
        decidedAt: input.decide ? now : "",
        status: input.decide ? "\u5DF2\u6279\u51C6" : "\u8349\u7A3F",
        scope,
        note: input.note
      });
      draft.seq += 1;
      logEvent(draft, input.decide ? "\u6279\u51C6\u53D1\u5E03" : "\u63D0\u4EA4\u5BA1\u6279", approvalId, `\u56FA\u5316 ${scope.length} \u4E2A\u516C\u5F00\u6587\u4EF6\uFF08\u6784\u5EFA ${input.buildId}\uFF09`, input.reviewedBy || input.requestedBy);
    }
  });
  return { ok: true, message: input.decide ? `\u5BA1\u6279 ${approvalId} \u5DF2\u6279\u51C6\uFF0C\u8303\u56F4\u5DF2\u56FA\u5316` : `\u5BA1\u6279\u8349\u7A3F ${approvalId} \u5DF2\u4FDD\u5B58`, approvalId };
}
function submitPublish(input) {
  const approval = getApproval(input.approvalId);
  if (!approval) throw new Error(`\u6CA1\u6709\u627E\u5230\u5BA1\u6279 ${input.approvalId}`);
  const build = getBuild(input.buildId);
  if (!build) throw new Error(`\u6CA1\u6709\u627E\u5230\u51BB\u7ED3\u7248\u672C ${input.buildId}`);
  const requestedFiles = input.requestedFiles ?? pageReferences(build, input.page);
  const verdict = evaluateScope(approval, build, requestedFiles);
  const now = (/* @__PURE__ */ new Date()).toLocaleString("zh-CN", { hour12: false });
  let job;
  updateReleaseState((draft) => {
    const jobId = `J${draft.seq}`;
    draft.seq += 1;
    job = {
      id: jobId,
      approvalId: input.approvalId,
      buildId: input.buildId,
      site: input.site,
      page: input.page,
      requestedAt: now,
      requestedBy: input.requestedBy,
      status: verdict.ok ? "\u5DF2\u4EA4\u4ED8" : "\u5DF2\u9A73\u56DE",
      requestedFiles,
      checks: verdict.checks,
      message: verdict.message,
      deliveredAt: verdict.ok ? now : ""
    };
    draft.jobs.push(job);
    if (verdict.ok) {
      for (const path of verdict.covered) {
        const file = buildFile(build, path);
        if (!file || file.visibility !== "\u516C\u5F00") continue;
        const siteFile = {
          site: input.site,
          page: input.page,
          path: file.path,
          kind: file.kind,
          hash: file.hash,
          deliveredBy: jobId,
          deliveredAt: now
        };
        const idx = draft.siteFiles.findIndex((s) => s.site === input.site && s.path === path);
        if (idx >= 0) draft.siteFiles[idx] = siteFile;
        else draft.siteFiles.push(siteFile);
      }
      logEvent(draft, "\u7AD9\u70B9\u4EA4\u4ED8", jobId, `${input.site} \u4EA4\u4ED8 ${verdict.covered.length} \u4E2A\u516C\u5F00\u6587\u4EF6\uFF08\u5BA1\u6279 ${input.approvalId}\uFF09`);
    } else {
      logEvent(draft, "\u9A73\u56DE\u53D1\u5E03", jobId, verdict.message);
    }
  });
  return { ok: verdict.ok, job, message: verdict.message };
}
function retryPublish(originalJobId, operator) {
  const original = getJob(originalJobId);
  if (!original) return { ok: false, message: `\u6CA1\u6709\u627E\u5230\u53D1\u5E03\u4EFB\u52A1 ${originalJobId}` };
  const approval = getApproval(original.approvalId);
  if (!approval) return { ok: false, message: "\u539F\u4EFB\u52A1\u5F15\u7528\u7684\u5BA1\u6279\u5DF2\u4E0D\u5B58\u5728" };
  const build = getBuild(original.buildId);
  if (!build) return { ok: false, message: "\u539F\u4EFB\u52A1\u5F15\u7528\u7684\u51BB\u7ED3\u7248\u672C\u5DF2\u4E0D\u5B58\u5728" };
  const allowedPaths = new Set(approval.scope.map((f) => f.path));
  const retryFiles = original.requestedFiles.filter((p) => allowedPaths.has(p));
  const dropped = original.requestedFiles.filter((p) => !allowedPaths.has(p));
  const verdict = evaluateScope(approval, build, retryFiles);
  const now = (/* @__PURE__ */ new Date()).toLocaleString("zh-CN", { hour12: false });
  let job;
  updateReleaseState((draft) => {
    const jobId = `J${draft.seq}`;
    draft.seq += 1;
    job = {
      id: jobId,
      approvalId: approval.id,
      buildId: build.id,
      site: original.site,
      page: original.page,
      requestedAt: now,
      requestedBy: operator,
      status: verdict.ok ? "\u5DF2\u91CD\u8BD5" : "\u5DF2\u9A73\u56DE",
      requestedFiles: retryFiles,
      checks: [
        ...verdict.checks,
        ...dropped.map((path) => ({ path, ok: false, reason: "\u91CD\u8BD5\u4EC5\u91CD\u653E\u5BA1\u6279\u539F\u59CB\u8303\u56F4\uFF0C\u8BE5\u6587\u4EF6\u88AB\u81EA\u52A8\u5254\u9664" }))
      ],
      message: verdict.ok ? `\u6309\u5BA1\u6279 ${approval.id} \u539F\u59CB\u8303\u56F4\u91CD\u8BD5\u6210\u529F\uFF1B\u4EC5\u4F5C\u7528\u4E8E ${original.site}\uFF0C\u5176\u5B83\u7AD9\u70B9\u5DF2\u4EA4\u4ED8\u5185\u5BB9\u4E0D\u53D7\u5F71\u54CD\u3002` : verdict.message,
      deliveredAt: verdict.ok ? now : ""
    };
    draft.jobs.push(job);
    if (verdict.ok) {
      for (const path of verdict.covered) {
        const file = buildFile(build, path);
        if (!file || file.visibility !== "\u516C\u5F00") continue;
        const siteFile = {
          site: original.site,
          page: original.page,
          path: file.path,
          kind: file.kind,
          hash: file.hash,
          deliveredBy: jobId,
          deliveredAt: now
        };
        const idx = draft.siteFiles.findIndex((s) => s.site === original.site && s.path === path);
        if (idx >= 0) draft.siteFiles[idx] = siteFile;
        else draft.siteFiles.push(siteFile);
      }
      logEvent(draft, "\u91CD\u8BD5\u4EA4\u4ED8", jobId, `\u91CD\u653E\u5BA1\u6279 ${approval.id} \u539F\u59CB\u8303\u56F4\u81F3 ${original.site}\uFF0C\u4E0D\u5F71\u54CD\u5176\u5B83\u7AD9\u70B9`);
    } else {
      logEvent(draft, "\u91CD\u8BD5\u9A73\u56DE", jobId, verdict.message);
    }
  });
  return { ok: verdict.ok, job, message: job?.message ?? verdict.message };
}
function publicFilesOfSite(site) {
  return releaseState().siteFiles.filter((s) => s.site === site);
}
function visitorView(site, page) {
  const delivered = publicFilesOfSite(site).filter((s) => s.page === page);
  const servedPaths = new Set(delivered.map((s) => s.path));
  const jobs = releaseState().jobs.filter((j) => j.site === site && j.page === page && (j.status === "\u5DF2\u4EA4\u4ED8" || j.status === "\u5DF2\u91CD\u8BD5"));
  const latest = jobs[jobs.length - 1];
  const paths = latest ? latest.requestedFiles : delivered.map((s) => s.path);
  const hashOf = (path) => delivered.find((s) => s.path === path)?.hash ?? "";
  return {
    site,
    page,
    resources: paths.map((path) => ({
      path,
      kind: delivered.find((s) => s.path === path)?.kind ?? "\u672A\u77E5",
      served: servedPaths.has(path),
      hash: hashOf(path)
    }))
  };
}
function releaseSnapshot() {
  const state = releaseState();
  return {
    builds: state.builds.length,
    approvals: state.approvals.length,
    approved: state.approvals.filter((a) => a.status === "\u5DF2\u6279\u51C6").length,
    jobs: state.jobs.length,
    delivered: state.jobs.filter((j) => j.status === "\u5DF2\u4EA4\u4ED8" || j.status === "\u5DF2\u91CD\u8BD5").length,
    rejected: state.jobs.filter((j) => j.status === "\u5DF2\u9A73\u56DE").length,
    publicFiles: state.siteFiles.length,
    internalKept: state.builds.reduce(
      (sum, b) => sum + b.files.filter((f) => f.visibility === "\u5185\u90E8").length,
      0
    )
  };
}

// ../.verify/release.test.ts
var passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  \u2713 ${name}`);
}
resetReleaseState();
var initial = releaseSnapshot();
console.log("1) \u51BB\u7ED3\u7248\u672C\u4E0E\u9875\u9762\u5B9E\u9645\u8D44\u6E90");
check("B1 \u5DE5\u4F5C\u53F0\u9875\u9762\u5F15\u7528 = \u5165\u53E3 + 3 \u4E2A\u8D44\u6E90", () => {
  const b1 = getBuild("B1");
  const refs = pageReferences(b1, "\u5DE5\u4F5C\u53F0");
  assert.deepEqual(refs, ["/index.html", "/assets/index-B1a1.js", "/assets/shared-B1c3.js", "/assets/index-B1d4.css"]);
});
check("\u4E24\u9875\u9762\u5171\u7528 shared-B1c3 \u811A\u672C", () => {
  const b1 = getBuild("B1");
  const wb = pageReferences(b1, "\u5DE5\u4F5C\u53F0");
  const bb = pageReferences(b1, "\u73B0\u573A\u7B80\u62A5");
  assert.ok(wb.includes("/assets/shared-B1c3.js") && bb.includes("/assets/shared-B1c3.js"));
});
check("B1 \u542B 2 \u4EFD\u5185\u90E8\u8C03\u8BD5 sourcemap", () => {
  const b1 = getBuild("B1");
  assert.equal(b1.files.filter((f) => f.visibility === "\u5185\u90E8").length, 2);
});
console.log("2) \u5BA1\u6279\u8303\u56F4\uFF08\u8DEF\u5F84 + \u54C8\u5E0C\u56FA\u5316\uFF0C\u8C03\u8BD5\u8D44\u6599\u7981\u6B62\u5165\u8303\u56F4\uFF09");
check("\u5BA1\u6279 A1 \u5DF2\u6279\u51C6\u4E14\u53EA\u542B 6 \u4E2A\u516C\u5F00\u6587\u4EF6", () => {
  const a1 = getApproval("A1");
  assert.equal(a1.status, "\u5DF2\u6279\u51C6");
  assert.equal(a1.scope.length, 6);
  assert.ok(a1.scope.every((f) => f.kind !== "\u8C03\u8BD5\u8D44\u6599"));
});
check("\u5C1D\u8BD5\u628A sourcemap \u7EB3\u5165\u5BA1\u6279\u4F1A\u88AB\u62D2\u7EDD", () => {
  const r = saveApproval({
    buildId: "B1",
    title: "t",
    requestedBy: "x",
    reviewedBy: "y",
    selectedPaths: ["/assets/index-B1a1.js.map"],
    decide: true,
    note: ""
  });
  assert.equal(r.ok, false);
  assert.match(r.message, /调试资料/);
});
console.log("3) \u540C\u7248\u672C\u53D1\u5E03\u8303\u56F4\u6838\u5BF9");
check("\u5DE5\u4F5C\u53F0 4 \u4E2A\u516C\u5F00\u6587\u4EF6\u5168\u90E8\u843D\u5728 A1 \u8303\u56F4 \u2192 \u901A\u8FC7", () => {
  const b1 = getBuild("B1");
  const v = evaluateScope(getApproval("A1"), b1, pageReferences(b1, "\u5DE5\u4F5C\u53F0"));
  assert.equal(v.ok, true);
  assert.equal(v.rejected.length, 0);
});
check("\u7B80\u62A5\u7533\u8BF7\u5939\u5E26 sourcemap \u2192 \u8D8A\u754C\u62E6\u622A\uFF0C\u6574\u5355\u4E0D\u901A\u8FC7", () => {
  const b1 = getBuild("B1");
  const files = [...pageReferences(b1, "\u73B0\u573A\u7B80\u62A5"), "/assets/desk-B1b2.js.map"];
  const v = evaluateScope(getApproval("A1"), b1, files);
  assert.equal(v.ok, false);
  assert.deepEqual(v.rejected, ["/assets/desk-B1b2.js.map"]);
});
console.log("4) \u65E7\u5BA1\u6279\u4E0D\u653E\u884C\u65B0\u6784\u5EFA\uFF08\u6838\u5FC3\u5267\u60C5\uFF09");
check("A1\uFF08\u9488\u5BF9 B1\uFF09\u6838\u5BF9 B2\uFF1A\u66FF\u6362\u5165\u53E3 + \u65B0\u589E\u811A\u672C/\u6837\u5F0F\u88AB\u62E6\uFF0C\u5171\u7528\u811A\u672C\u4ECD\u901A\u8FC7", () => {
  const b2 = getBuild("B2");
  const v = evaluateScope(getApproval("A1"), b2, pageReferences(b2, "\u73B0\u573A\u7B80\u62A5"));
  assert.equal(v.ok, false);
  assert.ok(v.rejected.includes("/desk.html"));
  assert.ok(v.rejected.includes("/assets/desk-B2f7.js"));
  assert.ok(v.rejected.includes("/assets/bulletin-B2g8.css"));
  assert.deepEqual(v.covered, ["/assets/shared-B1c3.js"]);
  const deskCheck = v.checks.find((c) => c.path === "/desk.html");
  assert.match(deskCheck.reason, /哈希已变化/);
});
check("B2 \u65B0\u589E\u8C03\u8BD5\u8D44\u6599\u540C\u6837\u4E0D\u80FD\u88AB A1 \u653E\u884C", () => {
  const b2 = getBuild("B2");
  const v = evaluateScope(getApproval("A1"), b2, ["/assets/desk-B2f7.js.map"]);
  assert.equal(v.ok, false);
  assert.match(v.checks[0].reason, /内部/);
});
console.log("5) \u63D0\u4EA4\u53D1\u5E03\uFF1A\u6210\u529F\u4EA4\u4ED8\u5199\u7AD9\u70B9\u6587\u4EF6\uFF0C\u9A73\u56DE\u4E0D\u5199\u4EFB\u4F55\u6587\u4EF6");
var siteFilesBefore = publicFilesOfSite("verify-site.test").length;
check("\u5408\u89C4\u53D1\u5E03\u5230\u65B0\u7AD9\u70B9 \u2192 \u5DF2\u4EA4\u4ED8\u4E14\u53EA\u767B\u8BB0\u516C\u5F00\u6587\u4EF6", () => {
  const r = submitPublish({
    approvalId: "A1",
    buildId: "B1",
    site: "verify-site.test",
    page: "\u5DE5\u4F5C\u53F0",
    requestedBy: "\u6D4B\u8BD5"
  });
  assert.equal(r.ok, true);
  assert.equal(r.job.status, "\u5DF2\u4EA4\u4ED8");
  const files = publicFilesOfSite("verify-site.test");
  assert.equal(files.length, 4);
  assert.ok(files.every((f) => f.kind !== "\u8C03\u8BD5\u8D44\u6599"));
});
check("\u8D8A\u754C\u53D1\u5E03 \u2192 \u5DF2\u9A73\u56DE\uFF0C\u7AD9\u70B9\u6587\u4EF6\u4E0D\u589E\u52A0", () => {
  const r = submitPublish({
    approvalId: "A1",
    buildId: "B2",
    site: "verify-site.test",
    page: "\u73B0\u573A\u7B80\u62A5",
    requestedBy: "\u6D4B\u8BD5"
  });
  assert.equal(r.ok, false);
  assert.equal(r.job.status, "\u5DF2\u9A73\u56DE");
  assert.equal(publicFilesOfSite("verify-site.test").length, siteFilesBefore + 4);
});
console.log("6) \u91CD\u8BD5\u53EA\u91CD\u653E\u539F\u5BA1\u6279\u8303\u56F4\uFF0C\u4E14\u4E0D\u5F71\u54CD\u5176\u5B83\u5DF2\u4EA4\u4ED8\u7AD9\u70B9");
var rejectedJob = (() => {
  const b1 = getBuild("B1");
  const r = submitPublish({
    approvalId: "A1",
    buildId: "B1",
    site: "retry-site.test",
    page: "\u73B0\u573A\u7B80\u62A5",
    requestedBy: "\u6D4B\u8BD5",
    requestedFiles: [...pageReferences(b1, "\u73B0\u573A\u7B80\u62A5"), "/assets/desk-B1b2.js.map"]
  });
  assert.equal(r.ok, false);
  return r.job.id;
})();
check("\u91CD\u8BD5\u88AB\u9A73\u56DE\u4EFB\u52A1\uFF1A\u81EA\u52A8\u5254\u9664 sourcemap\uFF0C\u4EC5\u4EA4\u4ED8 A1 \u539F\u59CB 3 \u6587\u4EF6", () => {
  const r = retryPublish(rejectedJob, "\u6D4B\u8BD5");
  assert.equal(r.ok, true);
  assert.equal(r.job.status, "\u5DF2\u91CD\u8BD5");
  assert.deepEqual(r.job.requestedFiles.sort(), ["/desk.html", "/assets/desk-B1b2.js", "/assets/shared-B1c3.js"].sort());
  assert.ok(r.job.checks.some((c) => c.path === "/assets/desk-B1b2.js.map" && !c.ok));
  assert.equal(publicFilesOfSite("retry-site.test").length, 3);
});
var workbenchHashBefore = publicFilesOfSite("verify-site.test").map((f) => f.hash).join("|");
check("\u91CD\u8BD5\u4E0D\u6539\u52A8\u5176\u5B83\u7AD9\u70B9\u5DF2\u4EA4\u4ED8\u5185\u5BB9", () => {
  const after2 = publicFilesOfSite("verify-site.test").map((f) => f.hash).join("|");
  assert.equal(after2, workbenchHashBefore);
});
console.log("7) \u8BBF\u5BA2\u89C6\u89D2\uFF1A\u6B63\u5F0F\u9875\u9762\u53EA\u52A0\u8F7D\u5230\u516C\u5F00\u6587\u4EF6\uFF0C\u65E0\u8C03\u8BD5\u8D44\u6599");
check("\u8BBF\u5BA2\u6253\u5F00\u5DE5\u4F5C\u53F0\u7AD9\u70B9\uFF1A4 \u4E2A\u8D44\u6E90\u5168\u90E8\u53EF\u52A0\u8F7D\u4E14\u65E0 sourcemap", () => {
  const view = visitorView("verify-site.test", "\u5DE5\u4F5C\u53F0");
  assert.equal(view.resources.length, 4);
  assert.ok(view.resources.every((r) => r.served));
  assert.ok(view.resources.every((r) => !r.path.endsWith(".map")));
});
check("\u79CD\u5B50\u4E2D\u5DE5\u4F5C\u53F0\u7AD9\u70B9\u4E0E\u7B80\u62A5\u7AD9\u70B9\u5404\u81EA\u72EC\u7ACB\u3001\u6587\u4EF6\u4E92\u4E0D\u4E32\u6270", () => {
  const wb = publicFilesOfSite("workbench.example.test");
  const bb = publicFilesOfSite("bulletin.example.test");
  assert.equal(wb.length, 4);
  assert.equal(bb.length, 3);
  assert.ok(wb.every((f) => f.site === "workbench.example.test"));
  assert.ok(bb.every((f) => f.site === "bulletin.example.test"));
  assert.equal([...wb, ...bb].filter((f) => f.kind === "\u8C03\u8BD5\u8D44\u6599").length, 0);
});
console.log("8) \u5BA1\u6279\u72B6\u6001\u4FDD\u62A4");
check("\u672A\u6279\u51C6\uFF08\u8349\u7A3F A2\uFF09\u4E0D\u80FD\u4F5C\u4E3A\u53D1\u5E03\u4F9D\u636E", () => {
  const b2 = getBuild("B2");
  const v = evaluateScope(getApproval("A2"), b2, pageReferences(b2, "\u5DE5\u4F5C\u53F0"));
  assert.equal(v.ok, false);
  assert.match(v.message, /尚未批准/);
});
check("\u6309 B2 \u5B9E\u9645\u516C\u5F00\u6587\u4EF6\u767B\u8BB0\u5E76\u6279\u51C6 A2 \u540E\uFF0CB2 \u7B80\u62A5\u53EF\u53D1\u5E03", () => {
  const b2 = getBuild("B2");
  const selected = b2.files.filter((f) => f.visibility === "\u516C\u5F00").map((f) => f.path);
  const r = saveApproval({
    buildId: "B2",
    title: "B2 \u6B63\u5F0F\u5BA1\u6279",
    requestedBy: "\u9648\u6668",
    reviewedBy: "\u5468\u5C9A",
    selectedPaths: selected,
    decide: true,
    note: ""
  });
  assert.equal(r.ok, true);
  const pub = submitPublish({
    approvalId: r.approvalId,
    buildId: "B2",
    site: "bulletin-b2.test",
    page: "\u73B0\u573A\u7B80\u62A5",
    requestedBy: "\u6D4B\u8BD5"
  });
  assert.equal(pub.ok, true);
  const delivered = publicFilesOfSite("bulletin-b2.test");
  assert.equal(delivered.length, 4);
  assert.ok(delivered.every((f) => f.kind !== "\u8C03\u8BD5\u8D44\u6599"));
});
resetReleaseState();
var after = releaseSnapshot();
assert.deepEqual(after, initial);
console.log(`
\u5168\u90E8 ${passed} \u9879\u9A8C\u8BC1\u901A\u8FC7\uFF1B\u91CD\u7F6E\u540E\u72B6\u6001\u4E0E\u79CD\u5B50\u4E00\u81F4\uFF08builds=${after.builds}, jobs=${after.jobs}, publicFiles=${after.publicFiles}, internalKept=${after.internalKept}\uFF09`);
