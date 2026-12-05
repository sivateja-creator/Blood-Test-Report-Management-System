package com.example.demo.DAO;

import java.util.List;
import org.springframework.stereotype.Component;
import com.example.demo.Model.BloodTestEntity;
import com.example.demo.Repository.BloodTestRepository;

@Component
public class BloodTestDAO {

    private BloodTestRepository repository;

    public BloodTestDAO(BloodTestRepository repository) {
        this.repository = repository;
    }

    public BloodTestEntity add(BloodTestEntity report) {
        return repository.save(report);
    }

    public List<BloodTestEntity> displayAll() {
        return repository.findAll();
    }

    public BloodTestEntity getById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public BloodTestEntity update(Long id, BloodTestEntity report) {
        report.setReportId(id);
        return repository.save(report);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}