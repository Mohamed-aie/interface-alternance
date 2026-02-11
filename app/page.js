"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function HomePage() {
  const [annonces, setAnnonces] = useState([]);

  useEffect(() => {
    const fetchAnnonces = async () => {
      try {
        const res = await axios.get("/api/annonces");
        setAnnonces(res.data);
      } catch (err) {
        console.error("Erreur de chargement :", err);
      }
    };
    fetchAnnonces();
  }, []);

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Toutes les Annonces</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {annonces.map((annonce) => (
          <div key={annonce._id} className="border rounded-lg p-6 shadow-sm bg-white">
            <h2 className="text-xl font-bold text-blue-700">{annonce.title}</h2>
            <p className="text-gray-500 mb-4">{annonce.entreprise}</p>
            
            <div className="text-sm text-gray-700 mb-4">
              <p>Poste : {annonce.poste}</p>
              <p>Statut : {annonce.status}</p>
              <p className="text-gray-400 italic">
                Date : {new Date(annonce.date).toLocaleDateString('fr-FR')}
              </p>
            </div>

            {annonce.lien && (
              <a href={annonce.lien} target="_blank" className="text-blue-500 hover:underline">
                Lien vers l'offre →
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
