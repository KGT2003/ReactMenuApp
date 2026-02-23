import React from "react";
import Menu from "./Menu";

function MenuApp({data}) {
    return (
        <div>
        {data?.map((menu) => (
            <Menu
            key={menu.menuName}
            menuName={menu.menuName}
            menuItems={menu.menuItems}
            />
        ))}
        </div>
        );
}
export default MenuApp;