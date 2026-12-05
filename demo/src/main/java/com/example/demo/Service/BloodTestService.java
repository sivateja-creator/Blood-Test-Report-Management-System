package com.example.demo.Service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.demo.DAO.BloodTestDAO;
import com.example.demo.Model.BloodTestEntity;

@Service
public class BloodTestService {

    private BloodTestDAO dao;

    public BloodTestService(BloodTestDAO dao) {
        this.dao = dao;
    }

    public BloodTestEntity add(BloodTestEntity report) {
        return dao.add(report);
    }

    public List<BloodTestEntity> displayAll() {
        return dao.displayAll();
    }

    public BloodTestEntity getById(Long id) {
        return dao.getById(id);
    }

    public BloodTestEntity update(Long id, BloodTestEntity report) {
        return dao.update(id, report);
    }

    public void delete(Long id) {
        dao.delete(id);
    }
}