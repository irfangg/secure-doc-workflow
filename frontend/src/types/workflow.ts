export interface PendingWorkflow {
  instanceId: string;
  documentId: string;
  title: string;
  currentStep: number;
  uploadTitle: string;
  status: "IN_PROGRESS" | "APPROVED" | "REJECTED";
  rejectedBy?: string;
  rejectionComment?: string;
}

export interface Approval {
  step: number;
  action: "APPROVED" | "REJECTED";
  comment: string;
  user: {
    name: string;
    email: string;
  };
}

export interface WorkflowHistory {
  document: string;
  workflowStatus: string;
  history: Approval[];
}
