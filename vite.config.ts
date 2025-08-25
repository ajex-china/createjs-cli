import { defineConfig, loadEnv } from "vite";
import path from "path";
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    base: env.VITE_BASE_PATH,
    resolve: {
      extensions: [".ts", ".js", ".tsx", ".jsx"], // 确保包含 .js
      alias: {
        "@": "/src",
      },
    },
    define: {
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "true",
      __Admin_VERSION__: JSON.stringify(process.env.npm_package_version),
    },
    server: {
      host: "0.0.0.0", // 监听所有地址
      port: 3000,
    },
    build: {
      outDir: path.resolve(__dirname, `dist`),
      sourcemap: true,
      assetsDir: "assets",
      chunkSizeWarningLimit: 2000,
      rollupOptions: {
        // 如果需要多个页面
        // input: {
        //   main: path.resolve(__dirname, "index.html"),
        //   test: path.resolve(__dirname, "test.html"),
        // },
        // 打包后文件归类
        output: {
          chunkFileNames: "static/js/[name]-[hash].js",
          entryFileNames: "static/js/[name]-[hash].js",
          assetFileNames: "static/[ext]/[name]-[hash].[ext]",
        },
      },
      minify: "terser",
      // terserOptions: {
      //   compress: {
      //     drop_console: true, // 生产环境去除console
      //     drop_debugger: true, // 生产环境去除debugger
      //   },
      // },
    },
  };
});
