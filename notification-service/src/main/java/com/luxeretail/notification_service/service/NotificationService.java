package com.luxeretail.notification_service.service;

import com.luxeretail.notification_service.entity.NotificationRecord;
import com.luxeretail.notification_service.repository.NotificationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository repository;

    public NotificationService(NotificationRepository repository) {
        this.repository = repository;
    }

    public List<NotificationRecord> getAllNotifications() {
        return repository.findAll();
    }

    public NotificationRecord getNotificationById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
    }

    public NotificationRecord saveNotification(NotificationRecord notification) {
        return repository.save(notification);
    }

    public NotificationRecord updateNotification(Long id, NotificationRecord updated) {
        NotificationRecord notification = getNotificationById(id);

        notification.setUserId(updated.getUserId());
        notification.setMessage(updated.getMessage());
        notification.setType(updated.getType());
        notification.setStatus(updated.getStatus());

        return repository.save(notification);
    }

    public void deleteNotification(Long id) {
        NotificationRecord notification = getNotificationById(id);
        repository.delete(notification);
    }
}