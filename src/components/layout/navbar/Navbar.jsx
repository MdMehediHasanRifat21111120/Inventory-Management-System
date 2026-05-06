import { navItems } from "@/lib/data";
import Link from "next/link";

export function Navbar() {
  return (
    <nav className="h-10 bg-teal-300">
      <div className="flex gap-12 justify-around items-center h-full">
        <div>
          <h1>Inventory</h1>
        </div>
        <div>
          <ul className="flex gap-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link href={item.link}>
                  <span>{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex gap-8">
          <Link href="/signin">
            <p>Sign In</p>
          </Link>
          <Link href='/signup'>
            <p>Sign Up</p>
          </Link>
          {/* <Link>Sign Out</Link> */}
        </div>
      </div>
    </nav>
  );
}
