"use strict";
function mockLogin(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === "admin" && password === "123456") {
        resolve({
          code: 200,
          data: {
            token: "mock_token_" + Date.now(),
            user: {
              id: 1,
              username: "admin",
              nickname: "管理员",
              avatar: "/static/logo.png"
            }
          },
          message: "登录成功"
        });
      } else {
        reject({
          code: 401,
          message: "用户名或密码错误"
        });
      }
    }, 1e3);
  });
}
exports.mockLogin = mockLogin;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/mock.js.map
