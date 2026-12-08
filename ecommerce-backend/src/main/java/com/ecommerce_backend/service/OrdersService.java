package com.ecommerce_backend.service;


import com.ecommerce_backend.Exception.OrderNotFoundException;
import com.ecommerce_backend.Exception.ProductNotFoundException;
import com.ecommerce_backend.constants.OrderStatus;
import com.ecommerce_backend.entity.Order;
import com.ecommerce_backend.entity.OrderItem;
import com.ecommerce_backend.entity.Product;
import com.ecommerce_backend.mapper.OrderMapper;
import com.ecommerce_backend.model.*;
import com.ecommerce_backend.repository.OrderRepository;
import com.ecommerce_backend.utils.CommonUtils;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.transaction.Transactional;
import org.apache.catalina.mapper.Mapper;
import org.springframework.stereotype.Service;
import org.springframework.util.ObjectUtils;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class OrdersService {

    private final CartService cartService;
    private final ProductService productService;
    private final CommonUtils commonUtils;
    private final OrderRepository orderRepository;
    private final UserService userService;

    private final OrderMapper orderMapper = OrderMapper.INSTANCE;

    public OrdersService(CartService cartService, ProductService productService, CommonUtils commonUtils, OrderRepository orderRepository, UserService userService) {
        this.cartService = cartService;
        this.productService = productService;
        this.commonUtils = commonUtils;
        this.orderRepository = orderRepository;
        this.userService = userService;
    }

    @Transactional
    public void createCheckout(HttpServletRequest httpServletRequest, CheckoutRequestModel checkoutRequestModel) {
        String userNameFromToken = commonUtils.getUserNameFromToken(httpServletRequest);
        if (!ObjectUtils.isEmpty(userNameFromToken)) {
            CartModel cartByUserName = cartService.findCartByUserName(userNameFromToken);
            Map<Long, List<Product>> productMap = Objects.requireNonNull(productService.getAllProducts()).stream().collect(Collectors.toMap(Product::getId, Collections::singletonList));
            if (!ObjectUtils.isEmpty(cartByUserName) && !ObjectUtils.isEmpty(cartByUserName.getItems())) {
                var userId = userService.findByUserid(cartByUserName.getUserId());
                var cartId = cartByUserName.getId();

                List<CartItemModel> items = cartByUserName.getItems();

                List<Product> productList = new ArrayList<>();

                // find the total prize
                BigDecimal totalAmount = items.stream()
                        .map(item -> item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                        .reduce(BigDecimal.ZERO, BigDecimal::add);

                // I may need to make an enum for status

                Order order = Order.builder().shippingAddress(checkoutRequestModel.getShippingAddress())
                        .totalAmount(totalAmount).userId(userId).status(OrderStatus.CONFIRMED)
                        .orderDate(LocalDateTime.now()).build();

                List<OrderItem> orderItemList = items.stream().map(item -> {
                    var itemQuantity = item.getQuantity();
                    var product = productMap.get(item.getProductId());
                    if (!ObjectUtils.isEmpty(product) && !(product.get(0).getTotalQuantity() >= itemQuantity)) {
                        throw new RuntimeException("item selected :" + item.getProductName() + " doesn't have selected quantity");
                    }
                    Product products = productMap.get(item.getProductId()).stream().findFirst().orElseThrow(() -> new ProductNotFoundException(item.getProductId()));
                    products.setTotalQuantity(Math.subtractExact(products.getTotalQuantity(), itemQuantity));
                    productList.add(products);
                    return OrderItem.builder().
                            price(item.getPrice()).quantity(itemQuantity).productId(item.getProductId())
                            .productName(item.getProductName()).order(order).build();

                }).toList();
                // I have to reduce total productQuantity once checked

                // create orderitem
                order.setOrderItems(orderItemList);

                productService.saveAllProducts(productList);

                // delete cartItem
                cartService.removeCart(cartId);

                orderRepository.save(order);
                // delete cartItem once order is created
            } else {
                throw new RuntimeException("There is no cartItem for user to create order");
            }
            System.out.println(cartByUserName);
        }
    }

    public List<OrdersModel> getMyOrders(HttpServletRequest httpServletRequest) {
        String userNameFromToken = commonUtils.getUserNameFromToken(httpServletRequest);
        return orderMapper.toListModel(orderRepository.findByuserIdUsernameOrderByOrderDateDesc(userNameFromToken));
    }

    public List<OrdersModel> findAllOrders() {
        return orderMapper.toListModel(orderRepository.findAll());
    }

    public void updateOrderStatus(Long orderId, OrderStatusRequestModel orderStatusRequestModel) {
        if (ObjectUtils.isEmpty(orderId) || ObjectUtils.isEmpty(orderStatusRequestModel.getStatus())) {
            throw new OrderNotFoundException("OrderId or status is empty please check your request");
        }
        Optional<Order> order = orderRepository.findById(orderId);

        order.ifPresent(order1 -> {
            order1.setStatus(orderStatusRequestModel.getStatus());
            orderRepository.save(order1);
        });
    }
}
