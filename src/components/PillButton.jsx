import React from "react";
import { Link } from "react-router-dom";
import { ArrowDownIcon, ArrowRightIcon } from "./Icons";

export function PillButton({
  to,
  href,
  onClick,
  children,
  variant = "white",
  direction = "right",
  isCardHovered = false,
  type = "button",
  className = "",
}) {
  const classes = [
    "forma-pill-btn",
    variant === "dark" ? "forma-pill-btn--dark" : "forma-pill-btn--white",
    direction === "down" ? "forma-pill-btn--down" : "",
    isCardHovered ? "is-card-hovered" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      <span className="forma-pill-circle">
        {direction === "down" ? <ArrowDownIcon /> : <ArrowRightIcon />}
      </span>
      <span>{children}</span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}

export function SwapButton({ to, children, onClick, className = "" }) {
  const content = (
    <span className="forma-swap-btn__viewport">
      <span className="forma-swap-btn__track">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  );

  if (to) {
    return (
      <Link to={to} className={`forma-swap-btn ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={`forma-swap-btn ${className}`}>
      {content}
    </button>
  );
}
