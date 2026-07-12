// =============================
// POSHAN PATH - script.js
// =============================

// Home Page
const reportHomeBtn = document.querySelector(".welcome button");

if (reportHomeBtn) {
    reportHomeBtn.addEventListener("click", () => {
        window.location.href = "report.html";
    });
}

// Report Page
const reportForm = document.getElementById("reportForm");
const captureLocation = document.getElementById("captureLocation");

if (captureLocation) {
    captureLocation.addEventListener("click", () => {
        alert("GPS location captured successfully! (Prototype)");
    });
}

if (reportForm) {
    reportForm.addEventListener("submit", (e) => {
        e.preventDefault();
        window.location.href = "scan.html";
    });
}

// Scan Page
const startScan = document.getElementById("startScan");
const recommendationBtn = document.getElementById("recommendationBtn");

if (startScan) {
    startScan.addEventListener("click", () => {
        alert("AI Nutrition Scan Completed Successfully! (Prototype)");
    });
}

if (recommendationBtn) {
    recommendationBtn.addEventListener("click", () => {
        window.location.href = "recommendation.html";
    });
}

// Recommendation Page
const verifyBtn = document.getElementById("verifyBtn");
const centresBtn = document.getElementById("centresBtn");

if (verifyBtn) {
    verifyBtn.addEventListener("click", () => {
        alert("Report sent for verification.");
    });
}

if (centresBtn) {
    centresBtn.addEventListener("click", () => {
        window.location.href = "centres.html";
    });
}

// Recovery Page
const updateVisitBtn = document.getElementById("updateVisitBtn");
const reportBtn = document.getElementById("reportBtn");

if (updateVisitBtn) {
    updateVisitBtn.addEventListener("click", () => {
        alert("Visit updated successfully.");
    });
}

if (reportBtn) {
    reportBtn.addEventListener("click", () => {
        alert("Health report generated. (Prototype)");
    });
}

// Nearby Centres Page
const navigateButtons = [
    "navigateAnganwadi",
    "navigateHospital",
    "navigateNRC",
    "navigateNGO"
];

navigateButtons.forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
        btn.addEventListener("click", () => {
            alert("Opening navigation... (Prototype)");
        });
    }
});

const callButtons = [
    "callAnganwadi",
    "callHospital",
    "callNRC",
    "callNGO"
];

callButtons.forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
        btn.addEventListener("click", () => {
            alert("Calling centre... (Prototype)");
        });
    }
});

const requestAmbulance = document.getElementById("requestAmbulance");

if (requestAmbulance) {
    requestAmbulance.addEventListener("click", () => {
        alert("Emergency ambulance requested.");
    });
}

// Dashboard Page
const downloadReport = document.getElementById("downloadReport");
const monthlyReport = document.getElementById("monthlyReport");
const exportCsv = document.getElementById("exportCsv");

if (downloadReport) {
    downloadReport.addEventListener("click", () => {
        alert("District report downloaded.");
    });
}

if (monthlyReport) {
    monthlyReport.addEventListener("click", () => {
        alert("Monthly report generated.");
    });
}

if (exportCsv) {
    exportCsv.addEventListener("click", () => {
        alert("CSV exported successfully.");
    });
}

// AI Command Center
const generateAIReport = document.getElementById("generateAIReport");
const exportDashboard = document.getElementById("exportDashboard");
const notifyOfficers = document.getElementById("notifyOfficers");

if (generateAIReport) {
    generateAIReport.addEventListener("click", () => {
        alert("AI report generated.");
    });
}

if (exportDashboard) {
    exportDashboard.addEventListener("click", () => {
        alert("Dashboard exported.");
    });
}

if (notifyOfficers) {
    notifyOfficers.addEventListener("click", () => {
        alert("Notifications sent to officers.");
    });
}

// Certificate Page
const downloadCertificate = document.getElementById("downloadCertificate");
const shareCertificate = document.getElementById("shareCertificate");

if (downloadCertificate) {
    downloadCertificate.addEventListener("click", () => {
        alert("Certificate downloaded.");
    });
}

if (shareCertificate) {
    shareCertificate.addEventListener("click", () => {
        alert("Share feature coming soon.");
    });
}  