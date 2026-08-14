package com.foody_delivery.delivery_api.order.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties; // Adicionado
import com.foody_delivery.delivery_api.client.entity.Client;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Order {

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false, unique=true)
    private String orderNumber;

    @ManyToOne(fetch=FetchType.EAGER) // Alterado para EAGER para trazer os dados do cliente no JSON
    @JoinColumn(name="client_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"}) // Previne erros do Proxy do Hibernate
    private Client client;

    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @OneToMany(
            mappedBy = "order",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<OrderItem> items = new ArrayList<>();

    // Ciclos de vida para preencher as datas automaticamente
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
