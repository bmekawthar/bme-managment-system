const CM = require("../Models/cm");
const Equipment = require("../Models/equipment");

// Add CM
const addCM = async (cmData) => {
    const equipment = await Equipment.findById(cmData.equipmentId);

    if (!equipment) {
        const error = new Error("Equipment not found");
        error.statusCode = 404;
        throw error;
    }

    const newCM = await CM.create({
        equipment: cmData.equipmentId,
        faultDescription: cmData.faultDescription,
        reportedDate: cmData.reportedDate,
        reportedBy: cmData.reportedBy,
        assignedEngineer: cmData.assignedEngineer
    });

    return {
        id: newCM._id
    };
};

// Get CMs
const getCMs = async () => {
    const cms = await CM.find().populate({
        path: "equipment",
        select: "equipmentName equipmentCode departmentId",
        populate: {
            path: "departmentId",
            select: "name"
        }
    });

    return cms;
};

// Update CM
const updateCM = async (id, cmData) => {
    const existingCM = await CM.findById(id);

    if (!existingCM) {
        return null;
    }

    let updateData = {};

    // Start Repair
    if (cmData.status === "In Progress") {
        if (existingCM.status !== "Open") {
            const error = new Error(
                "Only open CM records can start repair"
            );
            error.statusCode = 400;
            throw error;
        }

        updateData.status = "In Progress";
    }

    // Complete CM
    else if (cmData.status === "Completed") {
        if (existingCM.status !== "In Progress") {
            const error = new Error(
                "Only in-progress CM records can be completed"
            );
            error.statusCode = 400;
            throw error;
        }

        const report = cmData.report;

        if (
            !report ||
            !report.inspectionDiagnosis ||
            !report.inspectionDiagnosis.trim() ||
            !report.correctiveActions ||
            !report.correctiveActions.trim() ||
            !report.performedBy ||
            !report.performedBy.trim() ||
            !report.receivedBy ||
            !report.receivedBy.trim() ||
            !report.overallResult ||
            !report.completionDate
        ) {
            const error = new Error(
                "Complete repair report is required"
            );
            error.statusCode = 400;
            throw error;
        }

        updateData.status = "Completed";

        updateData.report = {
            inspectionDiagnosis: report.inspectionDiagnosis,
            correctiveActions: report.correctiveActions,
            performedBy: report.performedBy,
            equipmentReceivedBy: report.receivedBy,
            spareParts: report.spareParts || [],
            totalPartsCost: report.totalPartsCost || 0,
            recommendations: report.recommendations,
            additionalNotes: report.additionalNotes,
            overallResult: report.overallResult,
            completionDate: report.completionDate
        };
    }

    const updatedCM = await CM.findByIdAndUpdate(
        id,
        updateData,
        { returnDocument: "after", runValidators: true }
    ).populate({
        path: "equipment",
        select: "equipmentName equipmentCode departmentId",
        populate: {
            path: "departmentId",
            select: "name"
        }
    });

    return updatedCM;
};

module.exports = {
    addCM,
    getCMs,
    updateCM
};