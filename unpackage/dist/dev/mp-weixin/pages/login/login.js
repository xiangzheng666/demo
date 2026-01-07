"use strict";
const common_vendor = require("../../common/vendor.js");
const api_auth = require("../../api/auth.js");
const _sfc_main = {
  name: "LoginPage",
  data() {
    return {
      form: {
        username: "",
        password: "",
        remember: false
      },
      rules: {
        username: [
          {
            required: true,
            message: this.$t("login.usernameRequired"),
            trigger: ["blur", "change"]
          },
          {
            min: 3,
            max: 20,
            message: this.$t("login.usernameLength"),
            trigger: ["blur", "change"]
          }
        ],
        password: [
          {
            required: true,
            message: this.$t("login.passwordRequired"),
            trigger: ["blur", "change"]
          },
          {
            min: 6,
            message: this.$t("login.passwordLength"),
            trigger: ["blur", "change"]
          }
        ]
      },
      loading: false,
      formBorder: "surround",
      primaryColor: "#2979ff",
      btnStyle: {
        width: "100%",
        height: "88rpx",
        borderRadius: "44rpx"
      }
    };
  },
  onLoad() {
  },
  onReady() {
  },
  methods: {
    // 处理登录
    async handleLogin() {
      await this.$refs.loginFormRef.validate().catch((err) => {
        common_vendor.index.__f__("log", "at pages/login/login.vue:155", "表单验证失败", err);
        return;
      });
      this.loading = true;
      try {
        const response = await api_auth.loginApi(this.form);
        common_vendor.index.setStorageSync("token", response.data.token);
        if (this.form.remember) {
          common_vendor.index.setStorageSync("userInfo", response.data.user);
        }
        common_vendor.index.setStorageSync("isLoggedIn", true);
        common_vendor.index.showToast({
          title: this.$t("login.loginSuccess"),
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.switchTab({
            url: "/pages/index/index"
          });
        }, 1500);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/login/login.vue:185", "登录失败", error);
        common_vendor.index.showToast({
          title: error.message || this.$t("login.loginFailed"),
          icon: "none",
          duration: 2e3
        });
      } finally {
        this.loading = false;
      }
    },
    // 处理忘记密码
    handleForgetPassword() {
      common_vendor.index.navigateTo({
        url: "/pages/login/forget-password"
      });
    },
    // 处理注册
    handleRegister() {
      common_vendor.index.navigateTo({
        url: "/pages/login/register"
      });
    }
  }
};
if (!Array) {
  const _component_u__image = common_vendor.resolveComponent("u--image");
  const _component_u__input = common_vendor.resolveComponent("u--input");
  const _component_u_form_item = common_vendor.resolveComponent("u-form-item");
  const _component_u__form = common_vendor.resolveComponent("u--form");
  const _component_u_checkbox = common_vendor.resolveComponent("u-checkbox");
  const _component_u_checkbox_group = common_vendor.resolveComponent("u-checkbox-group");
  const _component_u_button = common_vendor.resolveComponent("u-button");
  const _component_u__text = common_vendor.resolveComponent("u--text");
  (_component_u__image + _component_u__input + _component_u_form_item + _component_u__form + _component_u_checkbox + _component_u_checkbox_group + _component_u_button + _component_u__text)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      src: "/static/logo.png",
      width: "120px",
      height: "120px",
      radius: 10,
      shape: "circle"
    }),
    b: common_vendor.o(($event) => $data.form.username = $event),
    c: common_vendor.p({
      placeholder: _ctx.$t("login.usernamePlaceholder"),
      border: $data.formBorder,
      clearable: true,
      modelValue: $data.form.username
    }),
    d: common_vendor.p({
      prop: "username",
      label: _ctx.$t("login.username"),
      borderBottom: true
    }),
    e: common_vendor.o(($event) => $data.form.password = $event),
    f: common_vendor.p({
      type: "password",
      placeholder: _ctx.$t("login.passwordPlaceholder"),
      border: $data.formBorder,
      clearable: true,
      modelValue: $data.form.password
    }),
    g: common_vendor.p({
      prop: "password",
      label: _ctx.$t("login.password"),
      borderBottom: true
    }),
    h: common_vendor.sr("loginFormRef", "e4e4508d-1"),
    i: common_vendor.p({
      model: $data.form,
      rules: $data.rules
    }),
    j: common_vendor.t(_ctx.$t("login.rememberMe")),
    k: common_vendor.o(($event) => $data.form.remember = $event),
    l: common_vendor.p({
      name: true,
      ["icon-size"]: 14,
      modelValue: $data.form.remember
    }),
    m: common_vendor.o($options.handleLogin),
    n: common_vendor.p({
      type: "primary",
      text: _ctx.$t("login.loginBtn"),
      loading: $data.loading,
      customStyle: $data.btnStyle
    }),
    o: common_vendor.o($options.handleForgetPassword),
    p: common_vendor.p({
      text: _ctx.$t("login.forgetPassword"),
      color: $data.primaryColor,
      size: "14",
      lineHeight: 20
    }),
    q: common_vendor.o($options.handleRegister),
    r: common_vendor.p({
      text: _ctx.$t("login.register"),
      color: $data.primaryColor,
      size: "14",
      lineHeight: 20
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e4e4508d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/login.js.map
