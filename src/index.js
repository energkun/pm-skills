// src/index.js - pm-skills 插件注册入口
// 这是一个纯 skill 包，无需注册 tools 或 commands
// Skills 通过 openclaw.plugin.json 中的 skills 目录自动加载

function register(api) {
  // 纯 skill 插件，无需注册额外能力
  // 所有 skill 行为在 skills/*/SKILL.md 中定义
  console.log('[pm-skills] 产品经理技能包已加载');
}

module.exports = { register };
