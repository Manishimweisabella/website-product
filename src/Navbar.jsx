import { Link } from "react-router"


const Navbar = () => {
  return (
    <div className="bg-gray-200 text-black h-20 ">
        <ul className="flex items-center justify-end px-10  gap-x-10">
            <li><Link to="/">Services</Link></li>
            <li><Link to ="/contact">Contact</Link></li>
        </ul>
    </div>
  )
}

export default Navbar