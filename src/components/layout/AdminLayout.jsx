import { useCallback, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { FiBarChart2, FiLock, FiLogOut, FiPackage } from "react-icons/fi";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { api } from "../../api/client";

const KEY_STORAGE = "usk-admin-key";

const tabs = [
  { to: "/admin/orders", label: "Orders", icon: FiPackage },
  { to: "/admin/dashboard", label: "Dashboard", icon: FiBarChart2 },
];

function SignIn({ onSignedIn }) {
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const key = String(new FormData(event.currentTarget).get("key") ?? "").trim();
    if (!key) return;
    setChecking(true);
    setError("");
    try {
      await api.checkAdminKey(key);
      onSignedIn(key);
    } catch (err) {
      setError(err.status === 401 ? "That admin key isn't right." : err.message);
      setChecking(false);
    }
  }

  return (
    <Container className="max-w-md py-24">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
        <FiLock className="h-6 w-6" />
      </span>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">Admin sign-in</h1>
      <p className="mt-1 text-sm text-slate-500">Enter the admin key to manage orders and view the dashboard.</p>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <Input label="Admin key" name="key" type="password" autoComplete="off" error={error} />
        <Button type="submit" className="w-full" disabled={checking}>
          {checking ? "Checking…" : "Sign in"}
        </Button>
      </form>
    </Container>
  );
}

export default function AdminLayout() {
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem(KEY_STORAGE) ?? "");

  const signIn = useCallback((key) => {
    sessionStorage.setItem(KEY_STORAGE, key);
    setAdminKey(key);
  }, []);

  const signOut = useCallback(() => {
    sessionStorage.removeItem(KEY_STORAGE);
    setAdminKey("");
  }, []);

  if (!adminKey) return <SignIn onSignedIn={signIn} />;

  return (
    <div className="min-h-[60vh] bg-slate-50/60">
      <div className="border-b border-slate-200 bg-white">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-3">
          <nav className="flex gap-1" aria-label="Admin">
            {tabs.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive ? "bg-teal-700 text-white" : "text-slate-600 hover:bg-slate-100"
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
          <Button variant="ghost" size="sm" onClick={signOut}>
            <FiLogOut className="h-4 w-4" /> Sign out
          </Button>
        </Container>
      </div>
      <Outlet context={{ adminKey, signOut }} />
    </div>
  );
}
