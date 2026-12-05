package com.example.demo.Controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import com.example.demo.Model.BloodTestEntity;
import com.example.demo.Service.BloodTestService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/blood-test-reports")
public class BloodTestController {

    private BloodTestService service;

    public BloodTestController(BloodTestService service) {
        this.service = service;
    }

    @PostMapping
    public BloodTestEntity add(@RequestBody BloodTestEntity report) {
        return service.add(report);
    }

    @GetMapping
    public List<BloodTestEntity> displayAll() {
        return service.displayAll();
    }

    @GetMapping("/{id}")
    public BloodTestEntity getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PutMapping("/{id}")
    public BloodTestEntity update(@PathVariable Long id, @RequestBody BloodTestEntity report) {
        return service.update(id, report);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        service.delete(id);
        return "Blood Test Report Deleted Successfully";
    }
}