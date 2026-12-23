import { useMemo, useState, type FormEvent } from "react";
import { customFetch } from "@workspace/api-client-react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowRight,
  Gift,
  Mail,
  MapPin,
  Palette,
  Phone,
  Printer,
  Search,
  Package,
  Scissors,
  Sparkles,
} from "lucide-react";
import { Link } from "wouter";
import { useCurrency, formatCurrency } from "@/contexts/currency-context";
import "./home.css";

interface CatalogProduct {
  id: number;
  name: string;
  description?: string | null;
  salePrice: number;
  promotionalPrice?: number | null;
  inStock: boolean;
  categoryId?: number | null;
  categoryName?: string | null;
  imageUrl?: string | null;
}

interface CatalogCategory {
  id: number;
  name: string;
}

interface PublicCatalog {
  products: CatalogProduct[];
  categories: CatalogCategory[];
}

const services = [
  {
    icon: Printer,
    number: "01",
    title: "Impresiones",
    description: "Impresiones cuidadas para tus ideas, proyectos y ocasiones especiales.",
    color: "mint",
  },
  {
    icon: Palette,
    number: "02",
    title: "Diseño gráfico",
    description: "Diseños personalizados que hacen que tu marca y tus momentos destaquen.",
    color: "peach",
  },
  {
    icon: Gift,
    number: "03",
    title: "Invitaciones y detalles",
    description: "Detalles bonitos para celebrar cumpleaños, eventos y días inolvidables.",
    color: "lavender",
  },
  {
    icon: Scissors,
    number: "04",
    title: "Papelería creativa",
    description: "Papelería y piezas gráficas hechas con dedicación y mucho cariño.",
    color: "yellow",
  },
];

