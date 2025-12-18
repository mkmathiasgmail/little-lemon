import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about">
      <div className="about-container">
        <h1 className="about-title">À Propos de Little Lemon</h1>
        <div className="about-content">
          <div className="about-text">
            <h2>Notre Histoire</h2>
            <p>
              Little Lemon est un restaurant familial fondé en 2019 par deux frères passionnés 
              de cuisine méditerranéenne. Nés et élevés à Chicago, nous avons voulu partager 
              les recettes traditionnelles de notre grand-mère tout en y apportant une touche moderne.
            </p>
            <h2>Notre Philosophie</h2>
            <p>
              Nous croyons en l'utilisation d'ingrédients frais et locaux pour créer des plats 
              qui célèbrent les saveurs authentiques de la Méditerranée. Chaque plat est préparé 
              avec amour et respect des traditions familiales.
            </p>
            <h2>Notre Équipe</h2>
            <p>
              Notre équipe est composée de chefs passionnés et d'un personnel dévoué qui partagent 
              notre amour pour la bonne cuisine et l'accueil chaleureux. Nous nous efforçons de 
              créer une expérience mémorable pour chaque visiteur.
            </p>
          </div>
          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" 
              alt="Restaurant Little Lemon intérieur" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
