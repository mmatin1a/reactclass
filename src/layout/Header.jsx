 import Container from '../components/Container'
import Flex from '../components/Flex'
import Image from '../components/Image'
import logo from '../assets/logo.png'
import Button from '../components/Button'
import { FaGithubSquare, FaFacebook, FaAmazon } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineFileDownload } from "react-icons/md";
import { Link } from 'react-router-dom'
 

const Header = () => {
  return (
    <div className={"bg-slate-600 py-6"}> 

        <Container>
            <Flex className={"justify-between"}>

                <div className="flex items-center gap-5">
                    <Link to={'/'}> <Image  imgSrc={logo}/> </Link>
                    <FcGoogle className='text-3xl cursor-pointer' />
                    <FaFacebook className='text-3xl cursor-pointer hover:text-white'/>
                </div>

                <div className="">


                    <ul className='font-inter font-medium text-[15px]'>
                        <Flex className={"space-x-10 text-white"}>
                            <li className='cursor-pointer hover:text-blue-500 transition duration-300 hover:scale-105 '><Link to={'/'}>Home</Link></li>
                            <li className='cursor-pointer hover:text-blue-500 transition duration-300 hover:scale-105'><Link to={'/about'}>About</Link></li>
                            <li className='cursor-pointer hover:text-blue-500 transition duration-300 hover:scale-105'><Link to={'/skills'}>Skills</Link> </li>
                            <li className='cursor-pointer hover:text-blue-500 transition duration-300 hover:scale-105'><Link to={'/projects'}>Projects</Link></li>
                            <li className='cursor-pointer hover:text-blue-500 transition duration-300 hover:scale-105'><Link to={'/experience'}>Experience</Link> </li>
                            <li className='cursor-pointer hover:text-blue-500 transition duration-300 hover:scale-105'><Link to={'/contact'}>Contact</Link> </li>
                        </Flex>
        

                    </ul>

                </div>

                <div className="flex items-center gap-6">
                    <FaGithubSquare className='text-3xl cursor-pointer hover:text-white'/>
                    <FaAmazon className='text-3xl cursor-pointer hover:text-white'/>
                    <div className="flex items-center">
                    <Button className={" relative border-2 border-[#1A2235] hover:bg-amber-400 transition duration-300"} 
                    text={"DownLoad CV"}  
                    />  
                    <MdOutlineFileDownload className='text-white text-2xl absolute right-55' />
                    </div>
 
                </div>


            </Flex>

        </Container>


    </div>
  )
}

export default Header