import { NextRequest, NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // Neon needs SSL
});

export async function POST(req: NextRequest) {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();

    const {
      fullName,
      email,
      phone,
      studyPlace,
      classe,
      classeOther,
      motivation,
      extra
    } = body as {
      fullName?: string;
      email?: string;
      phone?: string;
      studyPlace?: string;
      classe?: string;
      classeOther?: string;
      motivation?: string;
      extra?: string;
    };

    if (
      !fullName ||
      !email ||
      !phone ||
      !studyPlace ||
      !classe ||
      !motivation
    ) {
      return NextResponse.json(
        { error: "Champs obligatoires manquants" },
        { status: 400 }
      );
    }

    const finalClasse =
      classe === "Autre" && classeOther && classeOther.trim().length > 0
        ? classeOther.trim()
        : classe;

    const query = `
      INSERT INTO nexus_registrations (
        full_name,
        email,
        phone,
        study_place,
        classe,
        motivation,
        extra
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id, created_at
    `;

    const values = [
      fullName,
      email,
      phone,
      studyPlace,
      finalClasse,
      motivation,
      extra ?? null
    ];

    const result = await pool.query(query, values);
    const row = result.rows[0];

    return NextResponse.json(
      { ok: true, id: row.id, createdAt: row.created_at },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error inserting registration", err);
    return NextResponse.json(
      { error: "Erreur serveur lors de l'enregistrement" },
      { status: 500 }
    );
  }
}
