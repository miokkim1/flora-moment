/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ShoppingBag, 
  User, 
  ArrowRight, 
  Star, 
  Share2, 
  Instagram,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background selection:bg-primary-container selection:text-on-primary-container">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? "glass-nav py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center text-on-surface">
          <a 
            id="nav-logo"
            href="#" 
            className="text-2xl font-serif italic text-primary"
          >
            Flora Moment
          </a>
          
          <div className="hidden md:flex items-center gap-10">
            {["Our Story", "Occasions", "Subscription", "Workshops", "Delivery"].map((item, i) => (
              <a 
                key={item}
                id={`nav-link-${i}`}
                href="#" 
                className="text-sm font-medium hover:text-primary transition-colors tracking-wide"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 md:gap-6 text-secondary">
              <button id="nav-cart" className="hover:text-primary transition-colors cursor-pointer">
                <ShoppingBag size={20} />
              </button>
              <button id="nav-user" className="hover:text-primary transition-colors cursor-pointer">
                <User size={20} />
              </button>
            </div>
            <button 
              id="nav-cta"
              className="hidden sm:block bg-primary text-on-primary px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 active:scale-95 transition-all shadow-sm"
            >
              Send Flowers
            </button>
            <button 
              className="md:hidden text-primary"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-8 px-6 flex flex-col gap-6 text-center"
          >
            {["Our Story", "Occasions", "Subscription", "Workshops", "Delivery"].map((item) => (
              <a 
                key={item}
                href="#" 
                className="text-lg font-serif italic text-primary"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="bg-primary text-on-primary py-3 rounded-full font-semibold">
              Send Flowers
            </button>
          </motion.div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <section id="hero" className="pt-20 md:pt-28">
          <div className="w-full aspect-[21/9] max-h-[75vh] overflow-hidden relative">
            <motion.img 
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDicrzabFQxRk6UlpDtkEKmxeozbdiER3IWWT0wuiuvPSUWb7X5IY8bm-tmqcV1nW8WqFz3z1RX0Oy70c8LD5VcvRVcoWCshJMNLe69cEm1D9q0krg-5hXyfd0WkagyL4tPYJpibTIi8v1t56eJkpg65iyguOz3h4mPuMNStGRwKI71DJqSCFnoyJklRnHt35MG5flAb-K5wHGTfXudgHXg87XLPQcyr3FO8SP36-RQMX5BJJW89B6ubg9QIwKXj7V7SRjZ3z2WE8" 
              alt="Elegant florist studio with pastel peonies"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>

          <div className="max-w-4xl mx-auto px-6 text-center py-16 md:py-24">
            <motion.span 
              {...fadeIn}
              className="inline-block px-4 py-1 mb-6 rounded-full bg-primary-container text-on-primary-container text-[10px] font-bold tracking-[0.25em] uppercase"
            >
              Est. 2024
            </motion.span>
            <motion.h1 
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.2 }}
              className="text-5xl md:text-8xl font-serif text-primary leading-[1.1] mb-8"
            >
              The Art of <br/>
              <span className="serif-italic">Ethereal Bloom</span>
            </motion.h1>
            <motion.p 
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.4 }}
              className="text-lg md:text-xl text-secondary max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              Curating delicate floral arrangements that whisper the unspoken. Every petal tells a story of elegance, grace, and heartfelt connection.
            </motion.p>
            <motion.div 
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-8"
            >
              <button 
                id="hero-browse"
                className="bg-primary text-on-primary px-10 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all text-sm tracking-wide"
              >
                Browse Collection
              </button>
              <button className="text-primary font-bold flex items-center gap-2 group text-sm tracking-wide">
                Our Story <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* Curated Gifts (Bento Grid) */}
        <section id="curated-gifts" className="py-24 md:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <motion.div 
                {...fadeIn}
                viewport={{ once: true }}
                className="text-left"
              >
                <h2 className="text-4xl md:text-5xl font-serif text-on-surface mb-4">Curated Gifts</h2>
                <p className="text-outline-variant font-bold tracking-[0.2em] uppercase text-[10px]">Chosen for life's most precious moments</p>
              </motion.div>
              <motion.a 
                {...fadeIn}
                viewport={{ once: true }}
                href="#" 
                className="text-primary font-bold text-sm border-b border-primary/20 pb-0.5 hover:border-primary transition-all whitespace-nowrap"
              >
                View All Categories
              </motion.a>
            </div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 min-h-[600px] md:h-[750px]"
            >
              {/* Anniversary - Large Feature */}
              <motion.div 
                variants={fadeIn}
                id="gift-anniversary"
                className="md:col-span-7 relative group overflow-hidden rounded-2xl shadow-sm"
              >
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBA7LhWxNzQaZ4qbLGBtLbTzs4PCzKx2AiFFQnV2db3uobNxQqqAoWukLAymyS21N4YjvtAT2XqJpPciCXE-5vY5BFF63RuReiNynTKBd_3cDTB-4sUgorq8v5cYTH_cnbVNCUYKYxXHmyNOfvl0S-oIyjsXv8uOfUAde8w58oDBVSe6FGqwBO4Jdz6je5UDQ7btE6M9Ki98e8EQeVeZUF8oHI2dW5adNj0gqCbMLsrYwXD2zFo0NHw_bLb3ktEm3LayBQyza6j6xs" 
                  alt="Anniversary Bouquet" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors duration-500" />
                <div className="absolute bottom-10 left-10 text-white">
                  <h3 className="text-3xl md:text-4xl font-serif mb-2">Anniversary</h3>
                  <p className="opacity-90 text-sm md:text-base font-light font-serif italic">Timeless symbols of eternal love</p>
                </div>
              </motion.div>

              {/* Right Column Bento */}
              <div className="md:col-span-5 grid grid-rows-2 gap-6 md:gap-8">
                {/* Birthday */}
                <motion.div 
                  variants={fadeIn}
                  id="gift-birthday"
                  className="relative group overflow-hidden rounded-2xl shadow-sm bg-white flex items-center justify-center h-full min-h-[300px]"
                >
                  <div className="w-1/2 h-1/2 overflow-hidden rounded-xl relative">
                    <img 
                      src="https://images.unsplash.com/photo-1567696153798-9111f9cd3d0d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0" 
                      alt="Birthday Arrangement" 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/5 transition-colors duration-500" />
                  </div>
                  <div className="absolute bottom-8 left-8 text-on-surface">
                    <h3 className="text-2xl md:text-3xl font-serif mb-1">Birthday</h3>
                    <p className="opacity-90 text-xs md:text-sm font-light font-serif italic text-secondary">Vibrant joy in every stem</p>
                  </div>
                </motion.div>

                <div className="grid grid-cols-2 gap-6 md:gap-8">
                  {/* Just Because */}
                  <motion.div 
                    variants={fadeIn}
                    id="gift-just-because"
                    className="relative group overflow-hidden rounded-2xl shadow-sm"
                  >
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDl44TPxYNfYjXJawBY5vjcASYatb3EgC_CWD9xXOb9JROfvGofzfHmRt8kxf8ikm2m4OVr2PiIhygSZI4wNlt7IpPYrGzEHBFvUWF7fRKw4OtUdYhiBEBrz6957KKh6mZvMs3Vf1L1jiIdeHh2pA7bGuSAQqxIglrqcjIQrE7Unjz6Epw8pAUD8dSTRfkJg6I42Bw-dRj4ZT3AOR4xEOkRzabpyh2lp2MN0EiJbijkYKMYOmaY8mj0rAAe7G6nWE_ShMetVZR5XAw" 
                      alt="Spring flowers" 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-6 left-6 text-white drop-shadow-md">
                      <h3 className="text-lg md:text-xl font-serif">Just Because</h3>
                    </div>
                  </motion.div>

                  {/* Sympathy */}
                  <motion.div 
                    variants={fadeIn}
                    id="gift-sympathy"
                    className="relative group overflow-hidden rounded-2xl shadow-sm"
                  >
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3x7YCUkI4rYrFhF7whMACZKn5-n_g262ctTZkfbEGBoFYNYu9vhJyKqmhxomTaXL-yMeX71hDo_Ue1rjqU-khCagXt5NwCmSKZaT-mTxobKdJ4pyF-rdnT06_c5oLTyHPDT21tuxqkwJn8UApjHsAFqtf8r4OvHRMe5TXRG5Q-Uu6VkG_aA9Ju-yw47y0dn_E2VOc5EumqtpSmTmo2Kkw170kFtwA9jXzyAU9oQeeO7oQCN6OUJkHlxnERyxiNO60PJJccgZK2ug" 
                      alt="Sympathy flowers" 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-6 left-6 text-white drop-shadow-md">
                      <h3 className="text-lg md:text-xl font-serif">Sympathy</h3>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Floral Academy (Asymmetric Leaf Shapes) */}
        <section id="academy" className="py-24 md:py-32 bg-surface-container-low overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              {/* Image Cluster */}
              <div className="flex-1 relative order-2 lg:order-1">
                <div className="relative w-full aspect-square max-w-lg mx-auto sm:ml-auto">
                  <motion.img 
                    initial={{ scale: 1.1, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2 }}
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBC4PopzSTWaJc8JBVc0Ahd3GFE6grxCGHhUYjhUSBfdB9vue44qRtEykDQmxdX2MP0d2Z3PwyiSOJjKM2GW_SB7JcdEKs0gplUkzEQwZpFd1u2Md8yiSoeSbC3tlbP_xWQNHqlXQYqYFb5Dth8b_WQE6PNaOjieDex0M4mwGvubUjVMreNDJHvwndxdBZpw1PuYcDPOozyyq5Kke5P7UdLazWxNMRgVdRMLn-OxgL6UUtBelvVhDytXC9NE7tN2cOQ48P_pXRKSBQ" 
                    alt="Floral artist at work" 
                    className="w-full h-full object-cover asymmetric-leaf-tl-br shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-12 -left-12 w-64 h-64 border-4 border-primary/10 asymmetric-leaf-tr-bl -z-0" />
                  <motion.img 
                    initial={{ x: -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAa8Q2hkfe0-Bk29myFP-ohy5yKN9t5jXq7Rc0y3lE_U7DLtSqpi-PV94IfveC8wwNPCRCxzjtmr_0ZPydstYHoJjrKQDk1stSY4Hzk4apLkuxClN7J10Vh4DA9i2pwxfvGcEynZ2Nv_EG0duzyDlx6kYwBSxRC3rLjix9bbC-6jkTCJM6-nByqS3kYmzQjyQABLtbMmVCx0mGrjtjAVis-AVdZfUpouN4WSk5yq81EAIRchf_OYjzXXDyR7bPpTVQTZ8V7uUFx89k" 
                    alt="Floral tools" 
                    className="absolute -bottom-16 -left-16 w-40 h-40 md:w-56 md:h-56 object-cover asymmetric-leaf-tr-bl shadow-xl border-8 border-white"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="flex-1 order-1 lg:order-2">
                <motion.span 
                  {...fadeIn}
                  viewport={{ once: true }}
                  className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block"
                >
                  Bloom Together
                </motion.span>
                <motion.h2 
                  {...fadeIn}
                  transition={{ delay: 0.1 }}
                  viewport={{ once: true }}
                  className="text-5xl md:text-6xl font-serif text-on-surface mb-8"
                >
                  Floral Academy
                </motion.h2>
                <motion.p 
                  {...fadeIn}
                  transition={{ delay: 0.2 }}
                  viewport={{ once: true }}
                  className="text-secondary leading-relaxed mb-10 text-lg"
                >
                  Discover the therapeutic art of floral arrangement. Our master florists guide you through seasonal selections, color theories, and professional techniques in a serene, creative environment.
                </motion.p>

                <div className="space-y-4 mb-12">
                  <motion.div 
                    {...fadeIn}
                    transition={{ delay: 0.3 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-6 p-5 rounded-2xl bg-white shadow-sm border border-black/5"
                  >
                    <div className="bg-primary-container text-on-primary-container w-16 h-16 flex flex-col items-center justify-center rounded-xl shrink-0">
                      <span className="text-[10px] font-bold uppercase">June</span>
                      <span className="text-xl font-bold">15</span>
                    </div>
                    <div>
                      <h4 className="font-serif text-lg text-on-surface">Summer Bloom Workshop</h4>
                      <p className="text-sm text-outline-variant">Sat, 14:00 - 16:30 • 3 Seats Left</p>
                    </div>
                    <button className="ml-auto text-primary font-bold px-5 py-2 hover:bg-primary-container/20 rounded-full transition-colors text-sm">
                      Apply
                    </button>
                  </motion.div>

                  <motion.div 
                    {...fadeIn}
                    transition={{ delay: 0.4 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-6 p-5 rounded-2xl bg-white/50 border border-black/5 opacity-60"
                  >
                    <div className="bg-surface-container-highest text-secondary w-16 h-16 flex flex-col items-center justify-center rounded-xl shrink-0">
                      <span className="text-[10px] font-bold uppercase">June</span>
                      <span className="text-xl font-bold">22</span>
                    </div>
                    <div>
                      <h4 className="font-serif text-lg text-on-surface">Bridal Masterclass</h4>
                      <p className="text-sm text-outline-variant">Sat, 11:00 - 14:00 • Sold Out</p>
                    </div>
                    <span className="ml-auto text-outline-variant font-medium text-xs uppercase tracking-widest italic">Full</span>
                  </motion.div>
                </div>

                <motion.button 
                  {...fadeIn}
                  transition={{ delay: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-primary text-on-primary px-10 py-4 rounded-full font-semibold shadow-md hover:opacity-90 active:scale-95 transition-all text-sm tracking-wide"
                >
                  View Full Schedule
                </motion.button>
              </div>
            </div>
          </div>
        </section>

        {/* Heartfelt Connections (Marquee) */}
        <section id="testimonials" className="py-24 md:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-20">
            <motion.div 
              {...fadeIn}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-4xl md:text-5xl font-serif mb-6 text-on-surface">Heartfelt Connections</h2>
              <p className="text-secondary">Shared stories from our community of flower lovers</p>
            </motion.div>
          </div>

          <div className="relative flex overflow-hidden group">
            <motion.div 
              animate={{ 
                x: [0, -1920] 
              }}
              transition={{ 
                duration: 40, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="flex gap-12 lg:gap-20 whitespace-nowrap"
            >
              {[...Array(2)].map((_, listIdx) => (
                <div key={listIdx} className="flex gap-12 lg:gap-20">
                  {[
                    {
                      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2JfxxakZ2PCfXb3TngzULArFlj47BIxsFDW1e0ydtLkown_x66x8J10ULU5g5s_-MMMKIKl5vr8rgCgbx9a_62ilZ_Yv0mLYWYRaU86_Xu8v_tGU2RYuOBMt4a6VR8qi6eUzSG903-N8vwKmPGxPmG_bSojS19CZ9wu5jrWIlXNxLXLbD558jvtmT5m17H2RGB3uFRgPiuVN1FQ3d4RjfZC2NvkMT5yFxbLGXs8fQW0d1niChMwP_sKVeXLAg4iIHlmrA737s5VQ",
                      text: "The arrangement was more beautiful than I could have imagined. It transformed my living room.",
                      author: "Eleanor S."
                    },
                    {
                      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnW9yny7tbBhi0Oov_NlbH3Q_XOj61TLBcMeC4NJGAZdpaFkZh8L14waTixf8yaevuRQwBPnrW5yWqgMlO_fcXuEQqHyOCy8xFmY9ZXq7OvDLWZkIdemf0xpjbU89RMHB3JD8XAcjbPfei1wF3IsQjrYGbD4gzPqd5P-5qEMTbq1w4qjmrTMky-BXVEkXmnYW_IXNa4UzioJYjcFWmPRLe_8JmbxTNe2-FEBDpRk9YIPBJNldrYQlyH69Jnhqtofw9fNKPwkgU-fY",
                      text: "Sent these to my mother for her birthday. She called in tears saying she'd never seen such blooms.",
                      author: "Julian V."
                    },
                    {
                      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFnCmpVS8dFou0uvQYJpmnldLBk_gOl1nr8CYp3H_eopp4DwQrcowkl4XUuuLm_TlRTLrS7btracGMKFS36hljptOWnqvxtpCRhpLGTJhEeHUs-wuej94T9zQdAGXAQtEaf-7CjKIiTfbQtyYcTTk958FafxlqAgQGPuAycwkPNOzh7MPOUEhFtRtTrLzpPi39vCHL8_lNtF7U7HpF-ljm-cHIlh-CTWtEYmvhQ8gMraeGE86y5kmHLFtANlOHyjuNr9wqSj389q8",
                      text: "Excellent delivery service and meticulous packaging. Everything is done with so much love.",
                      author: "Clara K."
                    }
                  ].map((item, i) => (
                    <div 
                      key={i}
                      className="w-[350px] lg:w-[450px] flex flex-col text-left shrink-0"
                    >
                      <img 
                        src={item.img} 
                        alt="Customer story" 
                        className="w-full aspect-[4/5] object-cover rounded-2xl mb-8 shadow-sm"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex gap-0.5 text-primary mb-5">
                        {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                      </div>
                      <p className="font-serif italic text-lg leading-relaxed text-on-surface mb-8 whitespace-normal">
                        "{item.text}"
                      </p>
                      <span className="font-bold text-xs tracking-[0.25em] uppercase text-primary">— {item.author}</span>
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Our Philosophy (Clean Editorial) */}
        <section id="philosophy" className="py-32 md:py-48 bg-surface-container-highest">
          <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
            <motion.span 
              {...fadeIn}
              viewport={{ once: true }}
              className="text-tertiary font-bold tracking-[0.4em] uppercase text-[10px] mb-12 block"
            >
              Our Essence
            </motion.span>
            <motion.h2 
              {...fadeIn}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-serif text-on-surface mb-16 italic"
            >
              "Capturing the fleeting <br/> beauty of the now."
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 text-left items-start border-t border-black/5 pt-16">
              <motion.p 
                {...fadeIn}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="text-secondary leading-loose text-lg"
              >
                At Flora Moment, we believe flowers are more than just decoration. They are emotional conduits. We source our blooms from sustainable local farms and artisan growers, ensuring that every stem arrives with its natural vitality intact.
              </motion.p>
              <motion.p 
                {...fadeIn}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="text-secondary leading-loose text-lg"
              >
                Our philosophy is rooted in intentionality. We don't just "make" bouquets; we compose them. By understanding the occasion and the sentiment, we select each petal to contribute to a larger, beautiful narrative.
              </motion.p>
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-24 flex justify-center gap-16 md:gap-24"
            >
              {[
                { val: "100%", label: "Sustainable" },
                { val: "Local", label: "Artisans" },
                { val: "Daily", label: "Freshness" }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <span className="block text-3xl md:text-4xl font-serif text-primary mb-3">{stat.val}</span>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-outline-variant">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA & Contact Form */}
        <section id="contact" className="relative py-32 md:py-48 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-primary-container/10 backdrop-blur-[2px]" />
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBF_QbpM3nx7995QtMr75IBL8uubZHqdyuvfpay07imNLukGzhipThdLdqVwRCfUddN1IYqw1OiqXSIHTkkNi8zRbCNp4Hxfdctx6gOCjU08Xydizh-KMRUFnW54C6tEzxfA_cg6Wznhkr5bCPX9uG2MIyG6_8y-G1-cA2xmUGTyeLEyQWgrker7SRO4j_psEqiTZ5-6Huqxmkp_Q-kFva53rUnaRTJhYu4h03k4jZYiX3SRnfdWubGcxl-4TCtzmtoErGfjLnE5E0" 
              alt="Meadow background" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="bg-white/80 backdrop-blur-2xl p-10 md:p-20 rounded-3xl flex flex-col lg:flex-row items-center gap-16 shadow-2xl border border-white"
            >
              <div className="flex-1 lg:max-w-md">
                <h2 className="text-4xl md:text-5xl font-serif text-primary mb-8 leading-tight">Let's Create a Moment Together</h2>
                <p className="text-secondary text-lg mb-10 leading-relaxed">Need a custom arrangement for a special event or just want to say hello? Our consultants are here to help you find the perfect bloom.</p>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold text-sm tracking-wide shadow-lg hover:opacity-90 active:scale-95 transition-all">
                    Email Us
                  </button>
                  <button className="border-2 border-primary/20 text-primary px-8 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-primary/5 active:scale-95 transition-all">
                    Call Now
                  </button>
                </div>
              </div>

              <div className="w-full lg:w-[400px]">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="w-full bg-surface-container-low border-0 outline-none rounded-xl px-6 py-4 text-sm focus:ring-1 focus:ring-primary/20 transition-all"
                  />
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    className="w-full bg-surface-container-low border-0 outline-none rounded-xl px-6 py-4 text-sm focus:ring-1 focus:ring-primary/20 transition-all"
                  />
                  <textarea 
                    placeholder="Message" 
                    rows={4}
                    className="w-full bg-surface-container-low border-0 outline-none rounded-xl px-6 py-4 text-sm focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                  />
                  <button 
                    id="contact-submit"
                    className="w-full bg-tertiary text-on-primary py-4 rounded-full font-bold text-sm tracking-[0.1em] shadow-lg hover:opacity-95 active:scale-[0.98] transition-all mt-4"
                  >
                    SEND INQUIRY
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </section>
        {/* Map Section */}
        <div className="bg-surface-container-low py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <section id="map" className="w-full h-[500px] relative rounded-[2rem] overflow-hidden border border-primary/10 shadow-2xl group">
              <a 
                href="https://maps.app.goo.gl/t9ttb7KLFCyAycm16" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute inset-0 z-10 cursor-pointer block"
                aria-label="Open in Google Maps"
              >
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white/90 text-primary px-6 py-2 rounded-full font-bold shadow-xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all">
                    Open in Google Maps <ArrowRight size={16} />
                  </span>
                </div>
              </a>
              <img 
                src="https://postfiles.pstatic.net/MjAyNjA0MjNfMzAg/MDAxNzc2OTMzMTI5NzA4.qFvHk9OKy5_W7cGFZS5rBE8JkgrDSS6a3rTCov_aQIsg.to3DCPwzBtx5_WNPxGSibOIcn_R_U2IfPpmVJ9G-2iIg.PNG/%EC%8A%A4%ED%81%AC%EB%A6%B0%EC%83%B7_2026-04-23_172559.png?type=w773" 
                alt="Map Preview" 
                className="w-full h-full object-cover grayscale contrast-[1.1] opacity-70 group-hover:opacity-100 transition-opacity duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-10 left-10 p-8 glass-nav rounded-2xl hidden md:block max-w-xs z-20 pointer-events-none">
                <h4 className="font-serif italic text-primary text-xl mb-4">Visit Our Studio</h4>
                <div className="space-y-3">
                  <p className="text-sm font-semibold tracking-tight">Flora Moment Atelier</p>
                  <p className="text-[13px] text-secondary leading-relaxed">서울특별시 성북구 보문로 183-1 1층<br/>(183-1 Bomun-ro, Seongbuk-gu, Seoul)</p>
                  <div className="pt-4 border-t border-primary/10">
                    <p className="text-[11px] uppercase tracking-widest font-bold text-outline-variant mb-1">Hours</p>
                    <p className="text-xs text-secondary font-medium">Mon - Sat: 10:00 - 20:00<br/>Sun: By Appointment</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-black/5 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="text-center md:text-left">
              <a href="#" className="text-2xl font-serif italic text-primary mb-4 block">Flora Moment</a>
              <p className="text-outline-variant text-[10px] tracking-widest font-bold uppercase">© 2024 FLORA MOMENT. HANDCRAFTED WITH LOVE.</p>
            </div>

            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              {["Sustainability", "Wholesale", "Contact Us", "Privacy Policy"].map(item => (
                <a key={item} href="#" className="text-xs font-semibold text-secondary hover:text-primary transition-colors tracking-widest uppercase">
                  {item}
                </a>
              ))}
            </div>

            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full border border-black/5 flex items-center justify-center hover:bg-primary-container/20 text-primary transition-all">
                <Share2 size={20} />
              </button>
              <button className="w-12 h-12 rounded-full border border-black/5 flex items-center justify-center hover:bg-primary-container/20 text-primary transition-all">
                <Instagram size={20} />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
