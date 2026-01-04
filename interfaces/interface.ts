export interface AppCardProps {
  name: string;
  description?: string;
  href?: string;
  imgSrc?: string;
}

export interface NavProps {
  title: string;
  description?: string;
  href: string;
  position?: "left" | "center" | "right";
}
