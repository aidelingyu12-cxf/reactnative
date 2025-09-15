module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['module:babel-preset-expo'],
    plugins: [
      [
        "module-resolver",
        {
          root: ["./src"], // 项目根目录
          alias: {
            "@pages": "./src/pages",
            "@navigator": "./src/navigator"
          },
          extensions: [".ts", ".tsx", ".js", ".json"],
        },
      ]
    ]
  };
};

