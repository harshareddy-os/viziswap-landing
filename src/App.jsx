import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Walkthrough from "./components/Walkthrough";
import { About, Features, Uses, Download, Footer } from "./components/Sections";
export default function App() {
  return (<><Navbar /><main><Hero /><About /><Features /><Walkthrough /><Uses /><Download /></main><Footer /></>);
}
