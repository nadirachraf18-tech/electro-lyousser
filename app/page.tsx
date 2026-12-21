"use client";
import { useMemo, useState } from "react";
import { CATALOG_SPRITE } from "./catalog-sprite";

type Category = "Tout voir" | "Audio" | "Chargeurs & Câbles" | "Montres connectées" | "Photo & Vidéo" | "Réseaux & Wi-Fi" | "Auto & Moto";

const categories: Category[] = ["Tout voir", "Audio", "Chargeurs & Câbles", "Montres connectées", "Photo & Vidéo", "Réseaux & Wi-Fi", "Auto & Moto"];

const products = [
  { name: "Casque JBL ZB530", brand: "JBL", detail: "Casque sans fil · Bluetooth", category: "Audio", image: 0, tag: "AUDIO" },
  { name: "Enceinte Sing-e ZQS8188", brand: "SING-E", detail: "8 pouces · 3000 mAh · Micro inclus", category: "Audio", image: 1, tag: "KARAOKÉ" },
  { name: "JBL Pure Bass A18", brand: "JBL", detail: "Casque over-ear · Plusieurs coloris", category: "Audio", image: 2, tag: "COULEURS" },
  { name: "Sony Wireless Stereo", brand: "SONY", detail: "Casque stéréo sans fil · Pliable", category: "Audio", image: 3, tag: "SANS FIL" },
  { name: "Anker Zolo 20W", brand: "ANKER", detail: "Chargeur USB-C · PD 3.0", category: "Chargeurs & Câbles", image: 4, tag: "20W" },
  { name: "Câble Velano 60W", brand: "VELANO", detail: "USB-C vers Lightning · 2 m · Angle 90°", category: "Chargeurs & Câbles", image: 5, tag: "60W" },
  { name: "Motive 9 Max AMOLED", brand: "RIVERSONG", detail: "Montre connectée · Bracelet supplémentaire", category: "Montres connectées", image: 6, tag: "AMOLED" },
  { name: "Kit vidéo AY-49", brand: "ACCESSOIRES PHOTO", detail: "Kit de création vidéo pour smartphone", category: "Photo & Vidéo", image: 7, tag: "CRÉATEUR" },
  { name: "Routeur TP-Link TL-WR844N", brand: "TP-LINK", detail: "Wi-Fi multi-mode · 300 Mbps", category: "Réseaux & Wi-Fi", image: 7, tag: "WI-FI" },
  { name: "Support téléphone moto DN-15", brand: "DINEX", detail: "Support universel pour moto", category: "Auto & Moto", image: 8, tag: "MOTO" },
  { name: "Support voiture DN-32", brand: "DINEX", detail: "Fixation ventouse · Rotation 360°", category: "Auto & Moto", image: 9, tag: "AUTO" },
];

