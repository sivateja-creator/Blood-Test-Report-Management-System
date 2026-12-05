package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.Model.BloodTestEntity;

public interface BloodTestRepository extends JpaRepository<BloodTestEntity, Long> {

}