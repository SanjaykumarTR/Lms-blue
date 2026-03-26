import { motion } from 'framer-motion';

const categories = [
  'Web Development', 'UI/UX Design', 'Data Science', 'Machine Learning',
  'Cyber Security', 'Cloud Computing', 'Mobile Development', 'DevOps',
  'Blockchain', 'Game Development', 'Artificial Intelligence', 'Cloud AWS',
];

const HorizontalMarquee = () => {
  return (
    <section className="py-8 overflow-hidden relative">
      {/* Gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-background to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-background to-transparent" />

      <div className="flex animate-horizontal-scroll">
        {/* Double the items for seamless loop */}
        {[...categories, ...categories, ...categories].map((category, index) => (
          <motion.div
            key={`${category}-${index}`}
            className="flex-shrink-0 mx-6"
            whileHover={{ scale: 1.05 }}
          >
            <div className="glass rounded-full px-8 py-3 flex items-center gap-3 cursor-pointer transition-all duration-300 hover:border-primary/50 group">
              <span className="w-2 h-2 rounded-full bg-primary group-hover:bg-primary animate-pulse" />
              <span className="font-montserrat font-semibold text-sm whitespace-nowrap">
                {category}
              </span>
              <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                ✦
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HorizontalMarquee;
