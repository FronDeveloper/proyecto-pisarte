import { motion } from 'framer-motion';
import { Instagram, Heart, MessageCircle } from 'lucide-react';

const instagramPosts = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
    likes: 1234,
    comments: 56,
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80',
    likes: 2156,
    comments: 89,
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&q=80',
    likes: 987,
    comments: 34,
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?w=400&q=80',
    likes: 3456,
    comments: 123,
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=400&q=80',
    likes: 1567,
    comments: 67,
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&q=80',
    likes: 2890,
    comments: 98,
  },
];

export function InstagramFeed() {
  return (
    <section className="section-padding bg-white">
      <div className="container-pisarte">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-2xl mb-6">
            <Instagram className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-pisarte-black mb-3">
            Síguenos en Instagram
          </h2>
          <p className="text-gray-500">
            <span className="text-pisarte-red font-medium">@pisarteoficial</span> · Comparte tu estilo con #PisarteStyle
          </p>
        </motion.div>
        
        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {instagramPosts.map((post, index) => (
            <motion.a
              key={post.id}
              href="https://instagram.com/pisarteoficial"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <img
                src={post.image}
                alt={`Instagram post ${post.id}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-pisarte-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="flex items-center gap-4 text-white">
                  <div className="flex items-center gap-1">
                    <Heart className="w-5 h-5 fill-current" />
                    <span className="font-medium">{post.likes.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-5 h-5 fill-current" />
                    <span className="font-medium">{post.comments}</span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
        
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href="https://instagram.com/pisarteoficial"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white rounded-full font-medium hover:shadow-lg transition-shadow"
          >
            <Instagram className="w-5 h-5" />
            Seguir en Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
