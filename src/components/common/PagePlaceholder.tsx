import React from "react";
import Wrapper from "./Wrapper";
import AuthGuard from "../AuthGuard";

type PagePlaceholderProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
};

/**
 * Minimal placeholder page to keep navigation targets alive while
 * the detailed implementation is wired up.
 */
const PagePlaceholder: React.FC<PagePlaceholderProps> = ({
  title,
  description,
  children,
}) => {
  return (
    <AuthGuard>
      <Wrapper>
        <div className="space-y-3">
          <h1 className="text-2xl font-semibold text-iconBlack">{title}</h1>
          {description && (
            <p className="text-sm text-gray-600 max-w-3xl">{description}</p>
          )}
          {children ?? (
            <p className="text-sm text-gray-500">
              Content will be available here once wired to the backend.
            </p>
          )}
        </div>
      </Wrapper>
    </AuthGuard>
  );
};

export default PagePlaceholder;
