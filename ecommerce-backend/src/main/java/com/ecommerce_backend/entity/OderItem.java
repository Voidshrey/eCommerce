package com.ecommerce_backend.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "order_item")
public class OderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "order_id", nullable = false)
    @JsonIgnore // Prevents infinite JSON loops when returning Order to React
    private Order order;

    private Long productId;      // Reference ID (no strict FK constraint needed so products can be deleted later)
    private String productName;  // Snapshot of name at purchase time
    private Integer quantity;
    private BigDecimal price;
}
