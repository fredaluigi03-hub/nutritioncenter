import { useNavigate, useLocation } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

// Link a una sezione della Home: se già in Home, scrolla; da un'altra pagina, naviga e poi scrolla.
export function SectionLink({
  id,
  children,
  className,
  onClick,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const navigate = useNavigate();
  const location = useLocation();

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    onClick?.();
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${id}`);
    }
  }

  return (
    <a href={`/#${id}`} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
