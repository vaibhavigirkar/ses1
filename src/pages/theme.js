export const theme = {
  colors: {
    primary: '#C2410C', // Orange-700
    secondary: '#1F2937', // Gray-800
    accent: '#FFF7ED', // Orange-50
  },
  animations: {
    fadeInUp: {
      initial: { opacity: 0, y: 30 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.6 }
    }
  }
};