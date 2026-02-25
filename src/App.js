import MenuApp from "./components/MenuApp";
import "./App.css";

function App() {
  const menuData = [
    {
      menuName: "Dinner Menu",
      menuItems: [
        {
          itemId: 1,
          itemPrice: "12",
          itemName: "Lasagna",
          itemDescription:
            "Meat and cheese layered between house made pasta with bell peppers and onions",
        },
        {
          itemId: 2,
          itemPrice: "13",
          itemName: "Macaronni",
          itemDescription: "Mayo mixed with paprika",
        },
        {
          itemId: 3,
          itemPrice: "13",
          itemName: "Spaghetti",
          itemDescription: "Pasta with marinara sauce",
        },
      ],
    }, 
    {
      menuName: "Dessert Menu",
      menuItems: [
        {
          itemId: 5,
          itemPrice: "15",
          itemName: "Tiramisu",
          itemDescription:
            "Coffee-soaked ladyfingers layered with a whipped mixture of eggs, sugar, and mascarpone cheese, flavored with cocoa",
        },
        {
          itemId: 6,
          itemPrice: "16",
          itemName: "Chocolate Cake",
          itemDescription:
            "Flour, sugar, cocoa powder, baking powder, baking soda, salt, eggs, milk, vegetable oil, and vanilla extract",
        },
        {
          itemId: 7,
          itemPrice: "15",
          itemName: "Banana Bread",
          itemDescription:
            "Ripe bananas, flour, sugar, eggs, butter, baking soda, and salt",
        },
      ],
    },
  ];

  return <MenuApp data={menuData} />;
}

export default App;

