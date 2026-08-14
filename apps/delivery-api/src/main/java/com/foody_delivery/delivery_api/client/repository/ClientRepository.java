package com.foody_delivery.delivery_api.client.repository;

import com.foody_delivery.delivery_api.client.entity.Client;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ClientRepository extends JpaRepository<Client, Long> {
    Optional<Client> findByClientCode(String clientCode);

    List<Client> findByUserId(UUID userId);


}
