import {NextResponse} from 'next/server';
import connect from '@/libs/mongoDb';
import Annonce from '@/models/annonce.model';

export async function POST(req){
    try {
        await connect();

        const body = await req.json();

        const annonce = await Annonce.create(body);

        return NextResponse.json(annonce,{status:201});
    } catch (e) {
        console.error(e);
        return NextResponse.json({error: e.message},{status:500});
    }
}

export async function GET() {
    try {
        await connect();

        const annonce = await Annonce.find({});

        return NextResponse.json(annonce,  { status: 200 });
    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: e.message , status: 500 });
    }
}

