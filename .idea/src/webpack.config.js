const path = require("path");
const ESLintPlugin = require("eslint-webpack-plugin");
const { BundleAnalyzerPlugin } = require("webpack-bundle-analyzer");

module.exports = {
    entry: "./src/index.ts",

    output: {
        filename: "bundle.js",
        path: path.resolve(__dirname, "dist"),
        clean: true
    },

    devtool: "source-map",

    devServer: {
        static: "./dist",
        hot: true,
        port: 3000,
        open: true
    },

    module: {
        rules: [
            // TypeScript
            {
                test: /\.ts$/,
                use: "ts-loader",
                exclude: /node_modules/
            },

            // Babel JS
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: "babel-loader"
            },

            // CSS
            {
                test: /\.css$/,
                use: ["style-loader", "css-loader"]
            },

            // Sass / Scss
            {
                test: /\.(sass|scss)$/,
                use: ["style-loader", "css-loader", "sass-loader"]
            },

            // Less
            {
                test: /\.less$/,
                use: ["style-loader", "css-loader", "less-loader"]
            }
        ]
    },

    resolve: {
        extensions: [".ts", ".js"]
    },

    plugins: [
        new ESLintPlugin(),

        // У production можна вимкнути, але для завдання залишаємо
        new BundleAnalyzerPlugin({
            analyzerMode: "disabled",
            generateStatsFile: true
        })
    ]
};
