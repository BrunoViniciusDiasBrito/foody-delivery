package com.foody_delivery.delivery_api.client.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties; // Adicionado
import com.foody_delivery.delivery_api.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "clients")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"}) // Adicionado para a classe
public class Client {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false)
    private String clientCode;

    @Column(nullable=false)
    private String name;

    @Embedded
    private Address address;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="user_id")
    @JsonIgnoreProperties({"password", "authorities", "hibernateLazyInitializer", "handler"}) // Evita vazar a senha do User no JSON e remove proxy
    private User user;
}
