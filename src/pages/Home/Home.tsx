import Hero from '../../components/home/Hero/Hero';
import TopProducts from '../../components/home/TopProducts/TopProducts';
import AboutUs from '../../components/home/AboutUs/AboutUs';
import Contact from '../../components/home/Contact/Contact';
import AnimatedSection from '../../components/common/AnimatedSection/AnimatedSection';

const Home = () => {
  return (
    <>
      <AnimatedSection><Hero /></AnimatedSection>
      <AnimatedSection><TopProducts /></AnimatedSection>
      <AnimatedSection><AboutUs /></AnimatedSection>
      <AnimatedSection><Contact /></AnimatedSection>
    </>
  );
};

export default Home;
