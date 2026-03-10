import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function UploadDocument() {
  const [file, setFile] = useState<File | null>(null);
    const [templateId, setTemplateId] = useState<string>("");
    const [templates, setTemplates] = useState<{ _id: string; name: string }[]>([]);

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const res = await api.get("/templates");
        setTemplates(res.data);
      } catch (err) {
        console.error("Error fetching templates:", err);
      }
    };

    fetchTemplates();
  }, []);

  console.log("templates", templates, "selected templateId", templateId);
  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const uploadRes = await api.post("/documents/upload", formData);

      
      const documentId = uploadRes.data?.document?._id;
      console.log("Upload response:", documentId, templateId);

      await api.post("/workflows/start", {
        templateId: templateId,
        documentId,
      });

      alert("Upload successful");
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div>
      <Navbar />

      <h2>Upload Document</h2>
      <select onChange={(e) => setTemplateId(e.target.value)}>
        {templates.map((t) => (
          <option key={t._id} value={t._id}>
            {t.name}
          </option>
        ))}
      </select>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
      />

      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}
