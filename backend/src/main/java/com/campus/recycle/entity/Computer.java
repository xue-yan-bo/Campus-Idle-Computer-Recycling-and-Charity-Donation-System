package com.campus.recycle.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 电脑信息实体
 */
@Data
@TableName("computers")
public class Computer implements Serializable {

    @TableId(type = IdType.AUTO)
    private Long id;

    private Long userId;

    private String title;

    private String brand;

    private String model;

    private String cpu;

    private String memory;

    private String hardDisk;

    private String graphicsCard;

    private String screenSize;

    private LocalDate purchaseDate;

    private String usageDuration;

    private String appearanceCondition;

    private String functionalStatus;

    private String description;

    private String deviceCondition;

    private Integer donationTag;

    private BigDecimal price;

    private String purpose;

    private String category;

    private String status;

    private String auditStatus;

    private String auditComment;

    private Long auditorId;

    private LocalDateTime auditTime;

    private Integer viewCount;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
}

