import React from "react";

export const Sidebar = ({ children }) => {
  return (
    <aside className="w-[250px] h-screen border-r-2 border-[#242424] pt-1">
      {children}
    </aside>
  );
};

export default Sidebar;
