import { products } from '../../data/products';
import SectionHeader from '../ui/SectionHeader';
import GenerationLine from '../ui/GenerationLine';
import Reveal from '../ui/Reveal';
import ProductBlock from './ProductBlock';

export default function Products() {
    return (
        <section id="products" className="py-20 md:py-24 scroll-mt-20">
            <div className="shell">
                <SectionHeader
                    label="Products I've built"
                    title="Three AI products, taken from zero to shipped."
                    lead="Not client work — things I designed and built end to end, from the model layer to the marketing site."
                />
                <Reveal delay={60} className="mt-6">
                    <GenerationLine />
                </Reveal>

                <div className="mt-14 md:mt-20 space-y-20 md:space-y-24">
                    {products.map((product, i) => (
                        <ProductBlock key={product.slug} product={product} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
