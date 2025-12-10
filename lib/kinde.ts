import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export async function getKindeSession() {
  try {
    return await getKindeServerSession();
  } catch {
    return null;
  }
}

export async function getKindeUser() {
  try {
    const session = await getKindeServerSession();
    if (!session) return null;
    
    // Get user from session - the session object has getUser method
    const user = await session.getUser();
    return user || null;
  } catch {
    return null;
  }
}