const logoUrl = `${import.meta.env.BASE_URL}images/mimitos-logo.jpg`;

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const { currencySymbol } = useCurrency();
  const {
    data: catalog,
    isLoading: isCatalogLoading,
    isError: hasCatalogError,
    refetch: refetchCatalog,
  } = useQuery({
    queryKey: ["publicProductCatalog"],
    queryFn: () => customFetch<PublicCatalog>("/api/products/catalog"),
    refetchInterval: 30_000,
  });
  const visibleProducts = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();
    return (catalog?.products ?? []).filter((product) => {
      const matchesCategory = activeCategory === null || product.categoryId === activeCategory;
      const matchesSearch = !term || [
        product.name,
        product.description,
        product.categoryName,
      ].some((value) => value?.toLocaleLowerCase().includes(term));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, catalog?.products, search]);
  const displayedProducts = showAllProducts || search.trim() || activeCategory !== null
    ? visibleProducts
    : visibleProducts.slice(0, 8);

  const handleProductSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="mimitos-home">
      <header className="home-header">
        <a className="home-brand" href="#inicio" aria-label="Mimitos Artes Gráficas, inicio">
          <img src={logoUrl} alt="Logo de Mimitos Artes Gráficas" />
          <span>
            <strong>MIMITOS</strong>
            <small>ARTES GRÁFICAS</small>
          </span>
        </a>
        <nav className="home-nav" aria-label="Navegación principal">
          <a href="#productos">Productos</a>
          <a href="#servicios">Servicios</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <Link className="home-login" href="/login">
          Iniciar sesión <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </header>

      <section className="home-hero" id="inicio">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <Sparkles size={15} aria-hidden="true" />
            CREATIVIDAD HECHA CON CARIÑO
          </div>
          <h1>
            Tus ideas,
            <br />
            llenas de <span>color.</span>
          </h1>
          <p>
            Creamos detalles gráficos únicos para regalar, celebrar y hacer que cada idea
            se convierta en algo especial.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#productos">
              Explora nuestros productos <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="button-text" href="#contacto">
              Hablemos de tu idea
            </a>
          </div>
          <div className="hero-note">
            <span className="note-sparkle">✳</span>
            Cada detalle cuenta. El tuyo también.
          </div>
        </div>

        <div className="hero-art" aria-label="Inspiración creativa de Mimitos">
          <div className="art-sunburst" />
          <div className="art-sticker sticker-one">hecho<br />con amor</div>
          <div className="art-sticker sticker-two">¡celebra!</div>
          <div className="art-card art-card-back">
            <div className="card-confetti">✳　✿　✳</div>
            <span>un detalle</span>
            <strong>para ti</strong>
            <div className="card-ribbon" />
          </div>
          <div className="art-card art-card-front">
            <img src={logoUrl} alt="" />
            <span>IMAGINAMOS · DISEÑAMOS · CREAMOS</span>
          </div>
          <div className="art-pencil"><span /></div>
          <div className="art-caption">
            <Sparkles size={16} aria-hidden="true" />
            Pequeños detalles, grandes sonrisas
          </div>
        </div>
        <a href="#productos" className="scroll-cue" aria-label="Desliza para ver nuestros productos">
          <ArrowDown size={17} aria-hidden="true" />
        </a>
      </section>

      <section className="home-products" id="productos">
        <div className="products-heading">
          <div>
            <span className="section-kicker">HECHOS PARA COMPARTIR</span>
            <h2>Ideas bonitas, listas para ti</h2>
            <p>Encuentra ese detalle especial entre nuestros productos.</p>
          </div>
          <form className="product-search" role="search" onSubmit={handleProductSearch}>
            <label className="sr-only" htmlFor="home-product-search">Buscar productos o categorías</label>
            <Search size={19} aria-hidden="true" />
            <input
              id="home-product-search"
              type="search"
              placeholder="Buscar productos o categorías"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button type="submit">Buscar</button>
          </form>
        </div>

        <div className="product-categories" aria-label="Filtrar por categoría">
          <button
            type="button"
            className={activeCategory === null ? "active" : ""}
            aria-pressed={activeCategory === null}
            onClick={() => setActiveCategory(null)}
          >
            Todo
          </button>
          {(catalog?.categories ?? []).map((category) => (
            <button
              type="button"
              className={activeCategory === category.id ? "active" : ""}
              aria-pressed={activeCategory === category.id}
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        {isCatalogLoading ? (
          <p className="catalog-message" role="status">Cargando nuestros productos…</p>
        ) : hasCatalogError ? (
          <div className="catalog-message" role="alert">
            <p>No pudimos cargar el catálogo en este momento.</p>
            <button type="button" onClick={() => void refetchCatalog()}>Intentar de nuevo</button>
          </div>
        ) : displayedProducts.length > 0 ? (
          <>
            <div className="product-grid">
              {displayedProducts.map((product) => {
                const hasPromotion = product.promotionalPrice != null
                  && product.promotionalPrice < product.salePrice;
                const price = hasPromotion
                  ? product.promotionalPrice ?? product.salePrice
                  : product.salePrice;
                return (
                  <article className="catalog-product-card" key={product.id}>
                    <div className="catalog-product-image">
                      {product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.name} loading="lazy" />
                      ) : (
                        <Package size={42} strokeWidth={1.3} aria-hidden="true" />
                      )}
                      {hasPromotion && <span className="product-promo-badge">Oferta</span>}
                      <span className={`product-stock-badge ${product.inStock ? "available" : "unavailable"}`}>
                        {product.inStock ? "Disponible" : "Agotado"}
                      </span>
                    </div>
                    <div className="catalog-product-info">
                      {product.categoryName && <span className="product-category">{product.categoryName}</span>}
                      <h3>{product.name}</h3>
                      {product.description && <p>{product.description}</p>}
                      <div className="product-card-bottom">
                        <div className="product-price">
                          {hasPromotion && <del>{formatCurrency(product.salePrice, currencySymbol)}</del>}
                          <strong>{formatCurrency(price, currencySymbol)}</strong>
                        </div>
                        <a href="#contacto" aria-label={`Consultar por ${product.name}`}>
                          Consultar <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            {!search.trim() && activeCategory === null && visibleProducts.length > 8 && (
              <button
                className="catalog-show-more"
                type="button"
                onClick={() => setShowAllProducts((show) => !show)}
              >
                {showAllProducts ? "Mostrar menos" : "Ver todos los productos"}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
          </>
        ) : (
          <p className="catalog-message">
            {catalog?.products.length
              ? "No encontramos productos que coincidan con tu búsqueda."
              : "Pronto encontrarás aquí nuestros productos."}
          </p>
        )}
      </section>

      <section className="home-services" id="servicios">
        <div className="section-heading">
          <span className="section-kicker">LO QUE HACEMOS</span>
          <h2>Un mundo de ideas bonitas</h2>
          <p>Un toque creativo para eso que quieres compartir con el mundo.</p>
        </div>
        <div className="service-grid">
          {services.map(({ icon: Icon, number, title, description, color }) => (
            <article className="service-card" key={number}>
              <div className={`service-icon ${color}`}>
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <span className="service-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <a href="#contacto" aria-label={`Consultar por ${title}`}>
                Cuéntanos tu idea <ArrowRight size={15} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="home-about" id="nosotros">
        <div className="about-mark">
          <div className="about-circle">
            <img src={logoUrl} alt="Mimitos Artes Gráficas" />
          </div>
          <span className="about-doodle">✳</span>
        </div>
        <div className="about-copy">
          <span className="section-kicker">UN MIMITO EN CADA CREACIÓN</span>
          <h2>Hecho con cariño, pensado para ti.</h2>
          <p>
            En Mimitos Artes Gráficas creemos que las ideas más lindas merecen
            convertirse en algo que puedas tocar, regalar y recordar. Ponemos
            creatividad y dedicación en cada trabajo.
          </p>
          <a className="button-primary" href="#contacto">
            Hagamos algo bonito <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="home-contact" id="contacto">
        <div className="contact-heading">
          <span className="section-kicker">ESTAMOS PARA AYUDARTE</span>
          <h2>¿Qué tienes en mente?</h2>
          <p>Escríbenos o visítanos. ¡Nos encantará conocer tu idea!</p>
        </div>
        <div className="contact-details">
          <a href="tel:65488226">
            <span><Phone size={19} aria-hidden="true" /></span>
            <small>LLÁMANOS</small>
            <strong>65488226</strong>
          </a>
          <a href="mailto:mimitosartesgraficas@gmail.com">
            <span><Mail size={19} aria-hidden="true" /></span>
            <small>ESCRÍBENOS</small>
            <strong>mimitosartesgraficas@gmail.com</strong>
          </a>
          <div>
            <span><MapPin size={19} aria-hidden="true" /></span>
            <small>VISÍTANOS</small>
            <strong>Almirante Graun N° 161</strong>
          </div>
        </div>
        <a className="contact-login" href="tel:65488226">
          <Phone size={16} aria-hidden="true" /> Contactar ahora
        </a>
      </section>

      <footer className="home-footer">
        <a className="footer-brand" href="#inicio">
          <img src={logoUrl} alt="" />
          <span>MIMITOS ARTES GRÁFICAS</span>
        </a>
        <span>Creando con cariño, para momentos especiales. <span aria-hidden="true">♥</span></span>
        <Link href="/login" className="footer-login">Acceso al sistema</Link>
      </footer>
    </main>
  );
}
