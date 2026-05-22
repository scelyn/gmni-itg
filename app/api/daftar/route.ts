import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const { nama, kampus, jurusan, no_hp } = await request.json();

    // Validasi input dasar
    if (!nama || !kampus || !jurusan || !no_hp) {
      return NextResponse.json(
        { error: "Semua data form pendaftaran wajib diisi!" },
        { status: 400 }
      );
    }

    // Cek apakah Supabase sudah di-configure dengan benar
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    const isConfigured =
      url &&
      url.startsWith("https://") &&
      url.includes(".supabase.co") &&
      key &&
      key.startsWith("eyJ"); // Anon key Supabase selalu berupa JWT (dimulai dengan eyJ)

    if (!isConfigured) {
      console.error(
        "Supabase config check failed:",
        `URL=${url ? "set" : "missing"}`,
        `KEY=${key ? `set (${key.length} chars, starts with ${key.substring(0, 3)})` : "missing"}`
      );
      return NextResponse.json(
        {
          error:
            "Supabase belum terkonfigurasi secara benar di server (.env.local). " +
            "Pastikan NEXT_PUBLIC_SUPABASE_URL berisi URL project (contoh: https://xxx.supabase.co) " +
            "dan NEXT_PUBLIC_SUPABASE_ANON_KEY berisi anon key JWT dari Supabase Dashboard.",
        },
        { status: 500 }
      );
    }

    // Masukkan data ke dalam tabel 'pendaftaran' di Supabase
    const { data, error } = await supabase
      .from("pendaftaran")
      .insert([
        {
          nama,
          kampus,
          jurusan,
          no_hp,
        },
      ])
      .select();

    if (error) {
      console.error("Supabase Error:", error);

      // Handle error jika tabel belum dibikin
      if (
        error.code === "PGRST116" ||
        error.message.includes("relation") ||
        error.message.includes("does not exist")
      ) {
        return NextResponse.json(
          {
            error:
              "Tabel 'pendaftaran' belum dibuat di Supabase. Silakan eksekusi perintah SQL di Supabase editor!",
          },
          { status: 500 }
        );
      }

      return NextResponse.json(
        { error: `Supabase Error: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Pendaftaran berhasil disimpan!", data },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("API Route Error:", err);
    return NextResponse.json(
      { error: err.message || "Terjadi kesalahan internal pada server." },
      { status: 500 }
    );
  }
}
