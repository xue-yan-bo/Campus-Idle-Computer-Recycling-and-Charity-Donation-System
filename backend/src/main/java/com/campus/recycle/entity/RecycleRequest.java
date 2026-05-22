package com.campus.recycle.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 回收申请实体
 */
@Data
@TableName("recycle_applications")
public class RecycleRequest implements Serializable {

    @TableId(type = IdType.AUTO)
    private Long id;

    private Long userId;

    private Long computerId;

    private String recycleMethod;

    private Long pickupAddressId;

    private String pickupAddress;

    private LocalDateTime appointmentTime;

    private String contactName;

    private String contactPhone;

    private String notes;

    private String status;

    private Long recyclerId;

    private LocalDateTime actualRecycleTime;

    private String recycleNotes;

    private String evaluationResult;

    private BigDecimal actualPrice;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
}

