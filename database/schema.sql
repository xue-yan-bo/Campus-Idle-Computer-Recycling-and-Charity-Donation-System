-- ========================================
-- 校园闲置电脑回收与公益捐赠系统数据库
-- 数据库名称: campus_computer_recycle
-- ========================================

-- 创建数据库
DROP DATABASE IF EXISTS campus_computer_recycle;
CREATE DATABASE campus_computer_recycle DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE campus_computer_recycle;

-- ========================================
-- 1. 用户管理相关表
-- ========================================

-- 用户表
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '用户ID',
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    password VARCHAR(255) NOT NULL COMMENT '密码(加密)',
    real_name VARCHAR(50) COMMENT '真实姓名',
    role ENUM('USER', 'ADMIN', 'RECYCLER', 'REPAIRER') DEFAULT 'USER' COMMENT '角色:普通用户/管理员/回收员/维修员',
    phone VARCHAR(20) COMMENT '手机号',
    email VARCHAR(100) COMMENT '邮箱',
    college VARCHAR(100) COMMENT '学院',
    major VARCHAR(100) COMMENT '专业',
    student_id VARCHAR(50) COMMENT '学号/工号',
    avatar_url VARCHAR(255) COMMENT '头像URL',
    points INT DEFAULT 0 COMMENT '积分',
    status TINYINT DEFAULT 1 COMMENT '状态:0-禁用,1-正常',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_username (username),
    INDEX idx_phone (phone),
    INDEX idx_student_id (student_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 用户地址表
CREATE TABLE user_addresses (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '地址ID',
    user_id BIGINT NOT NULL COMMENT '用户ID',
    contact_name VARCHAR(50) NOT NULL COMMENT '联系人',
    contact_phone VARCHAR(20) NOT NULL COMMENT '联系电话',
    province VARCHAR(50) COMMENT '省份',
    city VARCHAR(50) COMMENT '城市',
    district VARCHAR(50) COMMENT '区县',
    detail_address VARCHAR(255) NOT NULL COMMENT '详细地址',
    is_default TINYINT DEFAULT 0 COMMENT '是否默认地址:0-否,1-是',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户地址表';

-- ========================================
-- 2. 电脑信息管理相关表
-- ========================================

-- 电脑信息表
CREATE TABLE computers (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '电脑ID',
    user_id BIGINT NOT NULL COMMENT '发布用户ID',
    title VARCHAR(200) NOT NULL COMMENT '标题',
    brand VARCHAR(50) COMMENT '品牌',
    model VARCHAR(100) COMMENT '型号',
    cpu VARCHAR(100) COMMENT 'CPU型号',
    memory VARCHAR(50) COMMENT '内存大小',
    hard_disk VARCHAR(50) COMMENT '硬盘大小',
    graphics_card VARCHAR(100) COMMENT '显卡型号',
    screen_size VARCHAR(20) COMMENT '屏幕尺寸',
    purchase_date DATE COMMENT '购买时间',
    usage_duration VARCHAR(50) COMMENT '使用时长',
    appearance_condition ENUM('NEW', 'GOOD', 'NORMAL', 'WORN') COMMENT '外观成色:全新/良好/一般/磨损',
    functional_status ENUM('PERFECT', 'GOOD', 'MINOR_ISSUE', 'MAJOR_ISSUE') COMMENT '功能状态:完好/良好/小问题/大问题',
    description TEXT COMMENT '详细描述',
    price DECIMAL(10, 2) COMMENT '价格(若出售)',
    purpose ENUM('SELL', 'DONATE', 'RECYCLE') NOT NULL COMMENT '用途:出售/捐赠/回收',
    category VARCHAR(50) COMMENT '分类',
    status ENUM('PENDING', 'APPROVED', 'REJECTED', 'RECYCLED', 'DONATED', 'SOLD', 'DELETED') DEFAULT 'PENDING' COMMENT '状态',
    audit_status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING' COMMENT '审核状态',
    audit_comment TEXT COMMENT '审核意见',
    auditor_id BIGINT COMMENT '审核人ID',
    audit_time TIMESTAMP NULL COMMENT '审核时间',
    view_count INT DEFAULT 0 COMMENT '浏览次数',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (auditor_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_status (status),
    INDEX idx_purpose (purpose),
    INDEX idx_audit_status (audit_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='电脑信息表';

-- 电脑图片表
CREATE TABLE computer_images (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '图片ID',
    computer_id BIGINT NOT NULL COMMENT '电脑ID',
    image_url VARCHAR(255) NOT NULL COMMENT '图片URL',
    sort_order INT DEFAULT 0 COMMENT '排序',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    FOREIGN KEY (computer_id) REFERENCES computers(id) ON DELETE CASCADE,
    INDEX idx_computer_id (computer_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='电脑图片表';

-- ========================================
-- 3. 回收与捐赠管理相关表
-- ========================================

-- 回收申请表
CREATE TABLE recycle_applications (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '申请ID',
    user_id BIGINT NOT NULL COMMENT '用户ID',
    computer_id BIGINT NOT NULL COMMENT '电脑ID',
    recycle_method ENUM('PICKUP', 'SELF_DELIVERY') NOT NULL COMMENT '回收方式:上门取件/自行送达',
    pickup_address_id BIGINT COMMENT '取件地址ID',
    appointment_time TIMESTAMP COMMENT '预约时间',
    contact_name VARCHAR(50) COMMENT '联系人',
    contact_phone VARCHAR(20) COMMENT '联系电话',
    notes TEXT COMMENT '备注说明',
    status ENUM('PENDING', 'APPROVED', 'REJECTED', 'PROCESSING', 'COMPLETED', 'CANCELLED') DEFAULT 'PENDING' COMMENT '状态',
    recycler_id BIGINT COMMENT '回收员ID',
    actual_recycle_time TIMESTAMP NULL COMMENT '实际回收时间',
    recycle_notes TEXT COMMENT '回收备注',
    evaluation_result ENUM('REUSABLE', 'REPAIRABLE', 'SCRAP') COMMENT '评估结果:可用/可修/报废',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (computer_id) REFERENCES computers(id) ON DELETE CASCADE,
    FOREIGN KEY (pickup_address_id) REFERENCES user_addresses(id) ON DELETE SET NULL,
    FOREIGN KEY (recycler_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='回收申请表';

-- 捐赠申请表
CREATE TABLE donation_applications (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '申请ID',
    user_id BIGINT NOT NULL COMMENT '用户ID',
    computer_id BIGINT NOT NULL COMMENT '电脑ID',
    donation_target VARCHAR(200) NOT NULL COMMENT '捐赠对象',
    target_type ENUM('SCHOOL', 'ORGANIZATION', 'INDIVIDUAL', 'OTHER') COMMENT '对象类型:学校/公益组织/个人/其他',
    target_contact VARCHAR(100) COMMENT '对象联系方式',
    target_address TEXT COMMENT '对象地址',
    donation_reason TEXT COMMENT '捐赠说明',
    status ENUM('PENDING', 'APPROVED', 'REJECTED', 'PROCESSING', 'SHIPPED', 'COMPLETED', 'CANCELLED') DEFAULT 'PENDING' COMMENT '状态',
    handler_id BIGINT COMMENT '处理人ID',
    tracking_number VARCHAR(100) COMMENT '物流单号',
    shipped_time TIMESTAMP NULL COMMENT '发货时间',
    received_time TIMESTAMP NULL COMMENT '签收时间',
    certificate_url VARCHAR(255) COMMENT '捐赠证书URL',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (computer_id) REFERENCES computers(id) ON DELETE CASCADE,
    FOREIGN KEY (handler_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='捐赠申请表';

-- ========================================
-- 4. 维修与保养相关表
-- ========================================

-- 维修记录表
CREATE TABLE maintenance_records (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '记录ID',
    computer_id BIGINT NOT NULL COMMENT '电脑ID',
    type ENUM('REPAIR', 'MAINTENANCE') NOT NULL COMMENT '类型:维修/保养',
    fault_description TEXT COMMENT '故障描述',
    repair_process TEXT COMMENT '维修过程',
    replaced_parts TEXT COMMENT '更换零部件',
    repair_cost DECIMAL(10, 2) COMMENT '维修费用',
    repairer_id BIGINT COMMENT '维修人员ID',
    status ENUM('PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED') DEFAULT 'PENDING' COMMENT '状态',
    start_time TIMESTAMP NULL COMMENT '开始时间',
    end_time TIMESTAMP NULL COMMENT '完成时间',
    notes TEXT COMMENT '备注',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (computer_id) REFERENCES computers(id) ON DELETE CASCADE,
    FOREIGN KEY (repairer_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_computer_id (computer_id),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='维修记录表';

-- 保养计划表
CREATE TABLE maintenance_plans (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '计划ID',
    computer_id BIGINT NOT NULL COMMENT '电脑ID',
    plan_name VARCHAR(100) NOT NULL COMMENT '计划名称',
    plan_content TEXT COMMENT '计划内容',
    planned_date DATE NOT NULL COMMENT '计划日期',
    status ENUM('PENDING', 'COMPLETED', 'CANCELLED') DEFAULT 'PENDING' COMMENT '状态',
    executor_id BIGINT COMMENT '执行人ID',
    execution_time TIMESTAMP NULL COMMENT '执行时间',
    execution_notes TEXT COMMENT '执行备注',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    FOREIGN KEY (computer_id) REFERENCES computers(id) ON DELETE CASCADE,
    FOREIGN KEY (executor_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_computer_id (computer_id),
    INDEX idx_planned_date (planned_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='保养计划表';

-- ========================================
-- 5. 激励与反馈相关表
-- ========================================

-- 积分记录表
CREATE TABLE points_records (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '记录ID',
    user_id BIGINT NOT NULL COMMENT '用户ID',
    points INT NOT NULL COMMENT '积分变动',
    type ENUM('DONATE', 'RECYCLE', 'REDEEM', 'ADMIN_ADJUST', 'OTHER') NOT NULL COMMENT '类型',
    related_id BIGINT COMMENT '关联ID(申请ID等)',
    description VARCHAR(255) COMMENT '描述',
    balance_after INT NOT NULL COMMENT '变动后余额',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='积分记录表';

-- 公益证书表
CREATE TABLE certificates (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '证书ID',
    user_id BIGINT NOT NULL COMMENT '用户ID',
    certificate_no VARCHAR(100) NOT NULL UNIQUE COMMENT '证书编号',
    certificate_type ENUM('DONATION', 'RECYCLE', 'VOLUNTEER') COMMENT '证书类型',
    title VARCHAR(200) NOT NULL COMMENT '证书标题',
    content TEXT COMMENT '证书内容',
    related_id BIGINT COMMENT '关联ID',
    certificate_url VARCHAR(255) COMMENT '证书文件URL',
    issue_date DATE NOT NULL COMMENT '颁发日期',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_certificate_no (certificate_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='公益证书表';

-- 评价反馈表
CREATE TABLE feedbacks (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '反馈ID',
    user_id BIGINT NOT NULL COMMENT '用户ID',
    type ENUM('RECYCLE', 'DONATION', 'REPAIR', 'SYSTEM') NOT NULL COMMENT '反馈类型',
    related_id BIGINT COMMENT '关联ID',
    rating INT COMMENT '评分(1-5)',
    content TEXT COMMENT '反馈内容',
    images TEXT COMMENT '图片URLs(JSON数组)',
    status ENUM('PENDING', 'PROCESSED', 'CLOSED') DEFAULT 'PENDING' COMMENT '状态',
    reply TEXT COMMENT '回复内容',
    reply_user_id BIGINT COMMENT '回复人ID',
    reply_time TIMESTAMP NULL COMMENT '回复时间',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (reply_user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_type (type),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='评价反馈表';

-- ========================================
-- 6. 系统管理相关表
-- ========================================

-- 公告表
CREATE TABLE announcements (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '公告ID',
    title VARCHAR(200) NOT NULL COMMENT '标题',
    content TEXT NOT NULL COMMENT '内容',
    type ENUM('NOTICE', 'POLICY', 'ACTIVITY', 'MAINTENANCE') COMMENT '类型:通知/政策/活动/维护',
    priority ENUM('LOW', 'NORMAL', 'HIGH', 'URGENT') DEFAULT 'NORMAL' COMMENT '优先级',
    publisher_id BIGINT NOT NULL COMMENT '发布人ID',
    status ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') DEFAULT 'DRAFT' COMMENT '状态',
    publish_time TIMESTAMP NULL COMMENT '发布时间',
    view_count INT DEFAULT 0 COMMENT '浏览次数',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (publisher_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_status (status),
    INDEX idx_publish_time (publish_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='公告表';

-- 系统配置表
CREATE TABLE system_configs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '配置ID',
    config_key VARCHAR(100) NOT NULL UNIQUE COMMENT '配置键',
    config_value TEXT COMMENT '配置值',
    config_type VARCHAR(50) COMMENT '配置类型',
    description VARCHAR(255) COMMENT '描述',
    is_public TINYINT DEFAULT 0 COMMENT '是否公开:0-否,1-是',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_config_key (config_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='系统配置表';

-- 操作日志表
CREATE TABLE operation_logs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '日志ID',
    user_id BIGINT COMMENT '操作用户ID',
    operation_type VARCHAR(50) COMMENT '操作类型',
    operation_module VARCHAR(50) COMMENT '操作模块',
    operation_desc VARCHAR(255) COMMENT '操作描述',
    request_method VARCHAR(10) COMMENT '请求方法',
    request_url VARCHAR(255) COMMENT '请求URL',
    request_params TEXT COMMENT '请求参数',
    ip_address VARCHAR(50) COMMENT 'IP地址',
    user_agent VARCHAR(255) COMMENT '用户代理',
    execution_time INT COMMENT '执行时长(ms)',
    status TINYINT COMMENT '状态:0-失败,1-成功',
    error_msg TEXT COMMENT '错误信息',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    INDEX idx_user_id (user_id),
    INDEX idx_operation_type (operation_type),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='操作日志表';

-- 消息通知表
CREATE TABLE notifications (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '通知ID',
    user_id BIGINT NOT NULL COMMENT '接收用户ID',
    title VARCHAR(200) NOT NULL COMMENT '标题',
    content TEXT COMMENT '内容',
    type ENUM('SYSTEM', 'AUDIT', 'ORDER', 'POINTS', 'OTHER') COMMENT '类型',
    related_id BIGINT COMMENT '关联ID',
    is_read TINYINT DEFAULT 0 COMMENT '是否已读:0-未读,1-已读',
    read_time TIMESTAMP NULL COMMENT '阅读时间',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_is_read (is_read)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='消息通知表';

-- ========================================
-- 7. 订单与支付相关表
-- ========================================

-- 订单表
CREATE TABLE orders (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '订单ID',
    order_no VARCHAR(50) NOT NULL UNIQUE COMMENT '订单号',
    user_id BIGINT NOT NULL COMMENT '买家用户ID',
    computer_id BIGINT NOT NULL COMMENT '关联电脑ID',
    total_amount DECIMAL(10, 2) NOT NULL COMMENT '订单总金额',
    payment_status ENUM('UNPAID', 'PAID') DEFAULT 'UNPAID' COMMENT '支付状态:未支付/已支付',
    order_status ENUM('PENDING', 'COMPLETED', 'CANCELLED') DEFAULT 'PENDING' COMMENT '订单状态:待支付/已完成/已取消',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    paid_at TIMESTAMP NULL COMMENT '支付时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (computer_id) REFERENCES computers(id) ON DELETE CASCADE,
    INDEX idx_order_no (order_no),
    INDEX idx_user_id (user_id),
    INDEX idx_payment_status (payment_status),
    INDEX idx_order_status (order_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单表';

-- 支付记录表
CREATE TABLE payments (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '支付记录ID',
    payment_no VARCHAR(50) NOT NULL UNIQUE COMMENT '支付单号',
    order_id BIGINT NOT NULL COMMENT '订单ID',
    user_id BIGINT NOT NULL COMMENT '支付用户',
    amount DECIMAL(10, 2) NOT NULL COMMENT '支付金额',
    payment_method VARCHAR(20) DEFAULT 'WECHAT' COMMENT '支付方式:微信/支付宝',
    qrcode_url VARCHAR(255) COMMENT '二维码URL',
    paid_at TIMESTAMP NULL COMMENT '支付时间',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_order_id (order_id),
    INDEX idx_user_id (user_id),
    INDEX idx_payment_no (payment_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='支付记录表';
