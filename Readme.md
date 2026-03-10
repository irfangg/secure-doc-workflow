Here is a simple architecture + lifecycle diagram explanation you can use for your project understanding and viva. It shows how Document → Workflow → Approval → Completion works.

Secure Document Workflow Architecture
          ┌───────────────┐
          │   Frontend    │
          │  (React TS)   │
          └───────┬───────┘
                  │
                  │ REST API
                  ▼
        ┌─────────────────────┐
        │  Express Backend    │
        │  Controllers        │
        └─────────┬───────────┘
                  │
                  │
    ┌─────────────┼───────────────────┐
    │             │                   │
    ▼             ▼                   ▼
WorkflowTemplate  WorkflowInstance   Approval
(collection)      (collection)       (collection)

Defines steps     Tracks progress     Stores decision
STAFF → HOD →     for each document   APPROVED / REJECTED
ADMIN
Main Collections in MongoDB
1️⃣ WorkflowTemplate

Defines approval structure.

Example:

{
  "_id": "T1",
  "name": "Leave Approval",
  "documentType": "leave",
  "steps": [
    { "stepNumber": 1, "role": "HOD" },
    { "stepNumber": 2, "role": "ADMIN" }
  ]
}

Meaning:

Step 1 → HOD approves
Step 2 → ADMIN approves
2️⃣ WorkflowInstance

Created when document enters workflow.

Example:

{
 "_id": "W1",
 "document": "DOC123",
 "template": "T1",
 "currentStep": 1,
 "status": "IN_PROGRESS"
}

Meaning:

Document DOC123 is waiting for Step 1 approval
3️⃣ Approval

Created when user approves or rejects.

Example:

{
 "document": "DOC123",
 "user": "USER_HOD",
 "step": 1,
 "action": "APPROVED",
 "comment": "Looks fine"
}
Full Workflow Lifecycle
Step 1 — Upload Document

User uploads file.

POST /api/documents/upload

Database:

Document created
Step 2 — Start Workflow
POST /api/workflows/start

Creates:

WorkflowInstance

Example:

currentStep = 1
status = IN_PROGRESS
Step 3 — Pending List

User dashboard calls:

GET /api/workflows/pending

Backend checks:

workflow.status = IN_PROGRESS
workflow.currentStep role = user.role

Example:

HOD sees step 1 documents
Step 4 — Approve / Reject
POST /api/workflows/approve/:instanceId

Creates:

Approval record

Then logic runs:

If APPROVED
currentStep + 1
If REJECTED
status = REJECTED
Step 5 — Next Approver

If approved:

ADMIN sees document in pending
Step 6 — Workflow Complete

After last step approval:

status = APPROVED

Workflow finished.

Visual Flow
Document Upload
       │
       ▼
Start Workflow
       │
       ▼
WorkflowInstance Created
currentStep = 1
       │
       ▼
Pending → HOD
       │
Approve
       │
       ▼
currentStep = 2
       │
       ▼
Pending → ADMIN
       │
Approve
       │
       ▼
Workflow Status = APPROVED
Backend API Structure
POST /api/templates
Create workflow template

POST /api/documents/upload
Upload document

POST /api/workflows/start
Start workflow instance

GET /api/workflows/pending
Fetch pending approvals

POST /api/workflows/approve/:instanceId
Approve / Reject document
Final System Architecture
React (TypeScript)
        │
        ▼
API Calls
        │
        ▼
Express Controllers
        │
        ▼
MongoDB
 ├── Users
 ├── Documents
 ├── WorkflowTemplates
 ├── WorkflowInstances
 └── Approvals
Common Mistake (You Hit This Already)

Pending shows empty because:

Approval table has no data yet

Correct logic must check:

WorkflowInstance.currentStep
Recommended Next Feature (Important)

Your dashboard should show three sections:

Pending Approvals
My Documents
Completed Workflows

APIs:

GET /api/workflows/pending
GET /api/workflows/my
GET /api/workflows/completed
