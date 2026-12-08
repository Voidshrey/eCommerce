package com.ecommerce_backend.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.proxy.HibernateProxy;

import java.math.BigDecimal;
import java.util.Objects;

@Entity
@Table(name = "order_item")
@Builder
@Getter
@Setter
@ToString
@NoArgsConstructor  // Required by JPA/Hibernate when querying orders
@AllArgsConstructor
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ToString.Exclude
    @ManyToOne
    @EqualsAndHashCode.Exclude
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    private Long productId;      // Reference ID (no strict FK constraint needed so products can be deleted later)
    private String productName;  // Snapshot of name at purchase time
    private Integer quantity;
    private BigDecimal price;
}
