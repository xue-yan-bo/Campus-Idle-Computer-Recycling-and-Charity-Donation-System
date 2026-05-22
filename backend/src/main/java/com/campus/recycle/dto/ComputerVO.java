package com.campus.recycle.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

/**
 * 电脑信息VO
 */
@Data
public class ComputerVO {

    private Long id;
    private Long userId;
    private String username;
    private String realName;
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
    private BigDecimal price;
    private String purpose;
    private String category;
    private String status;
    private String auditStatus;
    private String auditComment;
    private Integer viewCount;
    private List<String> imageUrls;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

