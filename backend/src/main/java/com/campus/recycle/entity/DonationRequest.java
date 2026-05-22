package com.campus.recycle.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * 捐赠申请实体
 */
@Data
@TableName("donation_applications")
public class DonationRequest implements Serializable {

    @TableId(type = IdType.AUTO)
    private Long id;

    private Long userId;

    private Long computerId;

    private String donationTarget;

    private String targetType;

    private String targetContact;

    private String targetAddress;

    private String donationReason;

    private String status;

    private Long handlerId;

    private String trackingNumber;

    private LocalDateTime shippedTime;

    private LocalDateTime receivedTime;

    private String certificateUrl;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
}

