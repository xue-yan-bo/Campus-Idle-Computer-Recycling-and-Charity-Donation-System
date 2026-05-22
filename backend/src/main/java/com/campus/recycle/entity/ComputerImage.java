package com.campus.recycle.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * 电脑图片实体
 */
@Data
@TableName("computer_images")
public class ComputerImage implements Serializable {

    @TableId(type = IdType.AUTO)
    private Long id;

    private Long computerId;

    private String imageUrl;

    private Integer sortOrder;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}

