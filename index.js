/*
    CDN库
    CDN内容：
    样式库：
    1. bootstrap
    2. font-awesome
    3. animate.css
    JS库：
    1. axios
    2. jquery
    3. popper.js
*/

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 8080;

// 支持的库及文件路径（相对于 node_modules )
const libraries = {
    'bootstrap': 'bootstrap/dist/css/bootstrap.min.css',
    'font-awesome': 'font-awesome/css/font-awesome.min.css',
    'animate.css': 'animate.css/animate.min.css',
    'axios': 'axios/dist/axios.min.js',
    'jquery': 'jquery/dist/jquery.min.js',
    'popper.js': 'popper.js/dist/umd/popper.min.js'
};

// CDN 路由
app.get('/cdn/:lib/:file', (req, res) => {
    const { lib, file } = req.params;
    if (libraries[lib] && libraries[lib].endsWith(file)) {
        const filePath = path.join(__dirname, 'node_modules', libraries[lib]);
        if (fs.existsSync(filePath)) {
            res.sendFile(filePath);
        } else {
            res.status(404).send('文件未找到');
        }
    } else {
        res.status(404).send('库未找到');
    }
});

app.listen(PORT, () => {
    console.log(`私有CDN服务已启动: http://localhost:${PORT}/cdn/(库名)/(文件名)`);

    console.log('例如：http://localhost:8080/cdn/bootstrap/bootstrap.min.css')
});


// 项目信息
/*
项目名称：私有CDN库
项目描述：提供常用前端库的私有CDN服务，提升加载速度和稳定性。
作者：ZAOC
日期：2025-9-22
项目版本：1.0.0(自用版)


实现方式：
创建express服务器，监听8080端口。
定义支持的前端库及其文件路径。
设置路由，处理CDN请求，返回对应的文件内容。
启动服务器，输出访问地址示例。
*/

