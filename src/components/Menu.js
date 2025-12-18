import React from 'react';
import './Menu.css';

const Menu = () => {
  const menuCategories = [
    {
      name: "Entrées",
      items: [
        { name: "Salade Grecque", price: "$12.99", description: "Laitue croquante, poivrons, olives et feta" },
        { name: "Bruschetta", price: "$8.99", description: "Pain grillé à l'ail avec tomates fraîches" },
        { name: "Houmous", price: "$7.99", description: "Purée de pois chiches avec tahini et huile d'olive" }
      ]
    },
    {
      name: "Plats Principaux",
      items: [
        { name: "Moussaka", price: "$18.99", description: "Gâteau d'aubergines avec viande et béchamel" },
        { name: "Souvlaki", price: "$16.99", description: "Brochettes de porc marinées avec riz et salade" },
        { name: "Poisson Méditerranéen", price: "$22.99", description: "Poisson grillé avec herbes et citron" }
      ]
    },
    {
      name: "Desserts",
      items: [
        { name: "Dessert au Citron", price: "$6.99", description: "Recette traditionnelle de grand-mère" },
        { name: "Baklava", price: "$7.99", description: "Pâtisserie aux noix et miel" },
        { name: "Tiramisu", price: "$8.99", description: "Dessert italien classique" }
      ]
    }
  ];

  return (
    <section className="menu">
      <div className="menu-container">
        <h1 className="menu-title">Notre Menu</h1>
        <div className="menu-categories">
          {menuCategories.map((category) => (
            <div key={category.name} className="menu-category">
              <h2 className="category-title">{category.name}</h2>
              <div className="menu-items">
                {category.items.map((item) => (
                  <div key={`${category.name}-${item.name}`} className="menu-item">
                    <div className="item-info">
                      <h3 className="item-name">{item.name}</h3>
                      <p className="item-description">{item.description}</p>
                    </div>
                    <span className="item-price">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
