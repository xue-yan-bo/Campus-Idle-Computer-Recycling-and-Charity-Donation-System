package com.campus.recycle.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.campus.recycle.entity.Computer;
import org.apache.ibatis.annotations.Mapper;

/**
 * 电脑信息Mapper
 */
@Mapper
public interface ComputerMapper extends BaseMapper<Computer> {
}

