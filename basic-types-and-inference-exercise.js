"use strict";
// Exercise 1: Explicit Type Annotations
let patientId = "PT-2001";
let admissionCount = 2;
let isAdmitted = true;
console.log("patientId:", patientId);
console.log("admissionCount:", admissionCount);
console.log("isAdmitted:", isAdmitted);
// Exercise 2: Type Inference
let ward = "cardiology";
let vitalsCount = 5;
let isCritical = false;
console.log("\nward:", ward, "| vitalsCount:", vitalsCount, "| isCritical:", isCritical);
// Exercise 3: Arrays
let patientIds = ["PT-2001", "PT-2002", "PT-2003"];
let vitalsReadings = [98, 102, 87];
console.log("\npatientIds:", patientIds);
console.log("vitalsReadings:", vitalsReadings);
// Exercise 4: Object Types
let patientRecord = {
    name: "Ananya Iyer",
    age: 29
};
console.log("\npatientRecord:", patientRecord);
// Exercise 5: Structural Typing
function printPatientRecord(person) {
    console.log(`${person.name}, age ${person.age}`);
}
const admittedPatient = {
    name: "Ananya Iyer",
    age: 29,
    diagnosis: "Fracture"
};
console.log();
printPatientRecord(admittedPatient);
function printSummary(summary) {
    console.log(`${summary.patientName} — Room ${summary.roomNumber}`);
}
const dischargeRecord = {
    patientName: "Vikram Rao",
    roomNumber: 204
};
printSummary(dischargeRecord);
