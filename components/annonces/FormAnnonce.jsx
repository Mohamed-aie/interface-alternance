"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function FormAnnonce({ initialData, isEdit, onSuccess }) {
    const [annonce, setAnnonce] = useState({
         title: "", 
         entreprise: "", 
         poste: "", 
         lien: "", 
         status: ""
    });

    useEffect(() => {
        if (initialData) {
            setAnnonce(initialData);
        }
    }, [initialData]);

    const handleChange = (e) => {
        setAnnonce({ ...annonce, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEdit) {
                await axios.patch(`/api/annonces/${annonce._id}`, annonce);
            } else {
                await axios.post("/api/annonces", annonce);
            }
            onSuccess();
        } catch (error) { console.error(error); }
    };

    return (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
                <label className="text-sm font-semibold text-black mb-2">Titre du poste</label>
                <input name="title" value={annonce.title || ""} onChange={handleChange} className="text-black border border-gray-300 p-3 rounded-xl outline-none" />
            </div>

            <div className="flex flex-col">
                <label className="text-sm font-semibold text-black mb-2">Entreprise</label>
                <input name="entreprise" value={annonce.entreprise || ""} onChange={handleChange} className="text-black border border-gray-300 p-3 rounded-xl outline-none" />
            </div>

            <div className="flex flex-col">
                <label className="text-sm font-semibold text-black mb-2">Type de poste</label>
                <input name="poste" value={annonce.poste || ""} onChange={handleChange} className="text-black border border-gray-300 p-3 rounded-xl outline-none" />
            </div>

            <div className="flex flex-col">
                <label className="text-sm font-semibold text-black mb-2">Lien vers l'offre</label>
                <input name="lien" value={annonce.lien || ""} onChange={handleChange} className="text-black border border-gray-300 p-3 rounded-xl outline-none" />
            </div>

            <div className="flex flex-col md:col-span-2">
                <label className="text-sm font-semibold text-black mb-2">Statut actuel</label>
                <input name="status" value={annonce.status || ""} onChange={handleChange} className="text-black border border-gray-300 p-3 rounded-xl outline-none" />
            </div>

            <button type="submit" className="md:col-span-2 bg-blue-600 text-white p-4 rounded-xl font-bold shadow-md hover:bg-blue-700 transition-all">
                {isEdit ? "Enregistrer les modifications" : "Publier l'annonce"}
            </button>
        </form>
    );
}