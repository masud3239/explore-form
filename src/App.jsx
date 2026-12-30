import Nav from "./component/Navbar/Nav"
import SimpleForm from "./component/Form/SimpleForm"
import FormAction from "./component/Form/FormAction"
import Footer from "./component/Footer/Footer"
import ControlledField from "./component/Form/ControlledField"
import UncontrolledField from "./component/Form/UncontrolledField"
import HooksForm from "./component/Form/HooksForm"
import ProductManagement from "./component/Product Management/ProductManagement"
import FamilyTree from "./component/FamilyTree/FamilyTree"

function App() {
 

  return (
    <div className="container mx-auto">
      <Nav />
      <main className=" bg-gray-100 flex items-center justify-center mt-20">
        <h1 className="text-4xl font-bold text-gray-800">
          Welcome to My Website
        </h1>
      </main>
  
      <div className="container mx-auto mt-10 ">
       <h1 className='text-4xl text-fuchsia-600 text-center p-2 bg-amber-400 '> Explore form</h1>
    </div>
    <SimpleForm /> 
    <FormAction />  
    <ControlledField /> 
    <UncontrolledField /> 
    <HooksForm />
    <ProductManagement/> 
    <FamilyTree /> 
    <div className="divider divider-warning"></div>
    <Footer /> 
</div>
  )
}

export default App
