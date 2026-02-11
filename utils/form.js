// utils/form.js
export const FORM_ANNONCE = [
    {   
        name: "title",
        label: "Titre de l'annonce",
        type: 'text',
        placeholder: 'Entrez le titre',
        id: "title"
    },
    {
        name: "entreprise",
        label: 'Entreprise',
        type: 'text',
        id: "entreprise"
    },  
    {
        name: "poste",
        label: 'Poste',
        type: 'text',
        id: "poste"
    },
    {
        name: "lien",
        label: "Lien de l'annonce",
        type: 'text',
        id: "lien"
    },
    {
        name: "date",
        label: 'Date de publication',
        type: 'date',
        id: "date"
    },
    {
        name: "status",
        label: 'Statut',
        type: 'select',
        options: ['en attente', 'terminé', 'refusé'],
        id: "status"
    }
];