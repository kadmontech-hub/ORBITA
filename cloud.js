import { cloudConfigured, runtimeConfig } from "./config.js";
import { getValidSession } from "./auth.js";

function headers(token, extra = {}) {
  return {
    apikey: runtimeConfig.supabasePublishableKey,
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
    ...extra
  };
}

async function api(path, options = {}) {
  if (!cloudConfigured()) throw new Error("Cloud sync no configurado.");
  const session = await getValidSession();
  if (!session || session.mode !== "cloud") throw new Error("Sesión cloud no disponible.");
  const response = await fetch(`${runtimeConfig.supabaseUrl}/rest/v1/${path}`, {
    ...options,
    headers: headers(session.accessToken, options.headers || {})
  });
  const text = await response.text();
  let payload = null;
  try { payload = text ? JSON.parse(text) : null; } catch { payload = text; }
  if (!response.ok) throw new Error(payload?.message || payload?.hint || payload?.details || `Sync ${response.status}`);
  return payload;
}

export async function loadCloudWorkspace(userId) {
  const rows = await api(`orbita_workspaces?select=workspace,updated_at&user_id=eq.${encodeURIComponent(userId)}&limit=1`, { method: "GET" });
  return Array.isArray(rows) && rows[0] ? { workspace: rows[0].workspace, updatedAt: rows[0].updated_at } : null;
}

export async function saveCloudWorkspace(userId, workspace) {
  await api("orbita_workspaces?on_conflict=user_id", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ user_id: userId, workspace, updated_at: workspace.updatedAt || new Date().toISOString() })
  });
  return true;
}

export async function testCloudConnection(userId) {
  await loadCloudWorkspace(userId);
  return true;
}
