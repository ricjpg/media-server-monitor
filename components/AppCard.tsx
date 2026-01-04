import Image from "next/image";
import { appItems } from "../content/db";

export default function AppCard() {
  return (
    <div className="w-full grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 p-2">
      {appItems.map((item) => (
        <div
          className="h-60 max-h-full bg-gray-900 rounded-2xl m-2 hover:scale-105 transition-transform duration-300
          flex items-center"
          key={item.name}
        >
          <a
            className="text-4xl font-extrabold flex flex-row items-center p-4 gap-6"
            href={item.href}
            key={item.name}
          >
            <Image
              src={`/img/${item.imgSrc}`}
              alt={item.name}
              width={120}
              height={120}
              className="mb-2"
            />
            <div>
              {item.name}
              <p className="text-sm">{item.description}</p>
            </div>
          </a>
        </div>
      ))}
    </div>
  );
}
