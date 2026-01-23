import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { ArrowRight, Star, ChefHat, Clock, Award } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Unsplash catering event setup */}
          <img 
            src="https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop" 
            alt="Beautiful catering setup" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 bg-gradient-to-t from-black/80 to-transparent"></div>
        </div>

        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight tracking-tight drop-shadow-lg">
              Taste the <span className="text-secondary italic">Difference</span>
            </h1>
            <p className="text-lg md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Exquisite catering for weddings, corporate events, and private parties. 
              We bring the fine dining experience to your venue.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/menu">
                <Button size="lg" className="text-lg px-8 py-6 rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-primary/30 transition-all hover:-translate-y-1">
                  View Menu <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/api/login">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 rounded-full border-2 border-white text-white hover:bg-white hover:text-black transition-all bg-transparent">
                  Sign Up / Login
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4 text-primary">Why Choose Us</h2>
            <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              We don't just serve food; we create memorable culinary experiences tailored to your specific needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                icon: <ChefHat className="w-12 h-12 text-primary" />, 
                title: "Expert Chefs", 
                desc: "Our culinary team brings decades of experience from top restaurants around the world." 
              },
              { 
                icon: <Award className="w-12 h-12 text-primary" />, 
                title: "Premium Ingredients", 
                desc: "We source only the freshest, highest quality ingredients from local organic farms." 
              },
              { 
                icon: <Clock className="w-12 h-12 text-primary" />, 
                title: "Reliable Service", 
                desc: "Punctual delivery and professional setup ensure your event runs smoothly without a hitch." 
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-card p-8 rounded-2xl shadow-lg border border-border/50 hover:border-secondary/50 transition-colors text-center group"
              >
                <div className="bg-primary/5 p-4 rounded-full w-fit mx-auto mb-6 group-hover:bg-primary/10 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dish */}
      <section className="py-24 bg-black text-white relative overflow-hidden">
        {/* Unsplash dark food photography */}
        <div className="absolute inset-0 opacity-40">
           <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop"
            alt="Dark food background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container relative z-10 px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-2 block">Signature Dish</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Truffle Infused Risotto</h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Experience the rich, earthy flavors of our signature wild mushroom risotto, finished with white truffle oil and aged parmesan. A crowd favorite that brings elegance to any table.
              </p>
              <div className="flex items-center gap-2 mb-8">
                <div className="flex text-secondary">
                  {[1,2,3,4,5].map(s => <Star key={s} size={20} fill="currentColor" />)}
                </div>
                <span className="text-gray-400 ml-2">(150+ Reviews)</span>
              </div>
              <Link href="/menu">
                <Button className="bg-white text-black hover:bg-gray-200">Order Now</Button>
              </Link>
            </div>
            <div className="flex-1 relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 rotate-3 hover:rotate-0 transition-transform duration-500">
                {/* Unsplash risotto image */}
                <img 
                  src="https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=2070&auto=format&fit=crop" 
                  alt="Risotto dish" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 border-2 border-secondary/50 rounded-2xl -rotate-3 z-0 scale-105"></div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
