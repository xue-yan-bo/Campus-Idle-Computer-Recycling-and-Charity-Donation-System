package com.campus.recycle.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.campus.recycle.entity.ComputerImage;
import com.campus.recycle.mapper.ComputerImageMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * 电脑图片服务
 */
@Service
public class ComputerImageService extends ServiceImpl<ComputerImageMapper, ComputerImage> {

    /**
     * 保存图片列表
     */
    @Transactional(rollbackFor = Exception.class)
    public void saveImages(Long computerId, List<String> imageUrls) {
        for (int i = 0; i < imageUrls.size(); i++) {
            ComputerImage image = new ComputerImage();
            image.setComputerId(computerId);
            image.setImageUrl(imageUrls.get(i));
            image.setSortOrder(i);
            this.save(image);
        }
    }

    /**
     * 更新图片列表
     */
    @Transactional(rollbackFor = Exception.class)
    public void updateImages(Long computerId, List<String> imageUrls) {
        // 删除旧图片
        LambdaQueryWrapper<ComputerImage> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(ComputerImage::getComputerId, computerId);
        this.remove(wrapper);

        // 保存新图片
        saveImages(computerId, imageUrls);
    }

    /**
     * 获取图片URL列表
     */
    public List<String> getImageUrls(Long computerId) {
        LambdaQueryWrapper<ComputerImage> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(ComputerImage::getComputerId, computerId);
        wrapper.orderByAsc(ComputerImage::getSortOrder);

        return this.list(wrapper).stream()
                .map(ComputerImage::getImageUrl)
                .collect(Collectors.toList());
    }
}

