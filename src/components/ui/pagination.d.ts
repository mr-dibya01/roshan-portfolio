import * as React from "react";

interface PaginationProps extends React.ComponentProps<"nav"> {}
interface PaginationContentProps extends React.ComponentProps<"ul"> {}
interface PaginationItemProps extends React.ComponentProps<"li"> {}
interface PaginationLinkProps extends React.ComponentProps<"a"> {
  isActive?: boolean;
  size?: "default" | "sm" | "lg" | "icon";
}
interface PaginationPreviousProps extends React.ComponentProps<"a"> {}
interface PaginationNextProps extends React.ComponentProps<"a"> {}
interface PaginationEllipsisProps extends React.ComponentProps<"span"> {}

export const Pagination: React.FC<PaginationProps>;
export const PaginationContent: React.ForwardRefExoticComponent<PaginationContentProps & React.RefAttributes<HTMLUListElement>>;
export const PaginationItem: React.ForwardRefExoticComponent<PaginationItemProps & React.RefAttributes<HTMLLIElement>>;
export const PaginationLink: React.FC<PaginationLinkProps>;
export const PaginationPrevious: React.FC<PaginationPreviousProps>;
export const PaginationNext: React.FC<PaginationNextProps>;
export const PaginationEllipsis: React.FC<PaginationEllipsisProps>;
