import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { API_BASE_URL, api, clearAuthToken, getAuthToken, setAuthToken } from "./api/client";

function App() {
  const [token, setToken] = useState(getAuthToken() ?? "");
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string>("");
  const [me, setMe] = useState<unknown>(null);
  const [busy, setBusy] = useState(false);

  async function handleSignIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!studentId.trim() || !password) {
      setStatus("Enter student ID and password to sign in.");
      return;
    }

    setBusy(true);
    setStatus("");
    try {
      const { data, error } = await api.POST("/auth/sign-in", {
        body: { studentId: studentId.trim(), password },
      });
      if (error) {
        setStatus(`Sign-in failed: ${formatError(error)}`);
        return;
      }
      if (!data?.token) {
        setStatus("Sign-in response did not include a token.");
        return;
      }
      setAuthToken(data.token);
      setToken(data.token);
      setMe(data.user ?? null);
      setPassword("");
      setStatus("Signed in.");
    } catch (err) {
      setStatus(`Sign-in failed: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
    }
  }

  async function handleLoadMe() {
    setBusy(true);
    setStatus("");
    try {
      const { data, error } = await api.GET("/me");
      if (error) {
        setStatus(`Could not load /me: ${formatError(error)}`);
        return;
      }
      setMe(data ?? null);
      setStatus("Loaded current user.");
    } catch (err) {
      setStatus(`Could not load /me: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
    }
  }

  function handleSignOut() {
    clearAuthToken();
    setToken("");
    setMe(null);
    setStatus("Signed out locally.");
  }

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", maxWidth: 760, margin: "40px auto", padding: "0 16px" }}>
      <h1 style={{ marginBottom: 8 }}>ዕቅድና ሪፖርት</h1>
      <p style={{ marginTop: 0, color: "#444" }}>
        Planning web scaffold. API base: <code>{API_BASE_URL}</code>
      </p>

      <section style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8, marginBottom: 16 }}>
        <h2 style={{ marginTop: 0, fontSize: 18 }}>Sign in</h2>
        <form onSubmit={handleSignIn}>
          <label style={{ display: "block", marginBottom: 8 }}>
            Student ID
            <input
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="e.g. ETS0123/14"
              style={{ display: "block", width: "100%", padding: 8, marginTop: 4 }}
              autoComplete="username"
            />
          </label>
          <label style={{ display: "block", marginBottom: 8 }}>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              style={{ display: "block", width: "100%", padding: 8, marginTop: 4 }}
              autoComplete="current-password"
            />
          </label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="submit" disabled={busy}>
              {busy ? "Working..." : "Sign in"}
            </button>
            <button type="button" onClick={handleLoadMe} disabled={busy || !token}>
              Load /me
            </button>
            <button type="button" onClick={handleSignOut} disabled={busy || !token}>
              Sign out
            </button>
          </div>
        </form>
        <p style={{ marginBottom: 0, color: "#555" }}>
          Stored token: <code>{token ? `${token.slice(0, 12)}…` : "(none)"}</code>
        </p>
      </section>

      {status ? (
        <p role="status" style={{ padding: 12, background: "#f6f6f6", borderRadius: 6 }}>
          {status}
        </p>
      ) : null}

      <section style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
        <h2 style={{ marginTop: 0, fontSize: 18 }}>Current user</h2>
        <pre style={{ margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
          {me ? JSON.stringify(me, null, 2) : "No user loaded."}
        </pre>
      </section>
    </main>
  );
}

function formatError(error: unknown): string {
  if (typeof error === "string") return error;
  if (error && typeof error === "object") {
    const record = error as Record<string, unknown>;
    if (typeof record.message === "string" && typeof record.code === "string") {
      return `${record.code}: ${record.message}`;
    }
    if (typeof record.message === "string") return record.message;
    try {
      return JSON.stringify(error);
    } catch {
      return "Unknown error";
    }
  }
  return "Unknown error";
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
