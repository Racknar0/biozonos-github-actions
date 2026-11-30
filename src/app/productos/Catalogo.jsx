'use client';

import { useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import products from './catalogo.json';
import styles from './productos.module.css';
import { whatsappText } from '../components/site/contact';

const categories = [
    ['todos', 'Todos los productos'], ['ozonos', 'Ozonos'], ['filtros', 'Filtros'], ['carcasas', 'Carcasas'],
    ['ultrafiltracion', 'Ultrafiltración'], ['uv', 'Luz ultravioleta'], ['industrial', 'Industrial'],
    ['grifos', 'Grifos'], ['racores', 'Racorería'], ['accesorios', 'Accesorios'],
    ['purificador-de-agua', 'Purificadores de agua'],
];
const normalize = value => value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const PAGE_SIZE = 24;

export default function Catalogo() {
    const [category, setCategory] = useState('todos');
    const [query, setQuery] = useState('');
    const [visible, setVisible] = useState(PAGE_SIZE);
    const [selected, setSelected] = useState(null);
    const detailDialog = useRef(null);
    const openDetails = product => { setSelected(product); detailDialog.current.showModal(); };
    const filtered = useMemo(() => products.filter(product =>
        (category === 'todos' || product.categories.includes(category)) &&
        normalize(product.name).includes(normalize(query.trim()))
    ), [category, query]);
    const choose = value => { setCategory(value); setVisible(PAGE_SIZE); };
    return <>
        <section className={styles.hero}>
            <div className={styles.heroInner}>
                <span className={styles.eyebrow}>BIOZONOS · AGUA PARA TU VIDA</span>
                <h1>Encuentra el filtro <em>ideal para ti.</em></h1>
                <p>Explora nuestras soluciones de filtración, repuestos y accesorios para tu hogar o empresa.</p>
                <a href="#catalogo-productos" className={styles.heroLink}>Explorar productos</a>
            </div>
        </section>
        <section id="catalogo-productos" className={styles.catalog}>
            <div className={styles.heading}><div><span className={styles.eyebrow}>NUESTRO CATÁLOGO</span><h2>Productos para agua más limpia</h2></div><p>Encuentra lo que necesitas y cotiza directamente con nuestro equipo.</p></div>
            <div className={styles.layout}>
                <aside className={styles.sidebar} aria-label="Filtrar productos">
                    <label htmlFor="catalog-search">Buscar productos</label>
                    <input id="catalog-search" type="search" placeholder="Ej. filtro de carbón" value={query} onChange={e => { setQuery(e.target.value); setVisible(PAGE_SIZE); }} />
                    <h3>Categorías</h3>
                    <div className={styles.categories}>{categories.map(([id, label]) => <button key={id} type="button" onClick={() => choose(id)} className={category === id ? styles.active : ''} aria-pressed={category === id}>{label}<span>{id === 'todos' ? products.length : products.filter(p => p.categories.includes(id)).length}</span></button>)}</div>
                </aside>
                <div className={styles.results}>
                    <div className={styles.resultsBar}><h3>{categories.find(c => c[0] === category)?.[1]}</h3><span aria-live="polite">{filtered.length} {filtered.length === 1 ? 'producto' : 'productos'}</span></div>
                    {filtered.length ? <><div className={styles.grid}>{(category === 'todos' ? filtered.slice(0, visible) : filtered).map(product => <article className={styles.card} key={product.name}>
                        <div className={styles.image}>{product.image ? <Image src={product.image} alt={product.name} width={650} height={650} loading="lazy" /> : <span className={styles.noImage}>Imagen no disponible</span>}</div>
                        <div className={styles.cardBody}><span>{categories.find(c => product.categories.includes(c[0]))?.[1] || 'Productos'}</span><h4>{product.name}</h4><div className={styles.cardActions}><button type="button" onClick={() => openDetails(product)}>Ver detalles</button><a href={whatsappText(`Hola, quiero cotizar ${product.name}. ¿Me pueden dar más información?`)} target="_blank" rel="noopener noreferrer">Cotizar</a></div></div>
                    </article>)}</div>{category === 'todos' && visible < filtered.length && <button className={styles.more} type="button" onClick={() => setVisible(n => n + PAGE_SIZE)}>Cargar más productos</button>}</> : <div className={styles.empty}><h3>No encontramos productos</h3><p>Prueba con otra búsqueda o categoría.</p><button type="button" onClick={() => { setQuery(''); choose('todos'); }}>Ver todos los productos</button></div>}
                </div>
            </div>
        </section>
        <dialog ref={detailDialog} className={styles.dialog} aria-labelledby="product-detail-title" onClose={() => setSelected(null)}>
            {selected && <div className={styles.detail}>
                <button type="button" className={styles.close} onClick={() => detailDialog.current.close()} aria-label="Cerrar detalles">×</button>
                <div className={styles.detailImage}>{selected.image ? <Image src={selected.image} alt={selected.name} width={650} height={650} /> : <span className={styles.noImage}>Imagen no disponible</span>}</div>
                <div className={styles.detailContent}>
                    <span className={styles.eyebrow}>{categories.find(c => selected.categories.includes(c[0]))?.[1] || 'Productos'}</span>
                    <h2 id="product-detail-title">{selected.name}</h2>
                    {selected.description && <p>{selected.description}</p>}
                    <h3>Características</h3>
                    {selected.specs?.length ? <ul>{selected.specs.map(spec => <li key={spec}>{spec}</li>)}</ul> : <p>Consulta con nuestro equipo las características, disponibilidad y compatibilidad de este producto.</p>}
                    <a className={styles.detailQuote} href={whatsappText(`Hola, quiero cotizar ${selected.name}. ¿Me pueden dar más información?`)} target="_blank" rel="noopener noreferrer">Cotizar por WhatsApp</a>
                </div>
            </div>}
        </dialog>
    </>;
}






