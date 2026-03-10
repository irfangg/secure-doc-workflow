import { useEffect, useState } from "react";
import api from "../api/api";
import type { PendingWorkflow } from "../types/workflow";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const [pending, setPending] = useState<PendingWorkflow[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch pending workflows
  const fetchPending = async () => {
    try {
      setLoading(true);
      const res = await api.get<PendingWorkflow[]>("/workflows/pending");
      setPending(res.data);
    } catch (err) {
      console.error("Error fetching workflows:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  // Approve / Reject action
  const handleAction = async (
    instanceId: string,
    action: "APPROVED" | "REJECTED",
    comment = "",
  ) => {
    try {
      await api.post(`/workflows/approve/${instanceId}`, { action, comment });
      fetchPending(); // Refresh after action
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.error || "Failed to perform action");
    }
  };

  // Open PDF in new tab
  const handleView = (filename: string) => {
    window.open(`http://localhost:5000/uploads/${filename}`, "_blank");
  };

  return (
    <div>
      <Navbar />
      <h2>Pending Approvals</h2>

      {loading && <p>Loading...</p>}
      {!loading && pending.length === 0 && <p>No pending approvals</p>}

      {pending.map((item) => (
        <div
          key={item.instanceId}
          style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          <p>
            <strong>{item.title}</strong>
          </p>
          <p>Step: {item.currentStep}</p>

          <button onClick={() => handleView(item.uploadTitle)}>View</button>

          {item.status === "IN_PROGRESS" ? (
            <>
              <button onClick={() => handleAction(item.instanceId, "APPROVED")}>
                Approve
              </button>
              <button onClick={() => handleAction(item.instanceId, "REJECTED")}>
                Reject
              </button>
            </>
          ) : item.status === "REJECTED" ? (
            <p style={{ color: "red" }}>
              Rejected by {item.rejectedBy || "approver"} <br />
              Comment: {item.rejectionComment || "No comment"}
            </p>
          ) : (
            <p style={{ color: "green" }}>Approved</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
