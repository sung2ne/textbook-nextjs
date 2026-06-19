import { signOut } from "@/auth";

export function LogoutButton() {
  async function handleLogout() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  return (
    <form action={handleLogout}>
      <button
        type="submit"
        className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900"
      >
        로그아웃
      </button>
    </form>
  );
}
