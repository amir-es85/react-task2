import Header from './component/header/Header';
import Section1 from './component/section1/Section1'
import Section2 from './component/section2/section2';
import Foter from './component/section3/footer/Foter';
import Section3 from './component/section3/section3';

function App() {
  

  return (
    <div style={{ backgroundColor: "#FFF5F0", padding: "0 50px", margin: "0 auto"}}>
      <Header />
     <Section1 />
      <Section2 />
     <Section3 />
     <Foter />
    </div>
  )
}

export default App