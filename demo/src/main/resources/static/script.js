const API = "/api/blood-test-reports";

const form = document.getElementById("reportForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const id = document.getElementById("reportId").value;

    const report = {
        patientName: document.getElementById("patientName").value,
        patientAge: Number(document.getElementById("patientAge").value),
        patientGender: document.getElementById("patientGender").value,
        testName: document.getElementById("testName").value,
        hemoglobinLevel: Number(document.getElementById("hemoglobinLevel").value),
        bloodSugarLevel: Number(document.getElementById("bloodSugarLevel").value),
        cholesterolLevel: Number(document.getElementById("cholesterolLevel").value),
        reportDate: document.getElementById("reportDate").value,
        reportStatus: document.getElementById("reportStatus").value
    };

    try {

        const response = await fetch(id ? `${API}/${id}` : API, {
            method: id ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(report)
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        alert(id ? "Report Updated Successfully!" : "Report Added Successfully!");

        resetForm();
        getAllReports();

    } catch (error) {
        console.error(error);
        alert("Error: " + error.message);
    }

});


async function getAllReports() {

    try {

        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Failed to fetch reports");
        }

        const reports = await response.json();

        const table = document.getElementById("reportTable");

        table.innerHTML = "";

        reports.forEach(report => {

            table.innerHTML += `
                <tr>
                    <td>${report.reportId}</td>
                    <td>${report.patientName}</td>
                    <td>${report.patientAge}</td>
                    <td>${report.patientGender}</td>
                    <td>${report.testName}</td>
                    <td>${report.hemoglobinLevel}</td>
                    <td>${report.bloodSugarLevel}</td>
                    <td>${report.cholesterolLevel}</td>
                    <td>${report.reportDate}</td>
                    <td>${report.reportStatus}</td>
                    <td>
                        <button onclick="editReport(${report.reportId})">Edit</button>
                        <button onclick="deleteReport(${report.reportId})">Delete</button>
                    </td>
                </tr>
            `;

        });

        if (reports.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="11">No Reports Found</td>
                </tr>
            `;
        }

    } catch (error) {
        console.error(error);
        alert(error.message);
    }

}


async function searchReport() {

    const id = document.getElementById("searchId").value;

    if (!id) {
        alert("Please Enter Report ID");
        return;
    }

    try {

        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error("Report Not Found");
        }

        const report = await response.json();

        const table = document.getElementById("reportTable");

        table.innerHTML = `
            <tr>
                <td>${report.reportId}</td>
                <td>${report.patientName}</td>
                <td>${report.patientAge}</td>
                <td>${report.patientGender}</td>
                <td>${report.testName}</td>
                <td>${report.hemoglobinLevel}</td>
                <td>${report.bloodSugarLevel}</td>
                <td>${report.cholesterolLevel}</td>
                <td>${report.reportDate}</td>
                <td>${report.reportStatus}</td>
                <td>
                    <button onclick="editReport(${report.reportId})">Edit</button>
                    <button onclick="deleteReport(${report.reportId})">Delete</button>
                </td>
            </tr>
        `;

    } catch (error) {
        alert(error.message);
    }

}


async function editReport(id) {

    try {

        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error("Report Not Found");
        }

        const report = await response.json();

        document.getElementById("reportId").value = report.reportId;
        document.getElementById("patientName").value = report.patientName;
        document.getElementById("patientAge").value = report.patientAge;
        document.getElementById("patientGender").value = report.patientGender;
        document.getElementById("testName").value = report.testName;
        document.getElementById("hemoglobinLevel").value = report.hemoglobinLevel;
        document.getElementById("bloodSugarLevel").value = report.bloodSugarLevel;
        document.getElementById("cholesterolLevel").value = report.cholesterolLevel;
        document.getElementById("reportDate").value = report.reportDate;
        document.getElementById("reportStatus").value = report.reportStatus;

        document.getElementById("submitBtn").innerText = "Update Report";
        document.getElementById("cancelBtn").style.display = "block";

        window.scrollTo({ top: 0, behavior: "smooth" });

    } catch (error) {
        alert(error.message);
    }

}


async function deleteReport(id) {

    if (!confirm("Are you sure you want to delete this report?")) {
        return;
    }

    try {

        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete report");
        }

        alert("Report Deleted Successfully!");

        getAllReports();

    } catch (error) {
        alert(error.message);
    }

}


function resetForm() {

    form.reset();

    document.getElementById("reportId").value = "";
    document.getElementById("submitBtn").innerText = "Add Report";
    document.getElementById("cancelBtn").style.display = "none";

}


getAllReports();