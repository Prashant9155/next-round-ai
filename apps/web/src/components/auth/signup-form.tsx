import Button from "../ui/button";

const SignupForm = () => {
  return (
    <form className="space-y-5">
      {/* Name */}
      <div>
        <label className="mb-2 block text-sm text-slate-300">
          Full Name
        </label>

        <input
          type="text"
          placeholder="Enter your name"
          className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-blue-500"
        />
      </div>

      {/* Email */}
      <div>
        <label className="mb-2 block text-sm text-slate-300">
          Email
        </label>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-blue-500"
        />
      </div>

      {/* Password */}
      <div>
        <label className="mb-2 block text-sm text-slate-300">
          Password
        </label>

        <input
          type="password"
          placeholder="Create password"
          className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-blue-500"
        />
      </div>

      {/* Button */}
      <Button
        title="Create Account"
        className="mt-2 w-full"
      />

      {/* Footer */}
      <p className="text-center text-sm text-slate-400">
        Already have an account?{" "}
        <span className="cursor-pointer text-blue-400 hover:text-blue-300">
          Login
        </span>
      </p>
    </form>
  );
};

export default SignupForm;