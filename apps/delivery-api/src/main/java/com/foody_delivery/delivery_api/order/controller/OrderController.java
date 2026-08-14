package com.foody_delivery.delivery_api.order.controller;

import com.foody_delivery.delivery_api.order.dto.UpdateOrderStatusRequest;
import com.foody_delivery.delivery_api.order.entity.Order;
import com.foody_delivery.delivery_api.order.entity.OrderStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.foody_delivery.delivery_api.order.service.*;

import java.io.ByteArrayInputStream;
import java.util.List;

@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173", allowedHeaders = "*")
public class OrderController {

    private final OrderService service;
    private final ReceiptService receiptService;

    @GetMapping
    public List<Order> findAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Order findById(@PathVariable String id) {
        return service.findById(id);
    }

    @PostMapping
    public Order create(@RequestBody Order order) {
        return service.create(order);
    }

    @PatchMapping("/{id}/status")
    public Order updateStatus(
            @PathVariable String id,
            @RequestBody UpdateOrderStatusRequest request) {

        return service.updateStatus(id, request);
    }

    @GetMapping("/{id}/receipt")
    public ResponseEntity<InputStreamResource> getReceipt(@PathVariable String id) {
        ByteArrayInputStream pdf = receiptService.generateOrderReceipt(id);

        HttpHeaders headers = new HttpHeaders();
        // O valor "inline" faz o PDF abrir no navegador em formato de visualização/impressão
        headers.add("Content-Disposition", "inline; filename=comprovante-pedido-" + id + ".pdf");

        return ResponseEntity.ok()
                .headers(headers)
                .contentType(MediaType.APPLICATION_PDF)
                .body(new InputStreamResource(pdf));
    }


}