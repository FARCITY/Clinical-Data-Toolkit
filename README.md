# Clinical-Data-Toolkit · 临床研究数据清洗

统一缺失值，核对重复编号和异常字段，分别导出清洗数据与检查日志。

Local CSV quality checks and descriptive summaries.

![界面预览](preview.png)

## 开始使用

1. 下载本目录，保留文件相对位置，双击 index.html。
2. 使用内置样例或按 example.csv 表头导入 UTF-8 CSV。调整筛选后点击「应用」。
3. 导出结果并检查。请勿提交敏感信息或原始研究文件。

## 数据与方法

模拟数据 · 含预设错误。

接受 UTF-8 CSV，支持带引号的逗号和换行。去除字段首尾空白，除编号外将 NA、N/A、NULL、NaN、缺失、—、未填 视为空。仅删除与同编号首条记录完全相同的行。对 age、tbsa_pct、death_28d 做预设范围检查，保留冲突和异常。Excel 工作簿请先另存为 CSV。导出时为潜在公式文本加单引号。

## 验证

安装 Node.js 20 或更新版本后运行 `node test.cjs`。无需安装 npm 依赖。

## Quick start

Open index.html in a modern browser. Try the bundled example or import a UTF-8 CSV with the same columns. Use the export button to save results. No install is needed for the offline demo. Research and education only. Do not use identifiable records or make clinical decisions from these outputs.
