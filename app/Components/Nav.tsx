// import Link from 'next/link';

// export default function Navbar() {
//   return (
//     <nav className="flex items-center justify-between p-4 bg-slate-900 text-white shadow-md">
//       <div className="text-xl font-bold tracking-tight">
//         <Link href="/">MyProject</Link>
//       </div>
      
//       <ul className="flex gap-6 text-sm font-medium">
//         <li>
//           <Link href="/" className="hover:text-blue-400 transition">Home</Link>
//         </li>
//         <li>
//           <Link href="/about" className="hover:text-blue-400 transition">About</Link>
//         </li>
//         <li>
//           <Link href="/contact" className="hover:text-blue-400 transition">Contact Us</Link>
//         </li>
//         <li>
//           <Link href="/Product" className="hover:text-blue-400 transition">Products</Link>
//         </li>
//         <li>
//           <Link href="/user" className="hover:text-blue-400 transition">Users</Link>
//         </li>
//       </ul>
//     </nav>
//   );
// }
// components/Navigation.tsx
import { auth, signOut } from "@/app/_lib/auth";

import Image from "next/image";
import NavLink from "./NavLink";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Account", path: "/contact" },
  { name: "Users", path: "/users" },
  { name: "Products", path: "/Product" },
];

export default async function Navigation() {
  const session = await auth();
  const navs = [...navItems];

  // إذا لم يكن هناك جلسة، أضف زر اللوجين للقائمة
  if (!session?.user) {
    if (!navs.find(n => n.name === "Login")) {
       navs.push({ name: "Login", path: "/login" });
    }
  }

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-slate-800">
      <ul className="flex gap-8 items-center">
        {navs.map(({ name, path }) => (
          <NavLink key={name} name={name} path={path} />
        ))}
      </ul>

      {/* الجزء الخاص باليوزر (Profile & Logout) */}
      {session?.user && (
        <div className="flex items-center gap-6 pl-6 border-l border-slate-800">
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-white leading-none">
                {session.user.name}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {session.user.email}
              </p>
            </div>
            
            <div className="relative h-10 w-10 rounded-full ring-2 ring-blue-500/20 p-0.5 shadow-lg shadow-blue-500/10">
              <Image
                src={session.user.image || "/default-user.png"}
                fill
                alt="User Profile"
                className="rounded-full object-cover"
              />
            </div>
          </div>

          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          >
            <button className="px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-red-500/10 border border-slate-800 hover:border-red-500/50 rounded-lg transition-all duration-200">
              Logout
            </button>
          </form>
        </div>
      )}
    </nav>
  );
}