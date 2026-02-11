"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import FormAnnonce from "@/components/annonces/FormAnnonce";

export default function GestionPage() {
  const [annonces, setAnnonces] = useState([]);
  const [editingAnnonce, setEditingAnnonce] = useState(null);
  const [showForm, setShowForm] = useState(false); 

  const refreshData = async () => {
    try {
      const res = await axios.get("/api/annonces");
      setAnnonces(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { refreshData(); }, []);

  const openEdit = (annonce) => {
    setEditingAnnonce(annonce);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingAnnonce(null);
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-extrabold text-gray-800">Gestion de mes offres</h1>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-bold shadow-lg transition-all"
        >
          + Ajouter une annonce
        </button>
      </div>

      
      {showForm && (
        <div className="mb-12 bg-white p-8 rounded-2xl shadow-2xl border border-blue-50 relative animate-in fade-in zoom-in duration-300">
          <button onClick={closeForm} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">✕</button>
          <h2 className="text-xl font-bold mb-6 text-blue-900">
            {editingAnnonce ? "Modifier l'offre" : "Nouvelle opportunité"}
          </h2>
          <FormAnnonce 
            initialData={editingAnnonce} 
            isEdit={!!editingAnnonce} 
            onSuccess={() => { closeForm(); refreshData(); }} 
          />
        </div>
      )}

      <div className="grid gap-4">
        {annonces.map((a) => (
          <div key={a._id} className="flex justify-between items-center p-5 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-blue-200 transition">
            <div>
              <p className="font-bold text-gray-800 text-lg">{a.title}</p>
              <p className="text-blue-500 font-medium text-sm">{a.entreprise} • <span className="text-gray-400 font-normal">{a.status}</span></p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => openEdit(a)} className="p-2 text-gray-400 hover:text-blue-600 transition">Modifier</button>
              <button onClick={() => handleDelete(a._id)} className="p-2 text-gray-400 hover:text-red-600 transition">Supprimer</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}