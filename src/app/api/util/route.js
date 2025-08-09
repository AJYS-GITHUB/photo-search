import { asistentes } from "@/data/asistentes";
import sequelize, { Attendance } from "@/data/dbconnect"
import { NextResponse } from "next/server";

export const GET = async (req) => {
    const { searchParams } = new URL(req.url);
    const op = searchParams.get("op");
    if (op === 'sync') {
        sequelize.sync({ force: true });
        return new NextResponse(JSON.stringify({ success: true }, { status: 200, headers: { 'Content-Type': 'application/json' } }))
    } else if (op === 'migrate') {
        const attendance = await Attendance.bulkCreate(asistentes);
        return new NextResponse(JSON.stringify(attendance, { status: 200, headers: { 'Content-Type': 'application/json' } }))
    }else{
        return new NextResponse(JSON.stringify({message: 'no op'}, { status: 200, headers: { 'Content-Type': 'application/json' } }))
    }
}
