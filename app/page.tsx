import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, products } from "@/lib/data";
import { AddToCart } from "@/components/add-to-cart";

export default function Home() {
  const globalFlagship = products.find(p => p.id === 'l5'); // Plant Stand

  const highlights = [
    products.find(p => p.id === 'k4'), // Dish Rack
    products.find(p => p.id === 'u1'), // Utility Cart
    products.find(p => p.id === 'b4'), // Hamper
    products.find(p => p.id === 't1'), // Terrace Stand
  ].filter(Boolean);

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section - The Brand Promise */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/hero-home.png"
            alt="Myhomepin Interior"
            fill
            className="object-cover"
            priority
          />
          {/* Soft light overlay to ensure dark text pops */}
          <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center space-y-8 animate-in fade-in duration-1000 slide-in-from-bottom-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/5 border border-slate-900/10 text-sm font-medium text-slate-800 mb-4 backdrop-blur-sm">
            <Star className="w-3 h-3 fill-slate-800" /> Rated #1 in Home Organization
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-slate-900 drop-shadow-sm">
            Elevate Your Everyday.
          </h1>
          <p className="text-xl md:text-2xl font-light text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Minimalist utilities designed for clarity, function, and peace of mind. Transform your house into a sanctuary.
          </p>
          <div className="pt-8 flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/shop">
              <Button size="lg" className="rounded-full px-12 h-14 text-lg shadow-xl hover:scale-105 transition-transform">
                Shop Collection
              </Button>
            </Link>
            <Link href="/design">
              <Button size="lg" variant="outline" className="rounded-full px-12 h-14 text-lg border-slate-300 text-slate-700 hover:bg-white/50 hover:text-slate-900 backdrop-blur-sm bg-white/30">
                Our Philosophy
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Global Flagship Spotlight */}
      {globalFlagship && (
        <section className="container mx-auto px-4 md:px-6">
          <div className="bg-muted/30 rounded-3xl p-8 md:p-12 lg:p-24 overflow-hidden relative">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 space-y-8">
                <div className="space-y-4">
                  <div className="text-primary font-medium tracking-wide uppercase text-sm">Global Flagship</div>
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-foreground">
                    {globalFlagship.name}
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    {globalFlagship.description}. Bringing nature indoors has never looked this elegant.
                  </p>
                  <div className="text-3xl font-semibold text-foreground">
                    ₹{globalFlagship.price.toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="flex gap-4">
                  <AddToCart product={{
                    productId: globalFlagship.id,
                    name: globalFlagship.name,
                    price: globalFlagship.price,
                    image: globalFlagship.image
                  }} />
                  <Link href={`/product/${globalFlagship.slug}`}>
                    <Button size="lg" variant="outline" className="rounded-full">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="order-1 lg:order-2 relative aspect-[4/5] lg:aspect-square rounded-2xl overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-700">
                <Image
                  src={globalFlagship.image}
                  alt={globalFlagship.name}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Highlights */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Curated Essentials</h2>
            <p className="text-muted-foreground mt-2 text-lg">Our top picks for every room in your home.</p>
          </div>
          <Link href="/shop" className="text-primary font-medium hover:underline flex items-center mt-4 md:mt-0">
            View catalog <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((product) => (
            <div key={product?.id} className="group relative flex flex-col gap-4">
              <div className="aspect-[3/4] bg-muted rounded-xl overflow-hidden relative shadow-sm hover:shadow-lg transition-all duration-300">
                <Image
                  src={product?.image || ''}
                  alt={product?.name || ''}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1 capitalize">{product?.category.replace('-', ' ')}</div>
                <h3 className="font-semibold text-lg leading-tight mb-2 group-hover:text-primary transition-colors">
                  <Link href={`/product/${product?.slug}`}>
                    <span className="absolute inset-0 z-10" />
                    {product?.name}
                  </Link>
                </h3>
                <div className="flex items-center justify-between">
                  <span className="font-medium">₹{product?.price.toLocaleString('en-IN')}</span>
                  <span className="text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
                    View details &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by Room Grid */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Shop by Category</h2>
          <p className="text-muted-foreground text-lg">
            Organize your life, one room at a time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, index) => (
            <Link href={`/shop?category=${cat.id}`} key={cat.id} className={`group relative rounded-2xl overflow-hidden aspect-[4/3] bg-muted ${index === 0 ? 'md:col-span-2 md:aspect-[2/1]' : ''} shadow-md hover:shadow-xl transition-all duration-500`}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 opacity-80 group-hover:opacity-60 transition-opacity" />
              <div className="absolute inset-0 flex items-end p-8 z-20">
                <div className="w-full flex justify-between items-end transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <div>
                    <h3 className="text-white text-2xl md:text-3xl font-bold mb-2">{cat.name}</h3>
                    <p className="text-white/80 text-sm md:text-base font-light">Explore Collection</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-md p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <ArrowRight className="text-white w-6 h-6" />
                  </div>
                </div>
              </div>
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Features / Philosophy */}
      <section className="bg-slate-50 py-24 border-t">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto text-primary mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>
              </div>
              <h3 className="font-bold text-lg">Omni-Channel Experience</h3>
              <p className="text-muted-foreground leading-relaxed">Shop online or find us at your nearest Reliance or More hypermarket.</p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto text-primary mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.69l5.74 5.88a.996.996 0 0 1 .17 1.25l-2.67 4.96a.996.996 0 0 1-1.07.51l-4.22-.84-4.22.84a.996.996 0 0 1-1.07-.51l-2.67-4.96a.996.996 0 0 1 .17-1.25L12 2.69z" /></svg>
              </div>
              <h3 className="font-bold text-lg">Premium Quality</h3>
              <p className="text-muted-foreground leading-relaxed">Durable materials designed to last, with finishes that complement modern homes.</p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto text-primary mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" /></svg>
              </div>
              <h3 className="font-bold text-lg">Simple Checkout</h3>
              <p className="text-muted-foreground leading-relaxed">Seamless ordering via WhatsApp. No complicated forms or accounts needed.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
