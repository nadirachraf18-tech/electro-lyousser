"use client";
import { useEffect, useMemo, useState } from "react";
import { CATALOG_SPRITE } from "./catalog-sprite";

type Category = "Tout voir" | "Audio" | "Chargeurs & Câbles" | "Montres connectées" | "Photo & Vidéo" | "Réseaux & Wi-Fi" | "Auto & Moto";
const categories: Category[] = ["Tout voir", "Audio", "Chargeurs & Câbles", "Montres connectées", "Photo & Vidéo", "Réseaux & Wi-Fi", "Auto & Moto"];
const products = [
  { name: "Casque JBL ZB530", brand: "JBL", detail: "Casque sans fil · Bluetooth", category: "Audio", image: 0, tag: "BEST-SELLER" },
  { name: "Enceinte Sing-e ZQS8188", brand: "SING-E", detail: "8 pouces · 3000 mAh · Micro inclus", category: "Audio", image: 1, tag: "POPULAIRE" },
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
const wa = "https://wa.me/212694600357?text=Salam%20ELECTRO%20LYOUSSER%2C%20bghit%20n3ref%20disponibilit%C3%A9%20dyal%20les%20produits.";\nconst heroSlides = [\n  { kicker: "AUDIO & SOUND", title: "Vivez le son.", accent: "Sans limites.", desc: "Casques, écouteurs et enceintes pour profiter de chaque moment.", image: 0, tag: "AUDIO" },\n  { kicker: "CHARGE & POWER", title: "Toujours chargé.", accent: "Toujours prêt.", desc: "Chargeurs rapides, câbles et accessoires essentiels pour vos appareils.", image: 4, tag: "POWER" },\n  { kicker: "SMART ACCESSORIES", title: "Le détail qui", accent: "change tout.", desc: "Montres connectées et accessoires malins pour votre quotidien.", image: 6, tag: "SMART" },\n  { kicker: "PHOTO & CONNECTIVITÉ", title: "Créez. Connectez.", accent: "Explorez.", desc: "Découvrez les accessoires photo, vidéo et connectivité.", image: 7, tag: "TECH" },\n];
export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("Tout voir");
  const [search, setSearch] = useState("");\n  const [slideIndex, setSlideIndex] = useState(0);\n  useEffect(() => { const timer = window.setInterval(() => setSlideIndex(i => (i + 1) % heroSlides.length), 4500); return () => window.clearInterval(timer); }, []);\n  const slide = heroSlides[slideIndex];
  const visibleProducts = useMemo(() => products.filter(p => (activeCategory === "Tout voir" || p.category === activeCategory) && (p.name + " " + p.brand + " " + p.detail).toLowerCase().includes(search.toLowerCase())), [activeCategory, search]);
  const categoryCounts = categories.slice(1).map(c => ({ name: c, count: products.filter(p => p.category === c).length }));
  return <main>
    <div className="announcement">LIVRAISON PARTOUT AU MAROC <span>✦</span> CONTACT & COMMANDES SUR WHATSAPP : 06 94 60 03 57</div>
    <header className="site-header">
      <div className="header-main wrap">
        <a className="brand" href="#"><span className="brand-mark">E<span>✦</span></span><span>ELECTRO <b>LYOUSSER</b><small>TECHNOLOGY & MORE</small></span></a>
        <label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un produit, une marque..." /></label>
        <a className="account-link" href={wa} target="_blank" rel="noreferrer"><span>◉</span><small>Besoin d'aide ?<b>Contactez-nous</b></small></a>
        <a className="cart-link" href={wa} target="_blank" rel="noreferrer"><span>▢</span><small>Commander<b>WhatsApp ↗</b></small></a>
      </div>
      <nav className="category-nav"><div className="wrap category-nav-inner"><a className="nav-hot" href="#catalogue">✦ Offres du moment</a>{categories.slice(1).map(c => <button key={c} onClick={() => {setActiveCategory(c); document.getElementById("catalogue")?.scrollIntoView({behavior:"smooth"});}}>{c}</button>)}<a href="#footer">Support</a></div></nav>
    </header>
    <section className="hero-orai wrap" aria-label="Présentation des accessoires">
      <div className="hero-orai-copy" key={slideIndex}><span className="hero-kicker">{slide.kicker} · ELECTRO LYOUSSER</span><h1>{slide.title}<br/><em>{slide.accent}</em></h1><p>{slide.desc}</p><a className="hero-button" href="#catalogue">DÉCOUVRIR LE CATALOGUE <b>↗</b></a><div className="hero-pagination"><b>0{slideIndex + 1}</b><span/> 0{heroSlides.length}</div><div className="hero-dots">{heroSlides.map((s,i)=><button key={s.tag} aria-label={"Afficher slide "+(i+1)} className={i===slideIndex?"current":""} onClick={()=>setSlideIndex(i)}/>)}</div></div>
      <div className="hero-orai-visual" key={"visual-"+slideIndex}><div className="hero-red-disc"/><div className="hero-accessory-photo" role="img" aria-label={slide.kicker} style={{backgroundImage:`url(${CATALOG_SPRITE})`,backgroundPosition:`${(slide.image%5)*25}% ${Math.floor(slide.image/5)*100}%`}}/><div className="hero-caption">{slide.tag}<br/>COLLECTION</div><div className="hero-stamp">ELECTRO<br/>LYOUSSER</div><button className="hero-arrow prev" aria-label="Slide précédent" onClick={()=>setSlideIndex(i=>(i+heroSlides.length-1)%heroSlides.length)}>‹</button><button className="hero-arrow next" aria-label="Slide suivant" onClick={()=>setSlideIndex(i=>(i+1)%heroSlides.length)}>›</button></div>
    </section>
    <section className="category-showcase wrap"><div className="mini-heading"><span>PARCOURIR</span><h2>Nos catégories</h2></div><div className="category-tiles">{categoryCounts.map((c,i)=><button key={c.name} onClick={()=>{setActiveCategory(c.name as Category);document.getElementById("catalogue")?.scrollIntoView({behavior:"smooth"});}}><span className={"category-icon ci-"+i}>{["♫","ϟ","◷","▣","⌁","⌖"][i]}</span><b>{c.name}</b><small>{c.count} articles</small><i>↗</i></button>)}</div></section>
    <section className="deal-strip"><div className="wrap deal-inner"><div><span>À DÉCOUVRIR</span><h2>Les essentiels <em>tech.</em></h2><p>Des accessoires sélectionnés pour vous accompagner partout.</p></div><a href="#catalogue">VOIR LA SÉLECTION ↗</a></div></section>
    <section className="catalogue wrap" id="catalogue">
      <div className="catalogue-title"><div><span className="section-kicker">LE CHOIX ELECTRO LYOUSSER</span><h2>Meilleures ventes <em>& nouveautés</em></h2><p>Découvrez les produits de notre sélection.</p></div><div className="catalogue-tabs"><button className={activeCategory==="Tout voir"?"selected":""} onClick={()=>setActiveCategory("Tout voir")}>Tout voir</button><button onClick={()=>setActiveCategory("Audio")}>Audio</button><button onClick={()=>setActiveCategory("Chargeurs & Câbles")}>Chargeurs</button></div></div>
      <div className="filters">{categories.map(c=><button key={c} className={activeCategory===c?"active":""} onClick={()=>setActiveCategory(c)}>{c}</button>)}<span>{visibleProducts.length} PRODUITS</span></div>
      <div className="products">{visibleProducts.map((p)=><article className="product" key={p.name}><div className="product-visual"><span className="product-tag">{p.tag}</span><div className="product-photo" role="img" aria-label={p.name} style={{backgroundImage:`url(${CATALOG_SPRITE})`,backgroundPosition:`${(p.image%5)*25}% ${Math.floor(p.image/5)*100}%`}}/><span className="visual-index">{p.category}</span></div><div className="product-info"><div className="product-brand">{p.brand}</div><h3>{p.name}</h3><p>{p.detail}</p><div className="product-bottom"><b>Prix sur demande</b><a href={wa} target="_blank" rel="noreferrer" aria-label={"Commander "+p.name}>↗</a></div></div></article>)}</div>
      {visibleProducts.length===0&&<p className="empty-state">Aucun produit trouvé. Essayez un autre mot-clé.</p>}<p className="disclaimer">Prix et disponibilité à confirmer auprès de notre équipe avant commande.</p>
    </section>
    <section className="service-benefits"><div className="wrap benefits-grid"><div><b>01</b><span>CONTACT FACILE<small>Assistance sur WhatsApp</small></span></div><div><b>02</b><span>SÉLECTION QUALITÉ<small>Des produits choisis avec soin</small></span></div><div><b>03</b><span>PARTOUT AU MAROC<small>Contactez-nous pour la livraison</small></span></div><div><b>04</b><span>À VOTRE ÉCOUTE<small>Conseils avant votre achat</small></span></div></div></section>
    <section className="contact-banner wrap"><div><span>UNE QUESTION ? UN PRODUIT EN TÊTE ?</span><h2>On est là pour<br/><em>vous conseiller.</em></h2><p>Contactez ELECTRO LYOUSSER directement sur WhatsApp.</p><a href={wa} target="_blank" rel="noreferrer">PARLER À NOTRE ÉQUIPE ↗</a></div><div className="banner-monogram">E<span>✦</span></div></section>
    <footer id="footer"><div className="wrap footer-main"><a className="brand" href="#"><span className="brand-mark">E<span>✦</span></span><span>ELECTRO <b>LYOUSSER</b><small>TECHNOLOGY & MORE</small></span></a><div><b>CATÉGORIES</b><a href="#catalogue">Audio</a><a href="#catalogue">Chargeurs & Câbles</a><a href="#catalogue">Montres connectées</a></div><div><b>ASSISTANCE</b><a href={wa}>Contact WhatsApp</a><a href="#catalogue">Catalogue produits</a><a href="#catalogue">Disponibilité</a></div><div><b>CONTACT</b><a href={wa}>06 94 60 03 57</a><span>Maroc</span></div></div><div className="wrap footer-bottom">© 2026 ELECTRO LYOUSSER. Tous droits réservés.<span>TECHNOLOGY & MORE.</span></div></footer>
  </main>;
}
