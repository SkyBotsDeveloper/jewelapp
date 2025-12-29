"use server"

import { createClient } from "@/lib/supabase/server"
import { getAdminUser } from "@/lib/supabase/admin"
import { revalidatePath } from "next/cache"

// Product Actions
export async function createProduct(formData: FormData) {
  const adminUser = await getAdminUser()
  if (!adminUser) {
    return { error: "Unauthorized" }
  }

  const supabase = await createClient()

  const product = {
    name: formData.get("name") as string,
    description: formData.get("description") as string,
    price: Number.parseFloat(formData.get("price") as string),
    original_price: formData.get("original_price") ? Number.parseFloat(formData.get("original_price") as string) : null,
    category: formData.get("category") as string,
    image_url: (formData.get("image_url") as string) || "/placeholder.svg?height=300&width=300",
    in_stock: formData.get("in_stock") === "true",
    featured: formData.get("featured") === "true",
  }

  const { error } = await supabase.from("products").insert(product)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/admin/products")
  revalidatePath("/")
  return { success: true }
}

export async function updateProduct(id: string, formData: FormData) {
  const adminUser = await getAdminUser()
  if (!adminUser) {
    return { error: "Unauthorized" }
  }

  const supabase = await createClient()

  const product = {
    name: formData.get("name") as string,
    description: formData.get("description") as string,
    price: Number.parseFloat(formData.get("price") as string),
    original_price: formData.get("original_price") ? Number.parseFloat(formData.get("original_price") as string) : null,
    category: formData.get("category") as string,
    image_url: (formData.get("image_url") as string) || "/placeholder.svg?height=300&width=300",
    in_stock: formData.get("in_stock") === "true",
    featured: formData.get("featured") === "true",
    updated_at: new Date().toISOString(),
  }

  const { error } = await supabase.from("products").update(product).eq("id", id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/admin/products")
  revalidatePath("/")
  return { success: true }
}

export async function deleteProduct(id: string) {
  const adminUser = await getAdminUser()
  if (!adminUser) {
    return { error: "Unauthorized" }
  }

  const supabase = await createClient()

  const { error } = await supabase.from("products").delete().eq("id", id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/admin/products")
  revalidatePath("/")
  return { success: true }
}

// Order Actions
export async function updateOrderStatus(id: string, status: string) {
  const adminUser = await getAdminUser()
  if (!adminUser) {
    return { error: "Unauthorized" }
  }

  const supabase = await createClient()

  const { error } = await supabase.from("orders").update({ status, updated_at: new Date().toISOString() }).eq("id", id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/admin/orders")
  return { success: true }
}

// Admin User Actions
export async function addAdminUser(email: string) {
  const adminUser = await getAdminUser()
  if (!adminUser) {
    return { error: "Unauthorized" }
  }

  const supabase = await createClient()

  const { error } = await supabase.from("admin_users").insert({
    email: email.toLowerCase(),
    added_by: adminUser.email,
  })

  if (error) {
    if (error.code === "23505") {
      return { error: "This email is already an admin" }
    }
    return { error: error.message }
  }

  revalidatePath("/admin/users")
  return { success: true }
}

export async function removeAdminUser(email: string) {
  const adminUser = await getAdminUser()
  if (!adminUser) {
    return { error: "Unauthorized" }
  }

  // Prevent removing the original admin
  if (email.toLowerCase() === "thehiddengem47@gmail.com") {
    return { error: "Cannot remove the primary admin" }
  }

  // Prevent self-removal
  if (email.toLowerCase() === adminUser.email?.toLowerCase()) {
    return { error: "Cannot remove yourself" }
  }

  const supabase = await createClient()

  const { error } = await supabase.from("admin_users").delete().eq("email", email.toLowerCase())

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/admin/users")
  return { success: true }
}
