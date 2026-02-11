import {NextResponse} from 'next/server';
import connect from '@/libs/mongoDb';
import Annonce from '@/models/annonce.model';

export async function PATCH(req, { params }) {
    try {
        await connect();
        const { id } = await params;

        const body = await req.json();

        const updatedAnnonce = await Annonce.findByIdAndUpdate(id,{$set: body}, { new: true });

        if (!updatedAnnonce) {
            return NextResponse.json({ error: "Annonce non trouvée"}, { status: 404 });
        }

        return NextResponse.json(updatedAnnonce, { status: 200 });
    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: e.message },{ status: 500 });
    }
}



export async function DELETE(req, { params }) {
    try {
        await connect();

        const { id } = await params; 

        if (!id) {
            return NextResponse.json({ error: "ID manquant dans l'URL" , status: 400 });
        }

        const deletedAnnonce = await Annonce.findByIdAndDelete(id);
        
        if (!deletedAnnonce) {
            return NextResponse.json({ error: 'Annonce non trouvée',status: 404 });
        }
        
        return NextResponse.json({ 
            message: 'Annonce supprimée via route dynamique !', id , status: 200 });

    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: e.message ,status: 500 });
    }
}
 



   