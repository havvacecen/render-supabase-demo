import { useState } from "react";
import "./App.css";

function App() {
  const [fullName, setFullName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/personnel", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ fullName, birthDate })
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Bir hata oluştu");
      } else {
        setMessage("Kayıt başarıyla oluşturuldu");
        setFullName("");
        setBirthDate("");
      }
    } catch (error) {
      setMessage("Sunucuya ulaşılamadı");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Personel Kayıt</h1>

        <form onSubmit={handleSubmit}>
          <label>Personel Adı</label>
          <input
            type="text"
            placeholder="Ad Soyad"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <label>Doğum Tarihi</label>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Kaydediliyor..." : "Kaydet"}
          </button>
        </form>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default App;