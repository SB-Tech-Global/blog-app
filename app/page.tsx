'use client';

import { motion } from 'framer-motion';
import { FiArrowRight, FiBook, FiUsers, FiTrendingUp, FiHeart, FiEye, FiShare2, FiGithub, FiTwitter, FiLinkedin } from 'react-icons/fi';
import Lottie from 'lottie-react';
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from "../components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../components/ui/carousel";

export default function Home() {
  const [isNewsletterOpen, setNewsletterOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [catLoading, setCatLoading] = useState(true);
  const [catError, setCatError] = useState("");
  const [featuredPosts, setFeaturedPosts] = useState<any[]>([]);
  const [featuredLoading, setFeaturedLoading] = useState(true);
  const [featuredError, setFeaturedError] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Here you would send the email to your backend
    setTimeout(() => {
      setNewsletterOpen(false);
      setSubmitted(false);
      setEmail("");
    }, 1500);
  };

  useEffect(() => {
    setCatLoading(true);
    fetch('https://blog-backend.ntgen1.in/api/category/')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch categories');
        return res.json();
      })
      .then(data => {
        setCategories(data);
        setCatLoading(false);
      })
      .catch(err => {
        setCatError('Could not load categories');
        setCatLoading(false);
      });
  }, []);

  useEffect(() => {
    setFeaturedLoading(true);
    fetch('https://blog-backend.ntgen1.in/api/featured/posts/')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch featured posts');
        return res.json();
      })
      .then(data => {
        setFeaturedPosts(data.results);
        setFeaturedLoading(false);
      })
      .catch(err => {
        setFeaturedError('Could not load featured posts');
        setFeaturedLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-black">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-green-500/20 to-emerald-600/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-olive-400/20 to-green-600/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 px-6 py-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent"
          >
            NTGEN1 Blogs
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center space-x-6"
          >
            <div className="flex space-x-6">
              <a href="#features" className="text-gray-300 hover:text-green-400 transition-colors">Features</a>
              <a href="#blog" className="text-gray-300 hover:text-green-400 transition-colors">Blog</a>
              <a href="#Newsletter" className="text-gray-300 hover:text-green-400 transition-colors">Newsletter</a>
            </div>
            {/* <button className="bg-green-600 text-white px-4 py-1.5 rounded-full hover:bg-green-700 transition-colors text-sm">
              Get Started
            </button> */}
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-7xl font-bold mb-12 bg-gradient-to-r from-white via-green-100 to-emerald-200 bg-clip-text text-transparent"
          >
            Welcome To
            <span className="block text-transparent p-4 mb-8 bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">
              NTGEN1 Blogs
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
          >
            Where Curiosity Meets Content.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
          >
            Your all-in-one destination for everything that matters. We're a curious collective of writers, creators, and explorers passionate about bringing you fresh, engaging, and trustworthy content across every domain. No fluff, just value — every scroll, every time.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            {/* <button className="group bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300 flex items-center gap-2">
              Explore Posts
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button> */}
            <a href="/explore" className="group bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-8 rounded-full text-lg font-semibold hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300 flex items-center gap-2">
              Explore Posts
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-6 py-20 bg-black/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl p-1 md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent">
              What Types of Blogs Do We Offer?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore our diverse content—each category is crafted to inform, inspire, and empower our readers.
            </p>
          </motion.div>
          {catLoading ? (
            <div className="text-center text-green-300 py-8">Loading categories...</div>
          ) : catError ? (
            <div className="text-center text-red-400 py-8">{catError}</div>
          ) : (
            <CategoryCarousel categories={categories} />
          )}
        </div>
      </section>

      {/* Blog Preview Section */}
      <section id="blog" className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent">
              Featured Posts
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover amazing content from our community of writers
            </p>
          </motion.div>
          {featuredLoading ? (
            <div className="text-center text-green-300 py-8">Loading featured posts...</div>
          ) : featuredError ? (
            <div className="text-center text-red-400 py-8">{featuredError}</div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {featuredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-700"
                >
                  <div className="h-48 bg-gradient-to-br from-green-500 to-emerald-600 group-hover:scale-105 transition-transform duration-300" />
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 bg-green-900/50 text-green-300 text-sm rounded-full font-medium border border-green-700">
                        {post.category}
                      </span>
                      <span className="text-gray-400 text-sm">{post.readTime}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-green-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-300 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <FiHeart className="w-4 h-4" />
                          <span>{post.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FiEye className="w-4 h-4" />
                          <span>{post.views}</span>
                        </div>
                      </div>
                      <div className="text-sm text-gray-400">
                        by {post.author}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          <div className="w-full text-right p-4">
            <a
              href="/explore"
              className="inline-flex items-center gap-1 text-lg font-semibold bg-gradient-to-r from-green-300 via-emerald-400 to-green-500 bg-clip-text text-transparent hover:underline hover:underline-offset-4 transition-all duration-200"
            >
              View all blogs
              <svg className="w-4 h-4 ml-1 text-green-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
          </div>
        </div>
      </section>

      <section id="Newsletter" className="relative z-10 px-6 py-20">
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-12 text-white"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands who've already made us their go-to source for insights, ideas, and inspiration.
            </p>
            <button
              className="bg-white text-green-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors"
              onClick={() => setNewsletterOpen(true)}
            >
              Subscribe For Newsletters
            </button>
          </motion.div>
        </div>
        {isNewsletterOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
            <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl shadow-2xl p-8 w-full max-w-md relative animate-fadeIn text-white">
              <button
                className="absolute top-3 right-3 text-white/60 hover:text-white text-2xl font-bold"
                onClick={() => setNewsletterOpen(false)}
                aria-label="Close"
              >
                &times;
              </button>
              <h3 className="text-2xl font-bold mb-4">Subscribe to our Newsletter</h3>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-4">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="border border-white/30 bg-white/10 text-white placeholder-white/70 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-200"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  disabled={submitted}
                />
                <button
                  type="submit"
                  className="bg-white/90 text-green-700 font-semibold py-2 rounded-lg hover:bg-white transition-colors disabled:opacity-60"
                  disabled={submitted}
                >
                  {submitted ? 'Subscribed!' : 'Subscribe'}
                </button>
              </form>
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-12 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                NTGEN1 Blogs
              </h3>
              <p className="text-gray-400 mb-6 max-w-md">
                The modern platform for creators to share their stories, build communities, and make an impact.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                  <FiGithub className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                  <FiTwitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                  <FiLinkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-green-400 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">API</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-green-400 transition-colors">About</a></li>
                <li><a href="#blog" className="hover:text-green-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} NTGEN1 Blogs. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

interface Category {
  id: number;
  name: string;
  description?: string;
}

function CategoryCarousel({ categories }: { categories: Category[] }) {
  return (
    <Carousel opts={{ align: "start" }} className="w-full max-w-5xl mx-auto">
      <CarouselContent>
        {categories.map((cat: Category) => (
          <CarouselItem key={cat.id} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-2">
              <Card className="bg-gradient-to-br from-green-900/60 to-black/80 border-2 border-green-700/40 hover:border-green-400/80 rounded-2xl shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 group">
                <CardContent className="flex flex-col items-center justify-center p-6 min-h-[180px]">
                  <span className="text-xl font-bold text-white mb-2 text-center truncate w-full group-hover:text-green-300 transition-colors">
                    {cat.name}
                  </span>
                  <span className="text-gray-300 text-sm text-center line-clamp-3 w-full group-hover:text-green-200 transition-colors">
                    {cat.description || 'Explore the latest in this category.'}
                  </span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="bg-gradient-to-r from-green-700 to-emerald-700 text-white hover:from-green-600 hover:to-emerald-600 border-none shadow-md" />
      <CarouselNext className="bg-gradient-to-r from-green-700 to-emerald-700 text-white hover:from-green-600 hover:to-emerald-600 border-none shadow-md" />
    </Carousel>
  );
}
