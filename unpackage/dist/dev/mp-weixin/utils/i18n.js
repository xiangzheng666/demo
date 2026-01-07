"use strict";
const common_vendor = require("../common/vendor.js");
const locales_zh = require("../locales/zh.js");
const locales_en = require("../locales/en.js");
function getSystemLanguage() {
  const systemInfo = common_vendor.index.getSystemInfoSync();
  const systemLang = systemInfo.language;
  if (systemLang && systemLang.indexOf("zh") !== -1) {
    return "zh";
  }
  return "en";
}
function initI18n() {
  let locale = common_vendor.index.getStorageSync("locale") || getSystemLanguage();
  common_vendor.index.setStorageSync("locale", locale);
  const messages = {
    zh: {
      ...locales_zh.zhLocale
    },
    en: {
      ...locales_en.enLocale
    }
  };
  const i18n = common_vendor.createI18n({
    locale,
    fallbackLocale: "en",
    messages,
    legacy: false,
    // 使用 Composition API 模式
    globalInjection: true
    // 全局注入 $t
  });
  return i18n;
}
exports.initI18n = initI18n;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/i18n.js.map
