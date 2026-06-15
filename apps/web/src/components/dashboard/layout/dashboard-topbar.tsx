"use client";

import { useRouter } from "next/navigation";

import Button from "@/components/ui/button";

import { logout } from "@/stores/features/auth/auth-slice";
import {
  useAppDispatch,
  useAppSelector,
} from "@/stores/hooks";

const DashboardTopbar = () => {
  const router = useRouter();

  const dispatch =
    useAppDispatch();

  const { user } = useAppSelector(
    (state) => state.auth,
  );

  const sessions = useAppSelector(
  (state) => state.history.sessions,
);

const readinessScore =
  sessions[0]?.readinessScore ?? 0;

  const handleLogout = () => {
    dispatch(logout());

    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="flex h-20 items-center justify-between px-6 lg:px-8">
        {/* Left */}
        <div>
          <h1 className="text-2xl font-bold text-white">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Welcome back,{" "}
            {user?.name}
          </p>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          {/* Score */}
          <div className="hidden rounded-xl border border-white/10 bg-white/5 px-4 py-2 md:block">
            <p className="text-sm text-slate-400">
              AI Readiness Score
            </p>

            <h3 className="text-lg font-bold text-white">
              {readinessScore}%
            </h3>
          </div>

          {/* Avatar */}
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-500 text-sm font-bold text-white">
            {user?.name?.charAt(0)}
          </div>

          {/* Logout */}
          <Button
            title="Logout"
            variant="secondary"
            onClick={handleLogout}
          />
        </div>
      </div>
    </header>
  );
};

export default DashboardTopbar;