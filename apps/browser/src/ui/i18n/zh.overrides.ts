/**
 * 手工修正/补充的界面译文。
 *
 * 批量机器翻译（见 scripts/i18n/translate-ui-strings.ts）负责覆盖率，
 * 这里放高频、关键或机器翻译不准确的词条；后写入的键覆盖生成词典。
 */
export const ZH_OVERRIDES: Readonly<Record<string, string>> = {
  // 关键设置项
  'Show context usage': '显示上下文占用',
  'Show the context window usage next to the model selector.':
    '在模型选择器旁显示上下文窗口使用情况。',
  'Text size': '文字大小',
  'Global instructions': '全局提示词',
  'Default tool approval': '默认工具审批',
  'Interface language': '界面语言',
  'Auto-compact context': '自动压缩上下文',
  'Enable auto-compact': '开启自动压缩',
  'Summarize the conversation automatically when context usage reaches the selected percentage. When disabled, compress manually from the chat input with /compact.':
    '当上下文占用达到所选比例时自动总结对话；关闭后可在聊天输入框用 /compact 手动压缩。',
  'Compaction threshold': '压缩阈值',
  "Summarize the conversation automatically once a session reaches 80% of the model's context window. When disabled, compress manually from the chat input with /compact.":
    '当会话达到模型上下文窗口的 80% 时自动总结对话；关闭后可在对话输入框用 /compact 手动压缩。',

  // 常用单词/短标签
  Search: '搜索',
  'New Chat': '新建对话',
  'New chat': '新建对话',
  'Open settings': '打开设置',
  'Copy error': '复制错误信息',
  'Saving...': '保存中…',
  Loading: '加载中',
  'Loading...': '加载中…',
  Create: '创建',
  Add: '添加',
  Remove: '移除',
  Edit: '编辑',
  Delete: '删除',
  Rename: '重命名',
  Close: '关闭',
  Back: '返回',
  Next: '下一步',
  Finish: '完成',
  Skip: '跳过',
  Done: '完成',
  Apply: '应用',
  Reset: '重置',
  Default: '默认',
  Enable: '启用',
  Disable: '禁用',
  Yes: '是',
  No: '否',
  Error: '错误',
  Warning: '警告',
  Success: '成功',
  Context: '上下文',
  Model: '模型',
  Provider: '服务商',
  Session: '会话',
  Tool: '工具',
  Permission: '权限',
  Workspace: '工作区',
  Agent: '智能体',
  Approve: '批准',
  Deny: '拒绝',
  Approvals: '审批',

  // 修正机器翻译
  Expires: '过期时间',
  'Check Again': '重新检查',
  'Always Allow': '始终允许',
  'Always Ask': '始终询问',

  // 思考强度标签
  Off: '关闭',
  Minimal: '最小',
  High: '高',
  Medium: '中',
  Low: '低',
  'Extra High': '极高',
  'Extra high': '极高',
  Max: '最高',

  // 自定义模型思考模式
  'Thinking modes': '思考模式',
  'Reasoning effort': '思考强度',
  'This model ID already exists.': '该模型 ID 已存在。',

  // 侧栏、文件树与输入框占位
  'Use / to plan and run commands. Use @ for context.':
    '输入 / 运行命令，输入 @ 添加上下文。',
  'Use / to plan and run commands. Use @ for context. Press ↵ to send now':
    '输入 / 运行命令，输入 @ 添加上下文。按 ↵ 立即发送',
  'Group by Age': '按时间分组',
  'Group by Workspace': '按工作区分组',
  'Group by workspace': '按工作区分组',
  'Hide sidebar': '隐藏侧边栏',
  'Show sidebar': '显示侧边栏',
  'Hide file tree': '隐藏文件树',
  'Show file tree': '显示文件树',
  'Pin globally': '全局置顶',
  'Unpin globally': '取消全局置顶',
  'Open file': '打开文件',
  'Search agents...': '搜索智能体…',
  'Connect workspace': '连接工作区',
  'New agent': '新建智能体',

  // 侧栏日期分组
  Today: '今天',
  Yesterday: '昨天',
  'Last 7 days': '最近 7 天',
  'Last 30 days': '最近 30 天',
  Older: '更早',

  // 设置页遗漏文案
  'Clear last 24 hours': '清除最近 24 小时',
  'Clear all time': '清除全部时间',
  Clearing: '清除中',
  'Clearing...': '清除中…',
  'View All': '查看全部',
  Collapse: '收起',
  'Chats you archive will appear here.': '归档的对话会显示在这里。',
  'No matching archived chats.': '没有匹配的归档对话。',
  'Couldn’t load archived chats. Please try again.':
    '加载归档对话失败，请重试。',
  'Loading archived chats': '正在加载归档对话',
  'Search archived chats': '搜索归档对话',
  'Load more': '加载更多',
  'Open the data folder for troubleshooting or reset stagewise to a clean setup.':
    '打开数据文件夹以进行故障排除，或将 stagewise pro 重置为干净配置。',

  // 右键菜单
  'Fork chat': '复刻对话',
  'Mark as unread': '标记为未读',
  Unpin: '取消全局置顶',
  Archive: '归档',
  'Permanently delete': '永久删除',
  'Copy instance ID': '复制实例 ID',
  'Open data directory': '打开数据目录',

  // 聊天与工具界面
  'Working...': '正在处理…',
  'Still on it…': '仍在处理…',
  'Click to see full file': '点击查看完整文件',
  Cancel: '取消',
  'Reading file...': '正在读取文件…',
  Found: '找到',
  Listed: '已列出',
  Created: '已创建',
  Updated: '已更新',
  Enabled: '已启用',
  Read: '已读取',
  'Read log': '读取日志',
  'Read shell output': '读取终端输出',
  'Read memory': '读取记忆',
  'Read latest docs': '读取最新文档',
  Script: '脚本',
  Result: '结果',
  Thought: '思考',
  'Stop watcher': '停止监听',
  'Creating plan…': '正在创建计划…',
  Implement: '实施',
  'Ask only for risky commands': '仅对高风险命令询问',
  Finished: '已完成',

  // 明暗主题切换
  'Switch to dark mode': '切换到暗黑模式',
  'Switch to light mode': '切换到浅色模式',
};
