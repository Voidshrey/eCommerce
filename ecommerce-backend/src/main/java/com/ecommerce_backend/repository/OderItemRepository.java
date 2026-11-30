package com.ecommerce_backend.repository;

import com.ecommerce_backend.entity.OderItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OderItemRepository extends JpaRepository<OderItem, Long> {
}