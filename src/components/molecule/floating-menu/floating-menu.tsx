import { useState } from "react";
import { Link } from "react-router-dom";
import { IoMenu } from "react-icons/io5";
import type { IconType } from "react-icons";

type FloatingMenuItem = {
    id: number;
    icon: IconType;
    label: string;
    link: string;
};

type FloatingMenuProps = {
    items: FloatingMenuItem[];
};

function FloatingMenu({ items }: FloatingMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col absolute items-end top-6 right-6 z-20">
      <button onClick={() => setIsOpen((prev) => !prev)} className="text-white">
        <IoMenu className="w-8 h-8" />
      </button>
      {isOpen && (
        <div className="flex flex-col gap-4 mt-4">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <Link
              onClick={() => setIsOpen(false)}
                key={item.id}
                to={item.link}
                className="flex items-center gap-3 text-white text-lg font-medium hover:text-red-400 transition"
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default FloatingMenu;
