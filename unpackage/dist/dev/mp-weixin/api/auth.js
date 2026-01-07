"use strict";
require("../common/vendor.js");
const utils_mock = require("../utils/mock.js");
function loginApi(data) {
  {
    return utils_mock.mockLogin(data.username, data.password);
  }
}
exports.loginApi = loginApi;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/auth.js.map
