package com.foody_delivery.delivery_api.order.service;

import com.foody_delivery.delivery_api.order.entity.Order;
import com.foody_delivery.delivery_api.order.entity.OrderItem;
import com.foody_delivery.delivery_api.order.repository.OrderRepository;
import com.foody_delivery.delivery_api.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ReceiptService {

    private final OrderRepository orderRepository;
    private final NotificationService notificationService;

    public ByteArrayInputStream generateOrderReceipt(String orderId) {
        Order order = orderRepository.findByOrderNumber(orderId)
                .orElseThrow(() -> new RuntimeException("Pedido não encontrado para emissão de comprovante."));

        // Caminhos totalmente qualificados para evitar conflitos com javax.swing/java.awt
        com.lowagie.text.Document document = new com.lowagie.text.Document(com.lowagie.text.PageSize.A6, 20, 20, 20, 20);
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        try {
            com.lowagie.text.pdf.PdfWriter.getInstance(document, out);
            document.open();

            // Configuração explícita das fontes do OpenPDF
            com.lowagie.text.Font fontTitle = com.lowagie.text.FontFactory.getFont(com.lowagie.text.FontFactory.HELVETICA_BOLD, 14);
            com.lowagie.text.Font fontBold = com.lowagie.text.FontFactory.getFont(com.lowagie.text.FontFactory.HELVETICA_BOLD, 9);
            com.lowagie.text.Font fontNormal = com.lowagie.text.FontFactory.getFont(com.lowagie.text.FontFactory.HELVETICA, 9);

            // Cabeçalho do Comprovante
            com.lowagie.text.Paragraph title = new com.lowagie.text.Paragraph("FOODY DELIVERY", fontTitle);
            title.setAlignment(com.lowagie.text.Element.ALIGN_CENTER);
            document.add(title);

            com.lowagie.text.Paragraph subtitle = new com.lowagie.text.Paragraph("COMPROVANTE DE PEDIDO", fontBold);
            subtitle.setAlignment(com.lowagie.text.Element.ALIGN_CENTER);
            subtitle.setSpacingAfter(10);
            document.add(subtitle);

            // Informações da Ordem
            document.add(new com.lowagie.text.Paragraph("Pedido: " + order.getOrderNumber(), fontBold));
            String data = order.getCreatedAt() != null ? order.getCreatedAt().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm")) : "--/--/----";
            document.add(new com.lowagie.text.Paragraph("Data: " + data, fontNormal));
            document.add(new com.lowagie.text.Paragraph("Status: " + order.getStatus(), fontNormal));

            // Dados do Cliente
            document.add(new com.lowagie.text.Paragraph("\nCLIENTE:", fontBold));
            document.add(new com.lowagie.text.Paragraph("Nome: " + order.getClient().getName(), fontNormal));
            if (order.getClient().getAddress() != null) {
                String end = order.getClient().getAddress().getStreet() + ", " + order.getClient().getAddress().getNumber();
                document.add(new com.lowagie.text.Paragraph("Endereço: " + end, fontNormal));
            }

            // Tabela de Itens do Pedido
            document.add(new com.lowagie.text.Paragraph("\nITENS:", fontBold));
            com.lowagie.text.pdf.PdfPTable table = new com.lowagie.text.pdf.PdfPTable(3);
            table.setWidthPercentage(100);
            table.setSpacingBefore(5);
            table.setWidths(new float[]{15, 70, 15});

            // Cabeçalho da Tabela
            table.addCell(new com.lowagie.text.pdf.PdfPCell(new com.lowagie.text.Phrase("Qtd", fontBold)));
            table.addCell(new com.lowagie.text.pdf.PdfPCell(new com.lowagie.text.Phrase("Item", fontBold)));
            table.addCell(new com.lowagie.text.pdf.PdfPCell(new com.lowagie.text.Phrase("Tam", fontBold)));

            // Linhas da Tabela
            for (OrderItem item : order.getItems()) {
                table.addCell(new com.lowagie.text.pdf.PdfPCell(new com.lowagie.text.Phrase(String.valueOf(item.getQuantity()), fontNormal)));
                table.addCell(new com.lowagie.text.pdf.PdfPCell(new com.lowagie.text.Phrase(item.getName(), fontNormal)));
                table.addCell(new com.lowagie.text.pdf.PdfPCell(new com.lowagie.text.Phrase(item.getSize(), fontNormal)));
            }
            document.add(table);

            // Rodapé informativo
            com.lowagie.text.Paragraph footer = new com.lowagie.text.Paragraph("\nObrigado pela preferência!", fontNormal);
            footer.setAlignment(com.lowagie.text.Element.ALIGN_CENTER);
            document.add(footer);

            document.close();
        } catch (com.lowagie.text.DocumentException ex) {
            throw new RuntimeException("Erro técnico ao renderizar o PDF do comprovante", ex);
        }

        // DISPARO SSE
        notificationService.broadcast("COMPROVANTE_GERADO", Map.of(
                "orderId", order.getId(),
                "orderNumber", order.getOrderNumber(),
                "message", "O PDF do comprovante foi gerado com sucesso!"
        ));

        return new ByteArrayInputStream(out.toByteArray());
    }
}
