import mongoose from "mongoose";


const annonceSchema = new mongoose.Schema(
    {
        title:{
            type:String,   
        },
        entreprise:{
            type:String,
        },
        poste:{
            type:String,
        },
        lien:{
            type:String,
        },
        date:{
            type:Date,
            default:Date.now
        },
        status:{
            type:String,
            default:"en attente",
            enum:["en attente","terminé", "refusé"]
        }
    },
    { timestamps: true }
);

export default mongoose.models.Annonce || mongoose.model("Annonce", annonceSchema);

