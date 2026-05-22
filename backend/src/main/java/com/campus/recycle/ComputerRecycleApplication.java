package com.campus.recycle;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * 校园闲置电脑回收与公益捐赠系统启动类
 */
@SpringBootApplication
@MapperScan("com.campus.recycle.mapper")
public class ComputerRecycleApplication {

    public static void main(String[] args) {
        SpringApplication.run(ComputerRecycleApplication.class, args);
        System.out.println("========================================");
        System.out.println("校园闲置电脑回收与公益捐赠系统启动成功！");
        System.out.println("API文档地址: http://localhost:8080/api/doc.html");
        System.out.println("========================================");
    }
}

