# 前端安装指南

## 问题说明

npm遇到权限问题，无法写入缓存目录：`D:\develop\Node.js\node_cache`

## 解决方案

### 方案1：以管理员身份运行（推荐）

1. **右键点击PowerShell图标**
2. 选择"以管理员身份运行"
3. 执行以下命令：

```powershell
cd "C:\Users\abc\Desktop\校园闲置电脑回收与公益捐赠系统\frontend"
npm cache clean --force
npm install
npm start
```

### 方案2：更改npm缓存目录

```powershell
# 在当前用户目录创建新的缓存目录
npm config set cache "C:\Users\abc\.npm-cache" --global

# 然后安装
cd "C:\Users\abc\Desktop\校园闲置电脑回收与公益捐赠系统\frontend"
npm install
npm start
```

### 方案3：使用yarn（如果已安装）

```powershell
cd "C:\Users\abc\Desktop\校园闲置电脑回收与公益捐赠系统\frontend"
yarn install
yarn start
```

### 方案4：修复Node.js缓存目录权限

1. 打开文件资源管理器
2. 导航到：`D:\develop\Node.js\node_cache`
3. 右键 → 属性 → 安全
4. 编辑权限，给当前用户完全控制权限
5. 应用并确定
6. 重新运行 `npm install`

## 当前状态

✅ **后端已成功启动** - 运行在 http://localhost:8080
❌ **前端安装失败** - npm权限问题

## 快速测试后端

后端已经在运行，您可以直接测试API：

访问：http://localhost:8080/api/doc.html

或使用Postman测试登录接口：
- URL: http://localhost:8080/api/auth/login
- Method: POST
- Body: 
```json
{
  "username": "admin",
  "password": "admin123"
}
```

## 推荐操作

**最简单的方法**：
1. 关闭当前PowerShell
2. 右键PowerShell图标 → 以管理员身份运行
3. 执行：
```powershell
cd "C:\Users\abc\Desktop\校园闲置电脑回收与公益捐赠系统\frontend"
npm install
npm start
```

完成后浏览器会自动打开 http://localhost:3000
