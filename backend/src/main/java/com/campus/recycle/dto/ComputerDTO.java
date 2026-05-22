package com.campus.recycle.dto;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * 电脑信息DTO
 */
@Data
public class ComputerDTO {

    @NotBlank(message = "标题不能为空")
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

    @NotBlank(message = "用途不能为空")
    private String purpose;

    private String category;

    private List<String> imageUrls;
}

