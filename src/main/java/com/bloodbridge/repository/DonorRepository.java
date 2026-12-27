package com.bloodbridge.bloodbridge.repository;

import com.bloodbridge.bloodbridge.entity.Donor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DonorRepository extends JpaRepository<Donor, Long> {

    List<Donor> findByBloodGroup(String bloodGroup);

    List<Donor> findByCity(String city);

    List<Donor> findByBloodGroupAndCity(String bloodGroup, String city);

}