package com.luxeretail.notification_service.controller;

import com.luxeretail.notification_service.entity.NotificationRecord;
import com.luxeretail.notification_service.service.NotificationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService service;

    public NotificationController(NotificationService service) {
        this.service = service;
    }

    @GetMapping
    public List<NotificationRecord> getAllNotifications() {
        return service.getAllNotifications();
    }

    @GetMapping("/{id}")
    public NotificationRecord getNotificationById(@PathVariable Long id) {
        return service.getNotificationById(id);
    }

    @PostMapping
    public NotificationRecord createNotification(@RequestBody NotificationRecord notification) {
        return service.saveNotification(notification);
    }

    @PutMapping("/{id}")
    public NotificationRecord updateNotification(
            @PathVariable Long id,
            @RequestBody NotificationRecord notification) {
        return service.updateNotification(id, notification);
    }

    @DeleteMapping("/{id}")
    public String deleteNotification(@PathVariable Long id) {
        service.deleteNotification(id);
        return "Notification deleted successfully";
    }
}
