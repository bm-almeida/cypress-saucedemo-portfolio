const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://www.saucedemo.com",
    video: false,
    },
  });
