package com.luxeretail.notification_service.repository;

import com.luxeretail.notification_service.entity.NotificationRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationRepository extends JpaRepository<NotificationRecord, Long> {
}