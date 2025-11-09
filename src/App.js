import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';

function App() {
  const [designs, setDesigns] = useState([]);
  const [form, setForm] = useState({
    description: "",
    document: "",
    disabledButton: true
  });
  const [responseMessage, setResponseMessage] = useState("");

  const API_URL = "http://localhost:8080/api/v1";

  const NOTIFICATION_API_URL = "http://localhost:3001/api/v1/results";

  const navigate = useNavigate();

  useEffect(() => {
    fetchDesigns();
  }, []);

  // useEffect(() => {
  //   const eventSource = new EventSource(NOTIFICATION_API_URL);
  //   eventSource.onmessage = (event) => {
  //     const data = JSON.parse(event.data);
  //     setDesigns(prevDesigns => 
  //     prevDesigns.map(item => 
  //       item.id === data.id 
  //         ? { ...item, disabledButton: false }
  //         : item
  //       )
  //     );
  //   };
  //   return () => eventSource.close();
  // }, []);

  const fetchDesigns = async () => {
    try {
      const res = await axios.get(`${API_URL}/documents?page=0&size=10`);
      console.log(res);
      setDesigns(res.data.data.content);
    } catch (err) {
      console.error("Error fetching designs:", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log(form);
      const res = await axios.post(`${API_URL}/documents`, form);
      console.log(res);
      setResponseMessage(`✅ Success: ${res.data.message || "Design added"}`);
      fetchDesigns();
      setForm({ description: "", document: ""});
    } catch (err) {
      setResponseMessage(`❌ Error: ${err.message}`);
    }
  };

  const handleFileChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    setForm(prev => ({
      ...prev,
      document: file
    }));
    }
  };

  const openResult = async (itemId) => {
    try {
      const res = await axios.get(`${API_URL}/results/${itemId}`);
      const item = res.data;
      navigate(`/detail/${item.id}`, { state: { item } });
    } catch (err) {
      console.error("Error fetching design details:", err);
      setResponseMessage(`❌ Error loading details: ${err.message}`);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto font-sans">
      <h1 className="text-2xl font-bold mb-4">Design Evaluation</h1>

      {/* Create Form */}
      <form onSubmit={handleSubmit} className="space-y-3 mb-6">
        
        
        <input
          type="file"
          name="document"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          className="p-2 w-full"
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      </form>

      {/* Response message */}
      {responseMessage && (
        <p className="text-sm text-gray-700 mb-6">{responseMessage}</p>
      )}

      {/* List of Designs */}
      <h2 className="text-xl font-semibold mb-2">All Designs</h2>
      <ul className="space-y-2">
        {designs.map((d) => (
          <li
            key={d.id}
            className="border rounded p-3 flex justify-between items-center"
          >
            <div>
              <p className="font-medium">{d.name}</p>
              <p className="text-sm text-gray-500">{d.description}</p>
            </div>
            <div className="flex items-center gap-2">
            <button
              onClick={() => openResult(d.id)}
              className={d.disabledButton 
                ? "bg-gray-500 text-white px-3 py-1 rounded" 
                : "bg-blue-500 text-white px-3 py-1 rounded"}
              disabled={d.disabledButton}
            >
              Result
            </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;