import { navItems } from "../content/db";

const leftItems = navItems.filter((link) => link.position == "left");
const centerItems = navItems.filter((link) => link.position == "center");
const rightItems = navItems.filter((link) => link.position == "right");

export default function Nav() {
  return (
    <nav className="w-full flex flex-wrap md:flex-nowrap justify-between items-center bg-transparent px-3 py-3 gap-3 text-xl">
      <div className="flex flex-wrap gap-2 md:gap-4">
        {leftItems.map((link) => (
          <a
            key={link.title}
            href={link.href}
            className=" bg-transparent text-white font-mono font-extralight hover:text-white hover:bg-linear-to-l 
            from-blue-950 to-blue-400 hover:font-extrabold  px-8 py-2 rounded-full transition-colors duration-400"
          >
            {link.title}
          </a>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 md:gap-4">
        {centerItems.map((link) => (
          <a
            key={link.title}
            href={link.href}
            className="bg-grey-700 text-white font-mono font-extralight hover:text-white hover:bg-linear-to-l 
            from-violet-400 to-blue-700 hover:font-extrabold  px-8 py-2 rounded-full transition-colors duration-400"
          >
            {link.title}
          </a>
        ))}
      </div>
      <div className="flex-row flex-wrap justify-center md:gap-4 ">
        {rightItems.map((link) => (
          <a
            key={link.title}
            href={link.href}
            className=" bg-transparent text-white font-mono font-extralight hover:text-white hover:bg-linear-to-l 
            from-blue-950 to-blue-400 hover:font-extrabold  px-8 py-2 rounded-full transition-colors duration-400"
          >
            {link.title}
          </a>
        ))}
      </div>
    </nav>
  );
}
