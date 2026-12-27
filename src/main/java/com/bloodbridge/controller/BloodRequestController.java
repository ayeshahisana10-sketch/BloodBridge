package com.bloodbridge.bloodbridge.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import com.bloodbridge.bloodbridge.entity.BloodRequest;
import com.bloodbridge.bloodbridge.repository.BloodRequestRepository;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "*")
public class BloodRequestController {

    @Autowired
    private BloodRequestRepository repository;

    @PostMapping
    public BloodRequest createRequest(@RequestBody BloodRequest request) {
        return repository.save(request);
    }

    @GetMapping
    public List<BloodRequest> getAllRequests() {
        return repository.findAll();
    }
}