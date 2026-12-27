package com.bloodbridge.bloodbridge.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.bloodbridge.bloodbridge.entity.BloodRequest;

public interface BloodRequestRepository extends JpaRepository<BloodRequest, Long> {
}