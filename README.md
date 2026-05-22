校园闲置电脑回收与公益捐赠系统

项目简介
基于 Spring Boot + React + MySQL 的全栈校园二手电脑交易与公益捐赠平台，支持电脑发布、购买、回收、捐赠全流程管理，服务校园师生闲置设备流转与公益捐赠需求。

核心功能
- 电脑发布与审核（出售/回收/捐赠三种用途）
- 购物车与选择性结算（支持勾选部分商品单独下单）
- 在线支付模拟
- 公益捐赠管理（捐赠目的地选择、状态追踪、物流信息）
- 积分商城
- 管理员后台（内容审核、捐赠处理、数据统计）

技术栈

后端：Spring Boot 2.7、MyBatis Plus 3.5、MySQL 8.0、JWT认证、Hutool工具库、Prometheus + Grafana监控
前端：React 18、TypeScript、Ant Design、Vite、Zustand状态管理、React Router 6

项目结构

backend/          后端 Spring Boot 项目
  controller/     控制器层
  service/        业务逻辑层
  entity/         实体类
  mapper/         MyBatis Mapper
  config/         配置类

frontend/         前端 React 项目
  pages/          页面组件
  api/            API接口封装
  store/          状态管理
  components/     公共组件
  utils/          工具函数

功能说明

用户端：
  首页 - 电脑列表展示、搜索筛选
  发布电脑 - 支持出售/回收/捐赠，捐赠时可选择目的地
  购物车 - 支持多选结算，只结算勾选的商品
  订单管理 - 订单查看、支付、确认收货
  捐赠管理 - 捐赠申请提交、审核状态追踪、物流查看
  积分商城 - 积分兑换商品

管理员端：
  电脑审核 - 发布内容审核通过或拒绝
  捐赠审核 - 捐赠申请处理、填写物流单号
  数据统计 - 平台运营数据概览

快速启动

环境要求：JDK 21+、Node.js 18+、MySQL 8.0+、Maven 3.9+

后端：
  cd backend
  修改 application.yml 中的数据库连接配置
  mvn spring-boot:run
  默认端口 8081，接口前缀 /api

前端：
  cd frontend
  npm install
  npm run dev
  默认端口 5173

数据库初始化：导入 backend/src/main/resources/ 下的 SQL 文件
