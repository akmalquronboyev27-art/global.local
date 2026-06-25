import { useState } from "react";
import "./LocalNews.css";

function LocalNews() {
  const [contacts, setContacts] = useState([
    { id: 1, name: "Alisher Karimov", phone: "+998 90 123 45 67" },
    { id: 2, name: "Malika Yusupova", phone: "+998 91 234 56 78" },
    { id: 3, name: "Bobur Toshmatov", phone: "+998 93 345 67 89" },
  ]);
  const [searchName, setSearchName] = useState("");
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [error, setError] = useState("");

  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(searchName.toLowerCase())
  );

  const handleAdd = () => {
    if (!newName.trim() || !newPhone.trim()) {
      setError("Iltimos, ism va telefon raqamni kiriting!");
      return;
    }
    setError("");
    const newContact = {
      id: Date.now(),
      name: newName.trim(),
      phone: newPhone.trim(),
    };
    setContacts([newContact, ...contacts]);
    setNewName("");
    setNewPhone("");
  };

  const handleDelete = (id) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  return (
    <div className="local-container">
      <h2 className="section-title">📱 Kontaktlar</h2>

      {/* Search */}
      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Ism bo'yicha qidirish..."
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
        />
      </div>

      {/* Add form */}
      <div className="add-form">
        <input
          type="text"
          placeholder="Ism kiriting"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          type="tel"
          placeholder="+998 XX XXX XX XX"
          value={newPhone}
          onChange={(e) => setNewPhone(e.target.value)}
        />
        <button className="add-btn" onClick={handleAdd}>
          + Add
        </button>
      </div>

      {error && <p className="error-msg">{error}</p>}

      {/* Contacts list */}
      <div className="contacts-list">
        {filteredContacts.length === 0 ? (
          <p className="empty-msg">Kontakt topilmadi</p>
        ) : (
          filteredContacts.map((contact) => (
            <div key={contact.id} className="contact-card">
              <div className="contact-avatar">
                {contact.name.charAt(0).toUpperCase()}
              </div>
              <div className="contact-info">
                <span className="contact-name">{contact.name}</span>
                <span className="contact-phone">{contact.phone}</span>
              </div>
              <button
                className="delete-btn"
                onClick={() => handleDelete(contact.id)}
                title="O'chirish"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default LocalNews;