const wa = "https://wa.me/212694600357?text=Salam%20ELECTRO%20LYOUSSER%2C%20bghit%20n3ref%20disponibilit%C3%A9%20dyal%20les%20produits.";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("Tout voir");
  const visibleProducts = useMemo(
    () => activeCategory === "Tout voir" ? products : products.filter((product) => product.category === activeCategory),
    [activeCategory]
  );

  return <main>
    <div className="topline">LIVRAISON PARTOUT AU MAROC <span>•</span> SERVICE CLIENT SUR WHATSAPP</div>
    <header className="nav wrap">
      <a className="brand" href="#"><span className="brand-mark">E<span>✦</span></span><span>ELECTRO <b>LYOUSSER</b><small>TECHNOLOGY & MORE</small></span></a>
      <nav><a href="#catalogue">Catalogue</a><a href="#audio">Audio</a><a href="#accessoires">Accessoires</a><a href="#contact">Contact</a></nav>
      <a className="nav-cta" href={wa} target="_blank" rel="noreferrer">WhatsApp ↗</a>
    </header>
    <section className="hero wrap">
      <div className="hero-copy">
        <div className="eyebrow"><i/> ACCESSOIRES & TECHNOLOGIE</div>
        <h1>Votre univers tech.<br/><em>À portée de main.</em></h1>
        <p>Découvrez notre sélection d'audio, chargeurs, accessoires connectés et équipements pour votre quotidien. Commande simple sur WhatsApp, partout au Maroc.</p>
        <div className="hero-actions"><a className="btn-red" href="#catalogue">Explorer le catalogue <span>↗</span></a><a className="btn-line" href={wa} target="_blank" rel="noreferrer">Nous contacter</a></div>
        <div className="hero-proof"><span>✦</span> ELECTRO LYOUSSER · Votre destination tech au Maroc</div>
      </div>
      <div className="hero-art">
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        <div className="device device-back"><div className="camera c1"/><div className="camera c2"/><div className="camera c3"/></div>
        <div className="device device-front"><div className="screen-glow"/><div className="dynamic-island"/></div>
        <div className="art-label"><b>01 / 06</b><span>TECHNOLOGIE<br/>POUR TOUS LES JOURS</span></div>
        <div className="red-chip">NEW<br/>COLLECTION</div>
      </div>
    </section>
    <section className="trust wrap"><div><b>01</b><span>Large sélection<br/><small>Audio & accessoires</small></span></div><div><b>02</b><span>Commande facile<br/><small>Directement sur WhatsApp</small></span></div><div><b>03</b><span>Service au Maroc<br/><small>À votre écoute</small></span></div></section>
    <section className="catalogue wrap" id="catalogue">
      <div className="section-head"><div><div className="eyebrow"><i/> NOTRE SÉLECTION</div><h2>Choisissez votre <em>univers.</em></h2></div><a href={wa} target="_blank" rel="noreferrer" className="text-link">Vérifier la disponibilité ↗</a></div>
      <div className="filters" id="audio">
        {categories.map((category) => <button key={category} type="button" className={activeCategory === category ? "active" : ""} onClick={() => setActiveCategory(category)}>{category}</button>)}
        <span>{visibleProducts.length} PRODUITS</span>
      </div>
      <div className="products" id="accessoires">
        {visibleProducts.map((p) => <article className="product" key={p.name}>
          <div className="product-visual">
            <span className="product-tag">{p.tag}</span>
            <div className="product-photo" role="img" aria-label={p.name} style={{ backgroundImage: `url(${CATALOG_SPRITE})`, backgroundPosition: `${(p.image % 5) * 25}% ${Math.floor(p.image / 5) * 100}%` }}/>
            <span className="visual-index">{p.category}</span>
          </div>
          <div className="product-info"><div className="product-brand">{p.brand}</div><h3>{p.name}</h3><p>{p.detail}</p><div className="product-bottom"><b>Prix sur demande</b><a href={wa} target="_blank" rel="noreferrer" aria-label={"Commander " + p.name}>↗</a></div></div>
        </article>)}
      </div>
      <p className="disclaimer">Les photos présentent les articles reçus. Les prix et la disponibilité sont à confirmer sur WhatsApp avant commande.</p>
    </section>
    <section className="banner wrap"><div><div className="eyebrow"><i/> BESOIN D'UN CONSEIL ?</div><h2>Le bon produit.<br/><em>Le bon choix.</em></h2><p>Notre équipe vous accompagne pour trouver l'accessoire qui vous correspond.</p><a className="btn-white" href={wa} target="_blank" rel="noreferrer">Discuter sur WhatsApp ↗</a></div><div className="banner-symbol">E<span>✦</span></div></section>
    <footer id="contact"><div className="wrap footer-inner"><a className="brand" href="#"><span className="brand-mark">E<span>✦</span></span><span>ELECTRO <b>LYOUSSER</b><small>TECHNOLOGY & MORE</small></span></a><p>Apple · Samsung · Accessoires · Maroc</p><a href={wa} target="_blank" rel="noreferrer">WhatsApp : 06 94 60 03 57 ↗</a></div><div className="wrap copyright">© 2026 ELECTRO LYOUSSER. Tous droits réservés.<span>MADE FOR THE NEXT GENERATION.</span></div></footer>
  </main>;
}
