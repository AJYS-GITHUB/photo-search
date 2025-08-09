import { asistentes } from "@/data/asistentes"
import sequelize, { Attendance } from "@/data/dbconnect"
import { NextResponse } from "next/server"

export const GET = async (req) => {
    const asistentes = await Attendance.findAll();
    return new NextResponse(JSON.stringify(asistentes, { status: 200, headers: { 'Content-Type': 'application/json' } }))
}

export const PUT = async (req, { params }) => {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const attendance = await Attendance.update({
        attended: true
    }, {
        where: {
            id: id
        }
    });
    return new NextResponse(JSON.stringify(attendance, { status: 200, headers: { 'Content-Type': 'application/json' } }))
}