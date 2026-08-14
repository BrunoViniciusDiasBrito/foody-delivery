package com.foody_delivery.delivery_api.notification.service;

import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;

@Service
public class NotificationService {

    // Lista thread-safe para armazenar as conexões ativas do frontend
    private final List<SseEmitter> emitters = new CopyOnWriteArrayList<>();

    public SseEmitter subscribe() {
        // Mantém a conexão aberta por até 30 minutos (1.800.000 ms)
        SseEmitter emitter = new SseEmitter(1800000L);

        this.emitters.add(emitter);

        // Remove da lista quando a conexão for concluída ou apresentar erro
        emitter.onCompletion(() -> this.emitters.remove(emitter));
        emitter.onTimeout(() -> this.emitters.remove(emitter));
        emitter.onError((ex) -> this.emitters.remove(emitter));

        // Envia um evento de sucesso inicial para firmar o handshake
        try {
            emitter.send(SseEmitter.event().name("INIT").data("Conectado ao canal de notificações!"));
        } catch (IOException e) {
            this.emitters.remove(emitter);
        }

        return emitter;
    }

    public void broadcast(String eventName, Object data) {
        for (SseEmitter emitter : emitters) {
            try {
                emitter.send(SseEmitter.event()
                        .name(eventName) // Nome do evento (ex: PEDIDO_CRIADO)
                        .data(data));    // Objeto com os dados
            } catch (IOException e) {
                this.emitters.remove(emitter); // Remove emitters quebrados silenciosamente
            }
        }
    }
}
