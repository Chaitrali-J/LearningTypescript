// Exercise 1: Explicit Type Annotations

let patientId: string = "PT-2001";
let admissionCount: number = 2;
let isAdmitted: boolean = true;

console.log("patientId:", patientId);
console.log("admissionCount:", admissionCount);
console.log("isAdmitted:", isAdmitted);

// Exercise 2: Type Inference

let ward = "cardiology";
let vitalsCount = 5;
let isCritical = false;

console.log(
    "\nward:", ward,
    "| vitalsCount:", vitalsCount,
    "| isCritical:", isCritical
);


// Exercise 3: Arrays

let patientIds: string[] = ["PT-2001", "PT-2002", "PT-2003"];
let vitalsReadings: number[] = [98, 102, 87];

console.log("\npatientIds:", patientIds);
console.log("vitalsReadings:", vitalsReadings);

// Exercise 4: Object Types

let patientRecord: { name: string; age: number } = {
    name: "Ananya Iyer",
    age: 29
};

console.log("\npatientRecord:", patientRecord);


// Exercise 5: Structural Typing

function printPatientRecord(person: { name: string; age: number }): void {
    console.log(`${person.name}, age ${person.age}`);
}

const admittedPatient = {
    name: "Ananya Iyer",
    age: 29,
    diagnosis: "Fracture"
};

console.log();
printPatientRecord(admittedPatient);



type PatientSummary = {
    patientName: string;
    roomNumber: number;
};

function printSummary(summary: PatientSummary): void {
    console.log(`${summary.patientName} — Room ${summary.roomNumber}`);
}

const dischargeRecord = {
    patientName: "Vikram Rao",
    roomNumber: 204
};

printSummary(dischargeRecord);
