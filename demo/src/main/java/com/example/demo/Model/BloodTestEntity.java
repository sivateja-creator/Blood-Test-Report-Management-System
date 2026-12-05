package com.example.demo.Model;

import java.time.LocalDate;
import jakarta.persistence.*;

@Entity
public class BloodTestEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long reportId;

    private String patientName;
    private Integer patientAge;
    private String patientGender;
    private String testName;
    private Double hemoglobinLevel;
    private Double bloodSugarLevel;
    private Double cholesterolLevel;
    private LocalDate reportDate;
    private String reportStatus;

    public Long getReportId() {
        return reportId;
    }

    public void setReportId(Long reportId) {
        this.reportId = reportId;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public Integer getPatientAge() {
        return patientAge;
    }

    public void setPatientAge(Integer patientAge) {
        this.patientAge = patientAge;
    }

    public String getPatientGender() {
        return patientGender;
    }

    public void setPatientGender(String patientGender) {
        this.patientGender = patientGender;
    }

    public String getTestName() {
        return testName;
    }

    public void setTestName(String testName) {
        this.testName = testName;
    }

    public Double getHemoglobinLevel() {
        return hemoglobinLevel;
    }

    public void setHemoglobinLevel(Double hemoglobinLevel) {
        this.hemoglobinLevel = hemoglobinLevel;
    }

    public Double getBloodSugarLevel() {
        return bloodSugarLevel;
    }

    public void setBloodSugarLevel(Double bloodSugarLevel) {
        this.bloodSugarLevel = bloodSugarLevel;
    }

    public Double getCholesterolLevel() {
        return cholesterolLevel;
    }

    public void setCholesterolLevel(Double cholesterolLevel) {
        this.cholesterolLevel = cholesterolLevel;
    }

    public LocalDate getReportDate() {
        return reportDate;
    }

    public void setReportDate(LocalDate reportDate) {
        this.reportDate = reportDate;
    }

    public String getReportStatus() {
        return reportStatus;
    }

    public void setReportStatus(String reportStatus) {
        this.reportStatus = reportStatus;
    }
}