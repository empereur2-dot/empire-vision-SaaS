import { useState } from "react";

export default function Home() {
  const whatsapp = "22667209407";

  const sendWA = (msg) =>
    `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;

  const products = [
    { name: "Pack Essentiel", price: 150000 },
    { name: "Pack Confort", price: 350000 },
    { name: "Pack Business", price: 750000 }
  ];

  const [cart, setCart] = useState([]);

  const add = (p) => setCart([...cart, p]);

  const total = cart.reduce((a, b) => a + b.price, 0);

  return (
    <div style={{ background: "black", color: "white", padding: 20, fontFamily: "Arial" }}>

      <h1>⚡ EMPIRE VISION SOLUTIONS</h1>
      <p>SaaS solaire – Boutique & devis WhatsApp</p>

      <hr />

      {/* BOUTIQUE */}
      <h2>🛒 Boutique solaire</h2>

      {products.map((p, i) => (
        <div key={i} style={{ marginBottom: 10 }}>
          <p>{p.name} - {p.price.toLocaleString()} FCFA</p>
          <button onClick={() => add(p)}>Ajouter au panier</button>
        </div>
      ))}

      <hr />

      {/* PANIER */}
      <h2>📦 Panier</h2>

      {cart.length === 0 && <p>Panier vide</p>}

      {cart.map((c, i) => (
        <p key={i}>✔ {c.name}</p>
      ))}

      <h3>Total : {total.toLocaleString()} FCFA</h3>

      <a
        href={sendWA("Commande totale: " + total + " FCFA")}
        target="_blank"
        style={{
          display: "inline-block",
          padding: "10px 15px",
          background: "green",
          color: "white",
          textDecoration: "none",
          borderRadius: 5
        }}
      >
        📲 Commander via WhatsApp
      </a>

      <hr />

      {/* CONTACT */}
      <h2>📞 Contact</h2>
      <p>WhatsApp direct disponible 24h/24</p>

    </div>
  );
}
