import { WorkflowInstance } from "../models/WorkflowInstance.js";
import { WorkflowTemplate } from "../models/WorkflowTemplate.js";
import { Document } from "../models/Document.js";

export async function getPendingApprovals(req, res) {
  try {
    const userRole = req.user.role;

    const workflows = await WorkflowInstance.find({
      status: "IN_PROGRESS",
    }).populate("document");

    const pending = [];

    for (const wf of workflows) {
      const template = await WorkflowTemplate.findById(wf.template);

      const stepConfig = template.steps[wf.currentStep - 1];

      if (stepConfig.role === userRole) {
        pending.push({
          instanceId: wf._id,
          documentId: wf.document._id,
          title: wf.document.originalName,
          currentStep: wf.currentStep,
          uploadTitle: wf.document.filename,
          status: wf.status,
        });
      }
    }

    res.json(pending);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
}


// export async function getPendingApprovals(req, res) {
//   try {
//     const userId = req.user.userId;

//     const workflows = await WorkflowInstance.find({
//       status: "IN_PROGRESS",
//     }).populate("document");

//     const pending = [];

//     for (const wf of workflows) {
//       const template = await WorkflowTemplate.findById(wf.template);

//       const stepConfig = template.steps[wf.currentStep - 1];

//       console.log("Workflow:", wf._id);
//       console.log("Current Step:", wf.currentStep);
//       console.log("Step Config:", stepConfig);
//       console.log("Logged User:", userId);

//       // If step has assigned user
//       if (stepConfig.approver && stepConfig.approver.toString() === userId) {
//         pending.push({
//           instanceId: wf._id,
//           documentId: wf.document._id,
//           title: wf.document.filename,
//           currentStep: wf.currentStep,
//         });
//       }
//     }

//     res.json(pending);
//   } catch (err) {
//     res.status(500).json({
//       error: err.message,
//     });
//   }
// }
// export async function getPendingWorkflows(req, res) {
//   try {
//     const userRole = req.user.role;

//     const workflows = await WorkflowInstance.find({
//       status: "IN_PROGRESS",
//     }).populate("template");

//     const pending = workflows.filter((wf) => {
//       const step = wf.template.steps.find(
//         (s) => s.stepNumber === wf.currentStep,
//       );

//       return step && step.role === userRole;
//     });

//     res.json(pending);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// }