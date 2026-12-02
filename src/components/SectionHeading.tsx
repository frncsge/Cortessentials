import { easeOut, motion } from "motion/react";

type Prop = {
  title: string;
  caption: string;
};

function SectionHeading({ title, caption }: Prop) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: easeOut }}
      className="px-page py-section"
    >
      <h2 className="text-heading font-bold font-display">{title}</h2>
      <p>{caption}</p>
    </motion.div>
  );
}

export default SectionHeading;
