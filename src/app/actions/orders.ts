"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type Order = {
    id: string;
    user_id: string;
    title: string;
    status: string;
    content_type: string;
    word_count: number;
    price: number;
    document_url: string;
    created_at: string;
    updated_at: string;
};

export async function getOrders() {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return { data: null, error: "Unauthorized" };
    }

    const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

    return { data, error };
}

export async function createOrder(data: {
    title: string;
    content_type: string;
    description: string;
    word_count: number;
    turnaround: string;
    price: number;
}) {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return { error: "Unauthorized" };
    }

    const { data: insertedData, error } = await supabase
        .from("orders")
        .insert([
            {
                user_id: user.id,
                title: data.title,
                content_type: data.content_type,
                word_count: data.word_count,
                price: data.price,
                status: 'active',
            }
        ]);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/(dashboard)/orders", "page");
    return { success: true };
}
