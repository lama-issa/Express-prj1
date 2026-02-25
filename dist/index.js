"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var images_1 = require("./routes/images");
var app = (0, express_1.default)();
var port = 3000;
app.use("/api/images", images_1.default);
app.listen(port, function () {
    console.log("Server running on http://localhost:".concat(port));
});
exports.default = app;
