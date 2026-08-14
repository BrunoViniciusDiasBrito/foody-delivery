package com.foody_delivery.delivery_api.order.service;

import com.foody_delivery.delivery_api.client.entity.Client;
import com.foody_delivery.delivery_api.client.repository.ClientRepository;
import com.foody_delivery.delivery_api.notification.service.NotificationService;
import com.foody_delivery.delivery_api.order.dto.UpdateOrderStatusRequest;
import com.foody_delivery.delivery_api.order.entity.Order;
import com.foody_delivery.delivery_api.order.entity.OrderItem;
import com.foody_delivery.delivery_api.order.entity.OrderStatus;
import com.foody_delivery.delivery_api.order.repository.OrderItemRepository;
import com.foody_delivery.delivery_api.order.repository.OrderRepository;
import com.foody_delivery.delivery_api.shared.exception.ResourceNotFoundException;
import com.foody_delivery.delivery_api.user.entity.User;
import com.foody_delivery.delivery_api.user.repository.UserRepository; // IMPORTANTE: Importar UserRepository
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.UUID; // CONSERTADO: Faltava essa importação do Java

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ClientRepository clientRepository;
    private final OrderItemRepository itemRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public List<Order> findAll() {
        return orderRepository.findAll();
    }

    public Order findById(String id) {
        return orderRepository.findByOrderNumber(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pedido com ID " + id + " não foi encontrado."));
    }

    @Transactional
    public Order create(Order order) {
        String currentUserEmail = SecurityContextHolder.getContext().getAuthentication().getName();

        User currentUser = userRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new RuntimeException("Usuário autenticado não encontrado"));

        Client client = order.getClient();
        client.setUser(currentUser);

        if (client.getClientCode() == null) {
            client.setClientCode("CLI-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        }

        Client savedClient = clientRepository.save(client);
        order.setClient(savedClient);
        order.setStatus(OrderStatus.valueOf("CRIADO"));

        long nextId = orderRepository.count() + 1;
        order.setOrderNumber(String.format("ORD-%04d", nextId));

        Order savedOrder = orderRepository.save(order);

        for (OrderItem item : order.getItems()) {
            item.setOrder(savedOrder);
            itemRepository.save(item);
        }

        notificationService.broadcast("PEDIDO_CRIADO", Map.of(
                "orderId", savedOrder.getId(),
                "orderNumber", savedOrder.getOrderNumber(),
                "clientName", savedOrder.getClient().getName()
        ));

        return savedOrder;
    }

    @Transactional
    public Order updateStatus(String id, UpdateOrderStatusRequest dto) {
        Order order = orderRepository.findByOrderNumber(id)
                .orElseThrow(() -> new RuntimeException("Pedido não encontrado"));

        order.setStatus(dto.status());
        Order updatedOrder = orderRepository.save(order);

        if (updatedOrder.getStatus() == OrderStatus.ENTREGUE) {
            notificationService.broadcast("PEDIDO_FINALIZADO", Map.of(
                    "orderId", updatedOrder.getId(),
                    "orderNumber", updatedOrder.getOrderNumber(),
                    "status", updatedOrder.getStatus().toString()
            ));
        }

        return updatedOrder;
    }
}
