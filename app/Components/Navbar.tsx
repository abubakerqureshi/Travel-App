import { NAV_LINKS } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import Button from "../Button";

const Navbar = () => {
  return (
    // We are using hardcoded inline styles to override Next.js global layout locks completely
    <header 
      style={{ 
        width: '100%', 
        position: 'relative', 
        paddingTop: '20px', 
        paddingLeft: '40px', 
        paddingRight: '40px',
        display: 'block'
      }}
    >
      <nav className="max-container flex items-center justify-between relative z-30 w-full">
        <Link href="/">
          <Image 
            src="/hilink-logo.svg" 
            alt="logo" 
            width={74} 
            height={29} 
            style={{ height: 'auto' }}
          />
        </Link>

        <ul className="hidden h-full gap-12 lg:flex items-center">
          {NAV_LINKS.map((link) => (
            <Link
              href={link.href}
              key={link.key}
              className="regular-16 text-gray-50 cursor-pointer pb-1.5 transition-all hover:font-bold whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </ul>

        <div className="hidden lg:flex items-center justify-center rounded-full border">
          <Button
            type="button"
            title="Login"
            icon="/user.svg"
            variant="btn_dark_green"
          />
        </div>

        <Image
          src="menu.svg"
          alt="menu"
          width={32}
          height={32}
          className="inline-block cursor-pointer lg:hidden"
        />
      </nav>
    </header>
  );
};

export default Navbar;